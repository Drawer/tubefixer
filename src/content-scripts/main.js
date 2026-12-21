import { getAllStorage, getStorage } from "../utils/browserStorage";
import { KeyExtensionStatus, settingKey } from "../data/storage-key";
import { injectAllChanges } from "./modules/options/optionsChanges";
import { optionPostsPerRow } from "./modules/options/postsPerRow";

let allData;

chrome.storage.onChanged.addListener(async (changes) => {
  // the background script reloads the tabs when the extension is toggled
  if (changes[KeyExtensionStatus]) {
    return;
  }

  allData = await getAllStorage(settingKey);

  // will return if the extension is disabled
  if (!allData[KeyExtensionStatus]) {
    return;
  }
  injectAllChanges(allData);
});

const main = async () => {
  const extensionStatus = await getStorage(KeyExtensionStatus);

  // will return if the extension is disabled
  if (!extensionStatus) {
    return;
  }

  allData = await getAllStorage(settingKey);

  injectAllChanges(allData);
  optionPostsPerRow();
};

main();
