import { HDCNumberFormat } from ".";
import { GeneralBinding } from "../Binding";
import {
  decimalPrecisionElementSet,
  gamblingEnabledValue,
  numberFormatValue,
} from "./elements";

export type SettingBinding<T> = GeneralBinding<T, T>;

export const gamblingEnabledBinding: SettingBinding<boolean> =
  new GeneralBinding({
    backing: true,

    setfn(enable, dispatcher?) {
      // Update display
      gamblingEnabledValue.checked = enable;
    },

    getfn(dispatcher?) {
      return this.value!;
    },
  });

export const numberFormatBinding: SettingBinding<HDCNumberFormat> =
  new GeneralBinding({
    backing: "standard" as HDCNumberFormat,

    setfn(format, dispatcher?) {
      this.value = format;

      // Update display
      numberFormatValue.value = format;
    },

    getfn(dispatcher?) {
      return this.value!;
    },
  });

export const decimalPrecisionBinding: SettingBinding<number> =
  new GeneralBinding({
    backing: 2,

    setfn(precision, dispatcher?) {
      if (precision < 0 || precision > 10) {
        return;
      }

      this.value = precision;

      // Update display
      decimalPrecisionElementSet.value.valueAsNumber =
        decimalPrecisionElementSet.value.valueAsNumber;
      decimalPrecisionElementSet.display.textContent =
        decimalPrecisionElementSet.value.valueAsNumber.toFixed(0);
    },

    getfn(dispatcher?) {
      return this.value!;
    },
  });
