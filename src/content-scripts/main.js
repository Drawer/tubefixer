import { KeyExtensionStatus, settingKey } from "../data/storage-key";
import { getAllStorage } from "../utils/browserStorage";
import { applyStyles } from "./modules/styles";

const apply = async () => {
  const settings = await getAllStorage(settingKey);
  if (settings[KeyExtensionStatus]) {
    applyStyles(settings);
  }
};

chrome.storage.onChanged.addListener((changes) => {
  // the background script reloads the tabs when the extension is toggled
  if (!changes[KeyExtensionStatus]) {
    apply();
  }
});

apply();
