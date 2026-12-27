/* A scene in the light version, for the card and for a hall that had to close. */
import { bandOf } from "./band.js";
import { Light } from "./light.js";
import { roomOf } from "./places.js";

export function still(root, ui, theme) {
  const light = new Light(root, ui, theme);
  let before = "";
  const frame = (time, delta) => light.move(delta);
  return {
    update(state, change, ui2) {
      bandOf(ui); // the moments ask for it, and have no way to hear it themselves
      const { width, height } = roomOf(ui, root);
      const now = `${width}x${height}`;
      const moves = light.show(state, change, ui2, now === before ? null : { width, height });
      before = now;
      if (moves) ui.frame(frame);
    },
    destroy: () => light.destroy(),
  };
}
