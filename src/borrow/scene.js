// The illustrated header (90 px, by day and by night) and the icons.
import { clip, disc, line, oval, parquet, place, rect, sceneSvg, shadow, shape, times, tree } from "./scene-kit.js";

export const BR_ICONS = {
  swap: "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
  chevron: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
};

export const svgPath = (d, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? BR_ICONS.collapse : BR_ICONS.expand)}</button>`;
}

// The bench by the front door. `tags`: one colour for each of the three most urgent loans, on the label of its object.
const drawBorrow = ({ night, tags }) => {
  const TAGS = { alert: "#d23b2e", amber: "#f2b632", teal: "#2a9d8f", blue: "#4f8fd0" };
  const tag = (x, y, c, rot = 0, s = 1) => place(x, y, line("M0 0Q-2 3 0 6", "#8a5a33", 0.7) + shape("M-4 9L0 5.6L4 9V19H-4Z", c) +
    shape("M-4 9L0 5.6L1 6.4L-2.4 9.4V19H-4Z", "#ffffff", 'opacity=".3"') + disc(0, 8.4, 0.8, "#57301a") + line("M-2.2 12.4H2.2M-2.2 14.8H1.2", "#57301a", 0.6), s, rot);
  // The most urgent one is next to the door.
  const things = [place(376, 56, shadow(0, 0, 11) + rect(-11, -19, 22, 19, "#c79a63", 0.6) + shape("M-11-19L-8-23H14L11-19Z", "#dcb783") +
    shape("M11-19L14-23V-4L11 0Z", "#a67b4a") + rect(-2.4, -19, 4.8, 19, "#e6cf9f", 0, 'opacity=".8"')), place(340, 56, shadow(0, 0, 14) +
    rect(-13, -17, 27, 17, "#39424b", 2.4) + rect(-13, -17, 27, 6, "#aab5bd", 2) + rect(-6, -21, 13, 5, "#8f9aa3", 1.2) +
    disc(0.6, -7.8, 7.4, "#1b2126") + disc(0.6, -7.8, 5.6, "#4a5a66") + disc(0.6, -7.8, 3.6, "#22303a") + disc(-1, -9.6, 1.3, "#cfe6f2") +
    disc(10, -14, 1.2, "#c8342c") + line("M-13-13Q-20-2-12 0", "#a8713f", 1.4)), place(306, 56, shadow(0, 0, 13) +
    times(3, (i) => rect(-13 + i, -6.4 - i * 6.2, 25 - i * 2, 6, ["#2f6f8f", "#c8342c", "#e0a72e"][i], 0.8) + rect(-12 +
    i, -5 - i * 6.2, 22 - i * 2, 3.4, "#fdf7e4") + rect(-10 + i, -6.4 - i * 6.2, 2, 6, "#fff1d2", 0, 'opacity=".5"')))];
  const labels = [[376, 37, 0], [351, 40, -6], [306, 38, 0]];
  const waiting = tags.map((colour, i) => things[i] + tag(labels[i][0], labels[i][1], TAGS[colour] ?? TAGS.teal, labels[i][2], 0.95)).join("");
  return {
    sky: ["#dbe5dd", "#e9efe7"],
    back: times(33, (i) => rect(i * 16, 0, 0.9, 50, "#cad8cd")) + rect(0, 50, 520, 32, "#f3f1e9") + rect(0, 49, 520, 2.6, "#ffffff") +
      times(13, (i) => rect(8 + i * 41, 56, 32, 20, "#ebe8dd", 0.8) + line(`M${8 + i * 41} 76V56H${40 + i * 41}`, "#d3cfc0", 0.7)) +
      rect(0, 79, 520, 3, "#ddd9cb"),
    front: `<g class="far">${rect(440, 2, 56, 80, "#ffffff") + rect(443.4, 5, 49.2, 77, "#2f6b5c") + rect(443.4, 5, 2, 77, "#245245") + [[449, 42], [469.4, 42]].map(([x, h]) => rect(x, h, 17, 33, "#3b7f6e", 0.6) + line(`M${x} ${h + 33}V${h}H${x + 17}`, "#1f473c", 0.8)).join("") + rect(449, 11, 37.4, 24, "#bfe3f2", 0.6) + clip("@d", "M449 11h37.4v24H449Z", shape("M449 32Q462 24 474 28T488 25V36H449Z", "#9cc58d") + tree(476, 34.6, 15)) + line("M467.7 11v24", "#2f6b5c", 1.6) + disc(446.8, 46, 1.7, "#e0a72e") + rect(450, 37.6, 12, 2.4, "#e0a72e", 0.5) + rect(436, 79.6, 64, 3, "#8a6a4a", 0.8)}</g>` +
      `<g class="wide">${rect(262, 9, 150, 4.4, "#b97a48", 1) + rect(262, 9, 150, 1.2, "#e6b07a") + [274, 340, 400].map((x) => line(`M${x} 11v6q0 3 3 2.4`, "#8a6318", 1.7)).join("") + place(276, 19, shape("M-2 0Q-12 12-11 32H11Q12 12 4 0Z", "#c27a4a") + shape("M4 0Q12 12 11 32H4Q6 12 0 0Z", "#98572f") + rect(-8, 17, 16, 12, "#a8663a", 1.4) + line("M-8 20H8", "#e5ab7c", 0.6) + line("M-2 0Q1-4 4 0", "#98572f", 1.6)) + place(401, 18, line("M0 0V40", "#39424b", 1.3) + shape("M-5.6 5Q0-2 5.6 5L2.4 33H-2.4Z", "#274b6b") + shape("M-5.6 5Q-3 0 0 0L-1 33H-2.4Z", "#5f8fb5") + line("M0 40q0 4 3.4 3.4t2.6-4", "#a8713f", 1.9)) + place(424, 82, shadow(0, 0, 11) + shape("M-9-22H9L7 0H-7Z", "#c89b66") + line("M-8.6-17H8.6M-8-11H8M-7.6-5H7.6", "#98623a", 0.9) + line("M-4-22L-7-38M1-22L2-41M5-22L9-36", "#5f9a48", 1.3) + [[-7, -38], [2, -41], [9, -36]].map(([x, y]) => oval(x, y, 3.4, 5, "#6da352") + oval(x - 1, y - 1, 1.2, 3, "#a5cf68")).join(""))}</g>` +
    `<g class="near">${place(338, 82, shadow(0, 0, 60, 0.28) + rect(-56, -26, 112, 4.4, "#b97a48", 0.8) + rect(-56, -26, 112, 1.3, "#e6b07a") + [-52, 47].map((x) => rect(x, -21.6, 5, 21.6, "#8a5a33") + rect(x, -21.6, 1.4, 21.6, "#b0713f")).join("") + rect(-47, -6, 94, 2.6, "#98623a") + [[-42, "#39424b"], [-20, "#a33e4c"]].map(([x, c]) => shape(`M${x}-6V-11Q${x + 1}-15 ${x + 5}-13.4L${x + 11}-10Q${x + 17}-9.4 ${x + 17}-6Z`, c) + line(`M${x}-6.4H${x + 17}`, "#f4f6f7", 1)).join("")) + waiting}</g>`,
    ground: parquet("#b98a58", "#a87948", "#7f5831"),
    glow: night ? `<g class="far">${disc(481, 16, 2.6, "#f3ecc8")}</g><g class="near">${shape("M324 0H352L404 56H272Z", "#ffe2a0", 'opacity=".16"')}</g>` : "",
    indoors: true,
  };
};

export const borrowScene = (state) => sceneSvg(drawBorrow, state);
