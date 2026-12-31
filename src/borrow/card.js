import { BR_ICONS, borrowScene, svgPath, zoomButton } from "./scene.js";
import { BR_CSS } from "./styles.js";
import { loanSummary, normalizeConfig, normalizeLoans } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const brWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class BorrowCard extends HTMLElement {
  static getStubConfig() {
    return {
      layout: "list",
      items: [
        { name: "Torque wrench", person: "Marc", direction: "lent", due: "2027-01-10" },
        { name: "Camping stove", person: "Léa", direction: "borrowed", due: "2027-01-05" },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("borrow-card-editor");
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `br${++uidSeq}`;
    this._content = null;
    this._hassSig = null;
    this._filter = "all";
    this._returnedIds = new Set();
    this._openFolds = new Set();
    this.open = false;
    this._onOutside = (ev) => {
      if (this._openFolds.size && !ev.composedPath().includes(this)) {
        this._openFolds.clear();
        this._render();
      }
    };
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode)];
    if (this._hassSig && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    document.addEventListener("click", this._onOutside);
    this._render();
  }

  disconnectedCallback() {
    document.removeEventListener("click", this._onOutside);
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${BR_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => this._onClick(ev));
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _onClick(ev) {
    const zoom = ev.target.closest(".zoom");
    if (zoom) {
      ev.stopPropagation();
      this.open = !this.open;
      this._render();
      if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
      return;
    }
    const f = ev.target.closest("[data-filter]");
    if (f) {
      this._filter = f.dataset.filter;
      this._render();
      return;
    }
    const ret = ev.target.closest("[data-return]");
    if (ret) {
      this._returnedIds.add(ret.dataset.return);
      this._render();
      return;
    }
    const fold = ev.target.closest("[data-fold]");
    if (fold) {
      const k = fold.dataset.fold;
      if (this._openFolds.has(k)) this._openFolds.delete(k);
      else this._openFolds.add(k);
      this._render();
    }
  }

  _t(key, vars) {
    const w = brWords(this._hass);
    let str = w[key] ?? STRINGS.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) str = str.replaceAll(`{${k}}`, String(v));
    return str;
  }

  _plural(count, oneKey, otherKey) {
    const rule = new Intl.PluralRules(this._hass?.language || "en").select(count);
    return this._t(rule === "one" ? oneKey : otherKey, { count });
  }

  _tileHtml(l) {
    const avatar = l.photo
      ? `<img class="thumb" src="${esc(l.photo)}" alt="${esc(l.name)}">`
      : `<div class="tile-icon">${svgPath(BR_ICONS.swap)}</div>`;
    const dueTxt = l.returned ? this._t("returned") : l.overdue ? this._t("overdue") : l.due || this._t(l.direction);
    return `<div class="tile tone-${l.tone}">
      ${avatar}
      <div class="tile-main">
        <div class="tile-top"><span class="tile-name">${esc(l.name)}</span><span class="sbadge">${esc(dueTxt)}</span></div>
        <div class="tile-sub">${esc(this._t(l.direction))}${l.person ? ` · ${esc(l.person)}` : ""}</div>
      </div>
      ${!l.returned ? `<button type="button" data-return="${esc(l.id)}">${esc(this._t("mark_returned"))}</button>` : ""}
    </div>`;
  }

  _listBody(loans, cfg) {
    const active = loans.filter((l) => !l.returned && (this._filter === "all" || l.direction === this._filter));
    const returned = loans.filter((l) => l.returned);
    const filters = `<div class="filters">
      ${["all", "lent", "borrowed"].map((k) => `<button type="button" data-filter="${k}" aria-pressed="${this._filter === k}">${esc(this._t(k === "all" ? "filter_all" : k))}</button>`).join("")}
    </div>`;
    const list = active.length
      ? `<div class="list">${active.map((l) => this._tileHtml(l)).join("")}</div>`
      : `<div class="empty">${esc(this._t("empty"))}</div>`;
    const open = this._openFolds.has("returned");
    const retFold =
      cfg.show_returned && returned.length
        ? `<button type="button" class="fold-btn" data-fold="returned" aria-expanded="${open}"><span>${esc(this._t("returned"))} (${returned.length})</span>${svgPath(BR_ICONS.chevron)}</button>
           ${open ? `<div class="list">${returned.map((l) => this._tileHtml(l)).join("")}</div>` : ""}`
        : "";
    return `${filters}${list}${retFold}`;
  }

  _splitBody(loans) {
    const active = loans.filter((l) => !l.returned);
    const lent = active.filter((l) => l.direction === "lent");
    const borrowed = active.filter((l) => l.direction === "borrowed");
    const col = (title, items) => `<div style="min-width:0"><div class="tile-sub" style="margin-bottom:6px;font-weight:600">${esc(title)} (${items.length})</div><div class="list">${items.map((l) => this._tileHtml(l)).join("") || `<div class="empty">—</div>`}</div></div>`;
    return `<div class="grid">${col(this._t("lent"), lent)}${col(this._t("borrowed"), borrowed)}</div>`;
  }

  _calendarBody(loans) {
    const sorted = [...loans.filter((l) => !l.returned)].sort((a, b) => (a.days ?? 999) - (b.days ?? 999));
    return sorted.length ? `<div class="list">${sorted.map((l) => this._tileHtml(l)).join("")}</div>` : `<div class="empty">${esc(this._t("empty"))}</div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const loans = normalizeLoans(cfg, this._returnedIds);
    const summary = loanSummary(loans);

    const title = cfg.title || this._t("card_title");
    const sub = this._plural(summary.activeCount, "item_one", "item_other");
    const pillTxt = this._t(summary.statusKey);

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${summary.tone}">
      ${cfg.illustration ? `${borrowScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(BR_ICONS.swap)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "split"
          ? this._splitBody(loans)
          : cfg.layout === "calendar"
            ? this._calendarBody(loans)
            : this._listBody(loans, cfg);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${summary.tone}`.trim(), `${header}${body}`);
  }
}
