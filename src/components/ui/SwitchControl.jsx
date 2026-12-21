import { useStorageState } from "../../hooks/useStorage";

export function Switch({ label, description, checked, onChange, green }) {
  return (
    <label className="row switch-row">
      <span>
        {label}
        {description && <small>{description}</small>}
      </span>
      <input
        type="checkbox"
        role="switch"
        className={green ? "switch green" : "switch"}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}

function SwitchControl({ storageKey, ...props }) {
  const [checked, setChecked] = useStorageState(storageKey);

  if (checked === undefined) return null;

  return <Switch checked={checked} onChange={setChecked} {...props} />;
}

export default SwitchControl;
