import { useEffect } from "react";
import Header from "./components/section/Header";
import Main from "./components/section/Main";
import { KeyExtensionTheme } from "./data/storage-key";
import { useStorageState } from "./hooks/useStorage";

function App() {
  const [isDark, setIsDark] = useStorageState(KeyExtensionTheme);

  useEffect(() => {
    if (isDark !== undefined) {
      document.documentElement.classList.toggle("dark", isDark);
    }
  }, [isDark]);

  return (
    <>
      <Header isDark={isDark} onThemeChange={setIsDark} />
      <Main />
    </>
  );
}

export default App;
