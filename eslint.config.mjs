import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  // ytZara is third-party code
  { ignores: ["build/", "zip/", "**/ytZara.js"] },
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    plugins: { "react-hooks": reactHooks },
    languageOptions: {
      globals: { ...globals.browser, ...globals.webextensions, ytZara: "readonly" },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: reactHooks.configs.recommended.rules,
  },
  { files: ["utils/**/*.mjs", "tests/**/*.mjs"], languageOptions: { globals: globals.node } },
];
