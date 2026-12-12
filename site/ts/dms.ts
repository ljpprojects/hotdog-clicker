// What, did you think I was done adding new features!?!?!?
// INTRODUCING THE ALL NEW
// DEBT MANAGEMENT SYSTEM!!!!!
// (Instead of debt going into your hds and softlocking your game until you
// make that income back it goes into your hddbts, which affect only your net
// worth, so you can still buy new things and progress... kinda)

import { dmsDialog, dmsHddbtsDisplay, dmsRepayButton, dmsRepaymentDisplay, dmsRepaymentSlider } from "./elements";
import { formatter, hddbts, hds, inHdc2Instance } from "./game";
import { enterBuyMode, enterFreezeMode } from "./mode";
import { save } from "./save";
import { closeMainMenu } from "./ui";

export const updateDmsRepaymentDisplay = () => {
  // Calculate maximum amount of hds we can repay without repaying more than hddbts
  const maxPercent = Math.min((hddbts.value / hds.value) * 100, 100);

  dmsRepaymentSlider.max = `${maxPercent}`;
  dmsRepaymentSlider.valueAsNumber = Math.min(dmsRepaymentSlider.valueAsNumber, dmsRepaymentSlider.valueAsNumber);

  const absolute = (dmsRepaymentSlider.valueAsNumber / 100) * hds.value;
  dmsRepaymentDisplay.textContent = `${dmsRepaymentSlider.valueAsNumber}% (${formatter.value.format(absolute)})`;
};

dmsRepaymentSlider.oninput = updateDmsRepaymentDisplay;

export const updateDmsDebitDisplay = () => {
  dmsHddbtsDisplay.textContent = formatter.value.format(hddbts.value);
}

dmsRepayButton.addEventListener("click", async () => {
  // Make sure we don't pay too much
  const actualRepayment = Math.min((dmsRepaymentSlider.valueAsNumber / 100) * hds.value, hddbts.value);

  // Deduct repayment
  hds.value -= actualRepayment;

  // Apply credit
  hddbts.value -= actualRepayment;

  if (!inHdc2Instance()) await save();

  // Update debit display
  updateDmsDebitDisplay();
});

export const showDms = () => {
  enterFreezeMode();
  dmsDialog.showModal();
  updateDmsDebitDisplay();
  dmsDialog.onclose = () => {
    document.body.removeAttribute("data-veil");
    enterBuyMode();
  };
  document.body.setAttribute("data-veil", "true");
  closeMainMenu();
};
