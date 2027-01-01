import { pickerDefine } from "../card-picker.js";
import { BorrowCard } from "./card.js";
import { BorrowCardEditor } from "./editor.js";
import { BorrowMiniCard } from "./mini.js";

const BORROW_CARD_VERSION = "__VERSION__";

pickerDefine("borrow-card-editor", BorrowCardEditor);
for (const [type, Card] of [
  ["borrow-card", BorrowCard],
  ["borrow-mini-card", BorrowMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: BORROW_CARD_VERSION,
    name: type === "borrow-card" ? "Loans and Returns" : "Loans and Returns Mini",
    preview: true,
    description: "Keep track of items lent and borrowed, with a photo, a name and a return reminder",
    documentationURL: "https://github.com/juju35/ha-borrow-card",
  });
}

console.info(`%c HA-BORROW-CARD %c v${BORROW_CARD_VERSION} `, "background:#0d9488;color:#fff;font-weight:700", "");
