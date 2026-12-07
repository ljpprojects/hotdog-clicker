import { HDCNumberFormat } from ".";
import { decimalPrecisionBinding, gamblingEnabledBinding, numberFormatBinding } from "./bindings";
import { decimalPrecisionElementSet, gamblingEnabledValue, numberFormatValue } from "./elements";

gamblingEnabledValue.addEventListener("input", () => {
  gamblingEnabledBinding.value = gamblingEnabledValue.checked;
})

decimalPrecisionElementSet.value.addEventListener("input", () => {
  decimalPrecisionBinding.value = decimalPrecisionElementSet.value.valueAsNumber
});

numberFormatValue.addEventListener("input", () => {
  numberFormatBinding.value = numberFormatValue.value as HDCNumberFormat;
})
