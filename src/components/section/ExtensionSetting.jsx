import { RxExternalLink, RxGear } from "react-icons/rx";
import { KeyExtensionStatus } from "../../data/storage-key";
import SwitchControl, { Switch } from "../ui/SwitchControl";

function Link({ href, children }) {
  return (
    <a className="row menu-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <RxExternalLink size={16} />
    </a>
  );
}

// uses the native popover, which closes on Escape and on a click outside
function ExtensionSetting({ isDark, onThemeChange }) {
  return (
    <>
      <button className="gear" popoverTarget="menu" aria-label="Settings">
        <RxGear size={24} />
      </button>
      <div id="menu" popover="auto">
        <SwitchControl
          label="Extension Enabled"
          storageKey={KeyExtensionStatus}
          green
        />
        {isDark !== undefined && (
          <Switch
            label="Dark Mode"
            checked={isDark}
            onChange={onThemeChange}
            green
          />
        )}
        <Link href="https://github.com/Drawer/tubefixer/stargazers">
          Star on GitHub
        </Link>
        <hr />
        <Link href="https://github.com/Drawer/tubefixer">Help & Feedback</Link>
      </div>
    </>
  );
}

export default ExtensionSetting;
