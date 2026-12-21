import { useEffect, useState } from "react";
import { getStorage, setStorage } from "../utils/browserStorage";

// state that is kept in the extension storage, undefined until it is loaded
export const useStorageState = (storageKey) => {
  const [state, setState] = useState(undefined);

  useEffect(() => {
    getStorage(storageKey).then(setState).catch(console.warn);
  }, [storageKey]);

  const update = (value) => {
    setState(value);
    setStorage({ [storageKey]: value }).catch(console.warn);
  };

  return [state, update];
};
