import { walk } from "./walk.js";
window.tokaiWalk = walk;
const button = document.querySelector("#walk-generated");
if (button)
  button.onclick = () => {
    const items = JSON.parse(button.dataset.route);
    walk(items, 0, (_day, key) => {
      const index = items.find((s) => s.key === key)?.index;
      document.getElementById("step-" + index)?.scrollIntoView();
    });
  };
