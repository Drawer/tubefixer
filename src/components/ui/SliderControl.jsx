import { useStorageState } from "../../hooks/useStorage";

// saved while dragging, so the page changes along with the slider
function SliderControl({ label, storageKey, maxValue, minValue = 1 }) {
  const [value, save] = useStorageState(storageKey);

  if (value === undefined) return null;

  return (
    <label className="row slider-row">
      <span>{label}</span>
      <output>{value}</output>
      <input
        type="range"
        className="slider"
        aria-label={label}
        min={minValue}
        max={maxValue}
        value={value}
        style={{ "--fill": (value - minValue) / (maxValue - minValue) }}
        onChange={(event) => save(Number(event.target.value))}
      />
    </label>
  );
}

export default SliderControl;
