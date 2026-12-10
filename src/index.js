import * as styles from "./card.css";

for (const name of ["imported", "local"]) {
    const el = document.createElement("div");
    el.className = styles[name];
    el.textContent = `.${name}: should blink`;
    document.body.appendChild(el);
}
