import Logo from "../icon/Logo";
import ExtensionSetting from "./ExtensionSetting";

function Header({ isDark, onThemeChange }) {
  return (
    <header>
      <a
        className="brand"
        href="https://github.com/Drawer/tubefixer"
        target="_blank"
        rel="noreferrer"
      >
        <Logo />
        Tubefixer
      </a>
      <ExtensionSetting isDark={isDark} onThemeChange={onThemeChange} />
    </header>
  );
}

export default Header;
