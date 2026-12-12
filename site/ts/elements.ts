export const hdpsElement = document.getElementById("hdps")!;
export const hdsElement = document.getElementById("hds")!;
export const hddbtsElement = document.getElementById("hddbts")!;
export const hdnwElement = document.getElementById("hdnw")!;
export const wealthinessElement = document.getElementById("wealthiness")!;

export const hotdogButtonElement = document.getElementById("hotdog-button")!;

export const butchersOwnedElement = document.getElementById("butchers-owned")!;
export const standsOwnedElement = document.getElementById("stands-owned")!;
export const cartsOwnedElement = document.getElementById("carts-owned")!;
export const trucksOwnedElement = document.getElementById("trucks-owned")!;
export const plantationsOwnedElement =
  document.getElementById("plantations-owned")!;
export const factoriesOwnedElement =
  document.getElementById("factories-owned")!;
export const abattoirsOwnedElement =
  document.getElementById("abattoirs-owned")!;
export const restaurantsOwnedElement =
  document.getElementById("restaurants-owned")!;
export const franchisesOwnedElement =
  document.getElementById("franchises-owned")!;

export const butcherPriceElement = document.getElementById("butcher-price")!;
export const standPriceElement = document.getElementById("stand-price")!;
export const cartPriceElement = document.getElementById("cart-price")!;
export const truckPriceElement = document.getElementById("truck-price")!;
export const plantationPriceElement =
  document.getElementById("plantation-price")!;
export const factoryPriceElement = document.getElementById("factory-price")!;
export const abattoirPriceElement = document.getElementById("abattoir-price")!;
export const restaurantPriceElement =
  document.getElementById("restaurant-price")!;
export const franchisePriceElement =
  document.getElementById("franchise-price")!;

export const mainMenuDialogElement: HTMLDialogElement =
  document.querySelector("#main-menu")!;

export const wipeButton = document.getElementById("wipe")!;
export const saveButton = document.getElementById("save")!;
export const changeNicknameButton = document.getElementById(
  "change-nickname-button",
)!;
export const restoreSaveButton = document.getElementById("restore-save")!;
export const getIdentifierButton = document.getElementById(
  "get-identifier-button",
)!;
export const changeSettingsButton = document.getElementById(
  "change-settings-button",
)!;
export const openMainMenuButton = document.getElementById("open-main-menu")!;
export const openGamblingButton = document.getElementById(
  "open-gambling-button",
)!;
export const closeMainMenuButton = document.getElementById("close-main-menu")!;
export const openDmsButton = document.getElementById("dms-button")!;
export const completeSaveTransitionButton = document.getElementById(
  "complete-transition-button",
)!;
export const playBlackjackButton = document.getElementById(
  "play-blackjack-button",
)!;
export const playKenoButton = document.getElementById("play-keno-button")!;

export const pokiesDialog: HTMLDialogElement =
  document.querySelector("#pokies-dialog")!;

export const butcherButtonElement = document.getElementById("butcher")!;
export const standButtonElement = document.getElementById("stand")!;
export const cartButtonElement = document.getElementById("cart")!;
export const truckButtonElement = document.getElementById("truck")!;
export const plantationButtonElement = document.getElementById("plantation")!;
export const factoryButtonElement = document.getElementById("factory")!;
export const abattoirButtonElement = document.getElementById("abattoir")!;
export const restaurantButtonElement = document.getElementById("restaurant")!;
export const franchiseButtonElement = document.getElementById("franchise")!;

export const butcherImageElement: HTMLImageElement =
  document.querySelector("#butcher > img")!;
export const standImageElement: HTMLImageElement =
  document.querySelector("#stand > img")!;
export const cartImageElement: HTMLImageElement =
  document.querySelector("#cart > img")!;
export const truckImageElement: HTMLImageElement =
  document.querySelector("#truck > img")!;
export const plantationImageElement: HTMLImageElement =
  document.querySelector("#plantation > img")!;
export const factoryImageElement: HTMLImageElement =
  document.querySelector("#factory > img")!;
export const abattoirImageElement: HTMLImageElement =
  document.querySelector("#abattoir > img")!;
export const restaurantImageElement: HTMLImageElement =
  document.querySelector("#restaurant > img")!;
export const franchiseImageElement: HTMLImageElement =
  document.querySelector("#franchise > img")!;

export const leaderboardContainerList: HTMLUListElement =
  document.querySelector("#leaderboard > ul")!;

export const leaderboardElementsGenerator = function* () {
  for (let i = 0; i < 15; i++) {
    const element = document.createElement("li");
    leaderboardContainerList.appendChild(element);

    yield element;
  }
};

export const leaderboardElements = [...leaderboardElementsGenerator()];

export const nicknameDialogElement: HTMLDialogElement =
  document.querySelector("#change-nickname")!;

export const nicknameDialogFormElement: HTMLFormElement =
  document.querySelector("#change-nickname > form")!;

export const nicknameDialogInputElement: HTMLInputElement =
  document.querySelector("#change-nickname > form > input")!;

export const restoreDialogElement: HTMLDialogElement = document.querySelector(
  "#restore-save-dialog",
)!;

export const restoreDialogFormElement: HTMLFormElement = document.querySelector(
  "#restore-save-dialog > form",
)!;

export const restoreDialogInputElement: HTMLInputElement =
  document.querySelector("#restore-save-dialog > form > input")!;

// Notification elements
export type NotificationElementSet = {
  dialog: HTMLDialogElement;
  form: HTMLFormElement;
  title: HTMLElement | null;
  body: HTMLParagraphElement;
};

export const notificationProminentSet: NotificationElementSet = {
  dialog: document.querySelector("#notification-prominent")!,
  form: document.querySelector("#notification-prominent > form")!,
  title: document.querySelector("#notification-prominent-title")!,
  body: document.querySelector("#notification-prominent-body")!,
};

export const notificationPopupSet: NotificationElementSet = {
  dialog: document.querySelector("#notification-popup")!,
  form: document.querySelector("#notification-popup > form")!,
  title: document.querySelector("#notification-popup-title")!,
  body: document.querySelector("#notification-popup-body")!,
};

export const notificationBannerSet: NotificationElementSet = {
  dialog: document.querySelector("#notification-banner")!,
  form: document.querySelector("#notification-banner > form")!,
  title: null,
  body: document.querySelector("#notification-banner-body")!,
};

export const settingsDialogContainerElement = document.getElementById(
  "settingsDialogContainer",
)!;
export const settingsDialogElement: HTMLDialogElement =
  document.querySelector("#settingsDialog")!;
export const settingsDialogFormElement: HTMLFormElement =
  document.querySelector("#settingsDialog > form")!;
export const settingsDialogCancelButton: HTMLInputElement =
  document.querySelector("#settingsDialogCancel")!;

export const settingsNumberFormatOptionElement: HTMLSelectElement =
  document.querySelector("#numberFormat")!;

export const settingsNumberDigitsOptionElement: HTMLInputElement =
  document.querySelector("#numberDigits")!;
export const settingsNumberDigitsDisplayElement: HTMLSpanElement =
  document.querySelector("#numberDigitsDisplay")!;

export const slotBoxes: [HTMLSpanElement, HTMLSpanElement, HTMLSpanElement] = [
  document.querySelector("#slot-1")!,
  document.querySelector("#slot-2")!,
  document.querySelector("#slot-3")!,
];

export const spinSlotsButton: HTMLButtonElement =
  document.querySelector("#spin-slots")!;

export const pokiesWagerDisplay = document.getElementById(
  "pokies-wager-display",
)!;
export const pokiesWagerSlider: HTMLInputElement = document.querySelector(
  "#pokies-wager-slider",
)!;

export const liquidationTargets = [
  document.getElementById("liquidation-target-1")!,
  document.getElementById("liquidation-target-2")!,
  document.getElementById("liquidation-target-3")!,
];

export const liquidationRemainingElement = document.getElementById(
  "liquidation-remaining",
)!;

export const customCursor: HTMLImageElement =
  document.querySelector("#custom-cursor")!;

export const dmsHddbtsDisplay = document.getElementById("dms-hddbts")!;
export const dmsRepaymentDisplay = document.getElementById("dms-repayment-display")!;
export const dmsRepaymentSlider: HTMLInputElement =
  document.querySelector("#dms-repayment-slider")!;

export const dmsRepayButton = document.getElementById("dms-repay")!;

export const dmsDialog: HTMLDialogElement =
  document.querySelector("#dms-menu")!;
