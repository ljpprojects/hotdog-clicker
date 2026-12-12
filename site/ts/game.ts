export const pageLoadedGetRandomValues: Function = crypto.getRandomValues;

import { GeneralBinding } from "./Binding";
import { load, save } from "./save";

import {
  abattoirButtonElement,
  abattoirPriceElement,
  abattoirsOwnedElement,
  butcherPriceElement,
  butchersOwnedElement,
  cartPriceElement,
  cartsOwnedElement,
  factoriesOwnedElement,
  factoryPriceElement,
  franchisePriceElement,
  franchisesOwnedElement,
  hddbtsElement,
  hdnwElement,
  hdpsElement,
  hdsElement,
  notificationProminentSet,
  openDmsButton,
  openGamblingButton,
  plantationPriceElement,
  plantationsOwnedElement,
  playBlackjackButton,
  playKenoButton,
  pokiesDialog,
  restaurantPriceElement,
  restaurantsOwnedElement,
  standPriceElement,
  standsOwnedElement,
  truckPriceElement,
  trucksOwnedElement,
} from "./elements";

import "./settings/index";

import { GAMBLING_NW_THRESHOLD } from "./gambling/pokies";
import { updateLeaderboard } from "./leaderboard";
import { mode, Mode, ModeBasedAction } from "./mode";
import {
  NotificationDismissalMode,
  NotificationProminence,
  notify,
} from "./notify";
import { SharedMutable } from "./SharedMutable";

import "./gambling/blackjack";
import {
  bjGameDialog,
  bjWagerDialog,
  kenoMenuElement,
} from "./gambling/elements";
import { paytableFill } from "./gambling/Lottery Bingo - a game based on the game referred to as keno in [[COUNTRY WITH GOOD TRADEMARK LAWS]] or traditionally 白鸽票 in China";
import { init } from "./liquidate";
import { settings } from "./settings/index";
import "./ui";
import { checkBuyables } from "./ui";
import { wait } from "./utils";
import { updateWealthinessDisplay } from "./wealth";

let pingstat = -1;
export const inHdc2Instance = (strict: boolean = false): Promise<boolean> => new Promise((res) => {
  console.log("CHECKING IF IN INSTANCE", strict);
  if (!strict) return res(window.parent !== window.self);
  if (pingstat >= 0) return res(pingstat === 1);

  // Once we receiieve an acknowledgement of our ping we can continue
  const pm = window.onmessage;
  window.onmessage = (e: MessageEvent<ServerSentWorkerData>) => {
    if (e.data.isIframeResponse && e.data.success) res(true);
    pingstat = 1;
    window.onmessage = pm;
  };

  // Try to ping the parent, we should receive a response in at most 1 second,
  // if not then we are NOT in a HDC2 instance (or some other compatible
  // instance, we are not picky)
  window.parent.postMessage({
    action: "ping"
  }, "*");

  // Wait 1s before we decide that we are not in a HDC2 (or other compatible)
  // instance
  wait(1000).then((_) => {
    pingstat = 0;
    res(false);
  });
});

export const formatter = new SharedMutable(
  new Intl.NumberFormat(navigator.language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
    notation: "standard",
    localeMatcher: "best fit",
  }),
);

/**
 * How many hotdogs the user will earn passively (i.e. without action)
 * in one second.
 */
export const hdps = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    this.value = to;

    // When will the web get REAL ui/logic separation?
    hdpsElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

let canGamble = true;

/**
 * The total worth of the user's assets.
 * The way assets work is similar to how shares work; when you buy a new asset
 * each of those assets which you already owned increases to the new price of
 * that asset.
 */
export const hdnw = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number, dispatcher?: string) {
    this.value = to;
    hdnwElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

let hdsIncTimeoutEnd = Date.now();

export const HD_CLICKS_PER_SEC = 20;

/**
 * The amount of hot dogs the user has.
 */
export const hds = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number, dispatcher?: string) {
    if (hdsIncTimeoutEnd > Date.now() && dispatcher === "btn-click") return;

    if (to < 0 && dispatcher !== "deduct-wager") {
      console.trace("D", dispatcher);

      // Set value to zero and add the negative hds as debits
      this.value = 0;
      hddbts.value += -to;
      return;
    }

    const prev = this.value ?? 0;
    this.value = to;

    ModeBasedAction.empty()
      .actionForAllBut([Mode.TRANSITION_MODE], () =>
        hdnw.setValue(hdnw.getValue() - (prev - to), "hds-change"),
      )
      .do();

    hdsElement.textContent = formatter.value.format(to);

    if (dispatcher === "btn-click")
      hdsIncTimeoutEnd = Date.now() + 1000 / HD_CLICKS_PER_SEC;
  },

  getfn(): number {
    return this.value!;
  },
});

/**
 * The user's hot dog debits, as part of the debt management system. When your
 * hds would be negative, they are transfered here as debits. They are paid
 * off in the main menu. The DMS is fundamentally a softlock prevention system
 * (allowing progression even with massive debt)
 */
export const hddbts = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number, dispatcher?: string) {
    if (hdsIncTimeoutEnd > Date.now() && dispatcher === "btn-click") return;

    const prev = this.value ?? 0;
    this.value = to;

    ModeBasedAction.empty()
      .actionForAllBut([Mode.TRANSITION_MODE], () =>
        hdnw.setValue(hdnw.getValue() + Math.SQRT2 * (prev - to), "hddbts-change"),
      )
      .do();

    if (prev === 0) {
      notify({
        body: "You have acquired new debt!",
        prominence: NotificationProminence.Banner,
        dismissalMode: NotificationDismissalMode.Automatic,
        dismissalTimeMs: 5000,
      }, 5000);
    }

    hddbtsElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

// slaves?????????
export const butchersOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;

    const prevPrice = butcherPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = butcherPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-butcher",
    );

    this.value = to;
    butchersOwnedElement.textContent = to.toFixed(0);
  },

  getfn(): number {
    return this.value!;
  },
});

export const standsOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;

    const prevPrice = standPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = standPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-stand",
    );

    this.value = to;
    standsOwnedElement.textContent = to.toFixed(0);
  },

  getfn(dispatcher): number {
    return this.value!;
  },
});

export const cartsOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;
    const prevPrice = cartPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = cartPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-cart",
    );

    this.value = to;
    cartsOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const trucksOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;
    const prevPrice = truckPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = truckPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-truck",
    );

    this.value = to;
    trucksOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const plantationsOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;
    const prevPrice = plantationPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = plantationPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-plantation",
    );

    this.value = to;
    plantationsOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const factoriesOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;
    const prevPrice = factoryPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = factoryPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-plantation",
    );

    this.value = to;
    factoriesOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const abattoirsOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    // First time?
    if (to === 1) {
      notify({
        title: "",
        body: "You are complicit.",
        prominence: NotificationProminence.Prominent,
        dismissalMode: NotificationDismissalMode.Manual,
      });

      notificationProminentSet.body.style.color = "var(--dn-col)";
    }

    const curr = this.value ?? 0;
    const prevPrice = abattoirPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = abattoirPrice.value * to;

    // Oh, you have 5 or more?
    if (to >= 5 || (this.value ?? 0) >= 5) {
      abattoirButtonElement.title = "It is your fault.";
    }

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-abattoir",
    );

    this.value = to;
    abattoirsOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const restaurantsOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;
    const prevPrice = restaurantPrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = restaurantPrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-restaurant",
    );

    this.value = to;
    restaurantsOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

// Donald Trump is now a so-called "cum souvenir" I HEREBY DECLARE IT TRUE

export const franchisesOwned = new GeneralBinding<number, number>({
  backing: 0,

  setfn(to: number) {
    const curr = this.value ?? 0;

    const prevPrice = franchisePrice.backing.prevValue ?? 0;
    const netWorthMadeUpOfAsset = prevPrice * curr;
    const newNetWorthMadeUpOfAsset = franchisePrice.value * to;

    hdnw.setValue(
      ModeBasedAction.empty<number>()
        .actionForAllBut(
          [Mode.TRANSITION_MODE],
          () =>
            hdnw.getValue() -
            (netWorthMadeUpOfAsset - newNetWorthMadeUpOfAsset),
        )
        .transitionAction(() => hdnw.getValue() + prevPrice)
        .do()!,
      "acquire-asset-franchise",
    );

    this.value = to;
    franchisesOwnedElement.textContent = String(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const butcherRate: number = 0.1;
export const butcherPrice = new GeneralBinding<number, number>({
  backing: 15,

  setfn(to: number) {
    this.value = to;
    butcherPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const standRate: number = 5;
export const standPrice = new GeneralBinding<number, number>({
  backing: 250,

  setfn(to: number) {
    this.value = to;
    standPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const cartRate: number = 10;
export const cartPrice = new GeneralBinding<number, number>({
  backing: 1000,

  setfn(to: number) {
    this.value = to;
    cartPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const truckRate: number = 25;
export const truckPrice = new GeneralBinding<number, number>({
  backing: 3750,

  setfn(to: number) {
    this.value = to;
    truckPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const plantationRate: number = 50;
export const plantationPrice = new GeneralBinding<number, number>({
  backing: 12_000,

  setfn(to: number) {
    this.value = to;
    plantationPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const factoryRate: number = 250;
export const factoryPrice = new GeneralBinding<number, number>({
  backing: 100_000,

  setfn(to: number) {
    this.value = to;
    factoryPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const abattoirRate: number = 750;
export const abattoirPrice = new GeneralBinding<number, number>({
  backing: 750_000,

  setfn(to: number) {
    this.value = to;
    abattoirPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const restaurantRate: number = 1250;
export const restaurantPrice = new GeneralBinding<number, number>({
  backing: 2_750_000,

  setfn(to: number) {
    this.value = to;
    restaurantPriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

export const franchiseRate: number = 5000;
export const franchisePrice = new GeneralBinding<number, number>({
  backing: 27_000_000,

  setfn(to: number) {
    this.value = to;
    franchisePriceElement.textContent = formatter.value.format(to);
  },

  getfn(): number {
    return this.value!;
  },
});

let lastTime = performance.now();
export const shouldQuitEventLoop = new SharedMutable(false);

// Only check if we can gamble every 5s
setInterval(() => {
  updateWealthinessDisplay();

  // Check if we should allow gambling (> 50 hdnw)
  if (
    hdnw.value >= GAMBLING_NW_THRESHOLD &&
    !canGamble &&
    settings.value.enableGambling
  ) {
    canGamble = true;

    openGamblingButton.removeAttribute("disabled");
    openGamblingButton.removeAttribute("data-unbuyable");
    openGamblingButton.title = "Pokies";

    playBlackjackButton.removeAttribute("disabled");
    playBlackjackButton.removeAttribute("data-unbuyable");
    playBlackjackButton.title = "Blackjack";

    playKenoButton.removeAttribute("disabled");
    playKenoButton.removeAttribute("data-unbuyable");
    playKenoButton.title = "Ke- I mean Lottery Bingo! haha...";

    notify({
      body: "You can gamble now.",
      prominence: NotificationProminence.Banner,
      dismissalMode: NotificationDismissalMode.Automatic,
      dismissalTimeMs: 1000,
      pauseGame: false,
    });
  } else if (hdnw.value < GAMBLING_NW_THRESHOLD && canGamble) {
    canGamble = false;

    openGamblingButton.setAttribute("disabled", "true");
    openGamblingButton.setAttribute("data-unbuyable", "true");
    openGamblingButton.title = "Pokies (LOCKED)";

    playBlackjackButton.setAttribute("disabled", "true");
    playBlackjackButton.setAttribute("data-unbuyable", "true");
    playBlackjackButton.title = "Blackjack (LOCKED)";

    playKenoButton.setAttribute("disabled", "true");
    playKenoButton.setAttribute("data-unbuyable", "true");
    playKenoButton.title =
      "Ke- I mean Lottery Bingo! haha... Oh you can't play anyway...";

    const notifyKickedOut = () =>
      notify({
        body: "You have been kicked out of the casino for being too poor.",
        prominence: NotificationProminence.Banner,
        dismissalMode: NotificationDismissalMode.Automatic,
      }).then(() => document.body.removeAttribute("data-veil"));

    // Kick the player out of any gambling menus
    if (pokiesDialog.open) {
      pokiesDialog.close();
      notifyKickedOut();
    }

    if (bjWagerDialog.open) {
      bjWagerDialog.close();
      notifyKickedOut();
    }

    if (bjGameDialog.open) {
      bjGameDialog.close();
      notifyKickedOut();
    }

    if (kenoMenuElement.open) {
      kenoMenuElement.close();
      notifyKickedOut();
    }
  } else if (canGamble && !settings.value.enableGambling) {
    canGamble = false;

    openGamblingButton.setAttribute("disabled", "true");
    openGamblingButton.setAttribute("data-unbuyable", "true");
    openGamblingButton.title = "Gamble (DISABLED in settings)";

    playBlackjackButton.setAttribute("disabled", "true");
    playBlackjackButton.setAttribute("data-unbuyable", "true");
    playBlackjackButton.title = "Blackjack (DISABLED in settings)";

    playKenoButton.setAttribute("disabled", "true");
    playKenoButton.setAttribute("data-unbuyable", "true");
    playKenoButton.title = "Ke-no you CANNOT play it is disabled in settings";
  }
}, 5000);

export const evloop = async (time: number) => {
  if (mode === Mode.FREEZE_MODE) return;

  // In an iframe (we always assume an iframe state means we are in HDC2) then
  // HDC2 handles adding our passive income after we create a new time step by
  // saving
  if (!await inHdc2Instance()) {
    // First, add the delta-adjusted hdps to the hds

    const deltaSeconds = (time - lastTime) / 1000;

    // Add hdps adjusted for the delta
    hds.value += hdps.value * deltaSeconds;
  }

  lastTime = time;

  if (!shouldQuitEventLoop.value) {
    requestAnimationFrame(evloop);
  }
};

load()
  .then(() => requestAnimationFrame(evloop));

// #BeaverMoon 2025

// Only autosave if NOT in iframe, as a save is interpreted as either the
// creation of a new time step or a fork from the current one
if (!inHdc2Instance()) {
  setInterval(
    async () =>
      ModeBasedAction.empty()
        .buyAction(async () => await save().then(updateLeaderboard))
        .do(),
    60e3,
  );
}

// This doesnt have to be realtime
setInterval(checkBuyables, 100);

document.addEventListener("DOMContentLoaded", async () => {
  paytableFill();
  init();
});

openDmsButton.addEventListener("click", () => showDms());

import "./gambling/deter";
import { ServerSentWorkerData } from "../../shared/types";
import "./dms";import { showDms } from "./dms";

