import { Slider } from "@nextui-org/react";
import { useStorageState } from "../../hooks/useStorage";
import HorizontalLine from "./HorizontalLine";

function SliderControl({
  label,
  storageKey,
  step,
  maxValue,
  minValue,
  borderBottom,
  zeroValueMessage,
}) {
  const [value, setValue, isLoaded] = useStorageState(storageKey);

  return (
    <>
      {isLoaded && (
        <>
          <div className="bg-content1 p-3">
            <Slider
              defaultValue={value}
              onChangeEnd={setValue}
              label={label}
              step={step ?? 1}
              maxValue={maxValue}
              minValue={minValue ?? 1}
              color="primary"
              classNames={{
                base: "max-w-md",
                thumb: "w-5 h-5 shadow shadow-gray-500 after:bg-white",
              }}
            />
            {value === 0 && zeroValueMessage && (
              <p className="text-default-500 text-xs mt-2">
                {zeroValueMessage}
              </p>
            )}
          </div>
          <HorizontalLine borderBottom={borderBottom} />
        </>
      )}
    </>
  );
}

export default SliderControl;
