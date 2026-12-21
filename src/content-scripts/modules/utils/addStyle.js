import { removeElementById } from "./removeElement";

export const addStyle = (id, css) => {
  // remove before insert the style
  removeElementById(id);

  const style = document.createElement("style");
  style.id = id;
  style.className = "RFYT";
  style.textContent = css;

  document.documentElement.append(style);
};
