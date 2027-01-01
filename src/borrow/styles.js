export const BR_CSS = `
:host {
  display: block;
  --accent: #0d9488;
  --ink: var(--primary-text-color, #1c222b);
  --muted: var(--secondary-text-color, #5a6577);
  --teal: #0d9488;
  --blue: #1d6fd6;
  --amber: #c26d05;
  --red: #c9332b;
  --idle: #6b7280;
  font: 14px system-ui, -apple-system, sans-serif;
  color: var(--ink);
}
ha-card { display: block; overflow: hidden; position: relative; container: brcard / inline-size; }
:host::before { content: ""; display: grid; grid-template-columns: minmax(0, 400px); height: 0; }
.dark { --teal: #2dd4bf; --blue: #58a6ff; --amber: #f59e0b; --red: #f26b63; --idle: #8b949e; }
.tone-teal { --c: var(--teal); }
.tone-blue { --c: var(--blue); }
.tone-amber { --c: var(--amber); }
.tone-alert { --c: var(--red); }
.tone-idle { --c: var(--idle); }
.icon { width: 18px; height: 18px; fill: currentColor; flex: none; }

.banner { position: relative; height: 90px; overflow: hidden; display: flex; align-items: center; padding: 0 12px; gap: 10px; }
.banner .scene { position: absolute; inset: 0 0 auto auto; width: max(100%, 520px); height: 90px; display: block; pointer-events: none; }
/* On a narrow card, what stands at the left of the scene would pass under the title; then what matters moves to the right. */
@container brcard (max-width: 480px) {
  .scene .wide { display: none; }
  .scene .near { transform: translateX(34px); }
}
@container brcard (max-width: 420px) {
  .scene .far { display: none; }
  .scene .near { transform: translateX(96px); }
}
/* It stops above the ground bar, which keeps one plain colour. */
.banner .scrim {
  position: absolute; inset: 0 0 8px; pointer-events: none;
  background: linear-gradient(90deg, rgba(255,255,255,.95) 0%, rgba(255,255,255,.8) 38%, rgba(255,255,255,0) 62%);
}
.banner.night .scrim {
  background: linear-gradient(90deg, rgba(28,33,40,.95) 0%, rgba(28,33,40,.8) 38%, rgba(28,33,40,0) 62%);
}
.banner.plain { height: auto; padding: 12px; }
.banner.plain .scrim { display: none; }
.head { position: relative; z-index: 1; display: flex; align-items: center; gap: 10px; min-width: 0; max-width: 70%; padding-bottom: 6px; }
.banner.plain .head { max-width: 100%; padding-bottom: 0; flex: 1; }
.badge {
  width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center;
  color: var(--c, var(--accent)); background: color-mix(in srgb, var(--c, var(--accent)) 16%, transparent);
}
.badge .icon { width: 22px; height: 22px; }
.titles { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.trow { display: flex; align-items: center; gap: 7px; min-width: 0; }
.name { font-size: 16px; font-weight: 700; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.sub { font-size: 12px; line-height: 1.3; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 600;
  line-height: 16px; white-space: nowrap; flex: none;
  background: color-mix(in srgb, var(--c, var(--accent)) 18%, rgba(255,255,255,.78));
  color: color-mix(in srgb, var(--c, var(--accent)) 72%, #0d2a45);
}
.night .pill {
  background: color-mix(in srgb, var(--c, var(--accent)) 28%, rgba(8,18,38,.55));
  color: color-mix(in srgb, var(--c, var(--accent)) 45%, #ffffff);
}
.dot { width: 6px; height: 6px; border-radius: 50%; background: var(--c, var(--accent)); flex: none; }

.zoom {
  all: unset; position: absolute; z-index: 2; top: 5px; right: 5px; width: 24px; height: 24px; border-radius: 50%;
  display: grid; place-items: center; cursor: pointer; color: #33506b; background: rgba(255,255,255,.55);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
}
.night .zoom { color: #ffffff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
.zoom:hover { background: rgba(255,255,255,.75); }
.night .zoom:hover { background: rgba(255,255,255,.22); }
.zoom .icon { width: 16px; height: 16px; }
.zoom:focus-visible, button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }

.body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px; }
.filters { display: flex; flex-wrap: wrap; gap: 6px; }
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.list { display: flex; flex-direction: column; gap: 7px; }
.tile {
  background: color-mix(in srgb, var(--ink) 4%, transparent);
  border: 1px solid color-mix(in srgb, var(--ink) 9%, transparent);
  border-radius: 10px; padding: 9px 10px; min-width: 0;
  display: flex; align-items: center; gap: 10px;
}
.thumb { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; flex: none; }
.tile-icon {
  width: 34px; height: 34px; border-radius: 50%; flex: none; display: grid; place-items: center;
  color: var(--c, var(--accent)); background: color-mix(in srgb, var(--c, var(--accent)) 15%, transparent);
}
.tile-main { flex: 1; min-width: 0; }
.cols .tile { flex-wrap: wrap; }
.cols .tile-main { flex-basis: calc(100% - 44px); }
.cols .tile-top { flex-wrap: wrap; gap: 2px 6px; }
.cols .tile-name { white-space: normal; overflow-wrap: anywhere; flex-basis: 100%; }
.cols .tile > button { margin-left: 44px; }
.tile-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.tile-name { font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tile-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
.sbadge {
  font-size: 11px; font-weight: 600; padding: 2px 7px; border-radius: 999px; white-space: nowrap; flex: none;
  color: var(--c, var(--accent)); background: color-mix(in srgb, var(--c, var(--accent)) 14%, transparent);
}

button {
  color: inherit; background: transparent; border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent);
  border-radius: 10px; padding: 4px 9px; font: inherit; font-size: 12px; font-weight: 500; cursor: pointer;
}
button:hover { background: color-mix(in srgb, var(--accent) 8%, transparent); }
button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
.fold-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; font-size: 13px; font-weight: 600; }
.fold-btn .icon { width: 16px; height: 16px; transition: transform .15s; }
.fold-btn[aria-expanded="false"] .icon { transform: rotate(-90deg); }
.empty { padding: 14px; text-align: center; color: var(--muted); font-size: 13px; }

@container brcard (max-width: 340px) {
  .head { max-width: 100%; }
  .banner .scene { display: none; }
  .grid { grid-template-columns: 1fr; }
}
`;
