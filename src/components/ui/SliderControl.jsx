import { useState } from "react";
import { useStorageState } from "../../hooks/useStorage";

function SliderControl({ label, storageKey, maxValue, minValue = 1 }) {
  const [saved, save] = useStorageState(storageKey);
  // the value while dragging, saved when the slider is released
  const [draft, setDraft] = useState(null);

  if (saved === undefined) return null;

  const value = draft ?? saved;
  const commit = () => {
    if (draft !== null && draft !== saved) save(draft);
    setDraft(null);
  };

  return (
    <label className="row slider-row">
      <span>{label}</span>
      <output>{value}</output>
      <input
        type="range"
        className="slider"
        min={minValue}
        max={maxValue}
        value={value}
        style={{ "--fill": (value - minValue) / (maxValue - minValue) }}
        onChange={(event) => setDraft(Number(event.target.value))}
        onPointerUp={commit}
        onKeyUp={commit}
        onBlur={commit}
      />
    </label>
  );
}

export default SliderControl;
