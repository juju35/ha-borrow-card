import { CardBase, esc } from "./base.js";
import { DoneList } from "./done.js";
import { BR_ICONS, borrowScene, svgPath, zoomButton } from "./scene.js";
import { BR_CSS } from "./styles.js";
import { loanSummary, normalizeConfig, normalizeLoans, urgentTones } from "./model.js";

export class BorrowCard extends CardBase {
  static prefix = "br";
  static css = BR_CSS;
  static ticks = true;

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

  _normalize(config) {
    return normalizeConfig(config);
  }

  _configured() {
    this._filter ??= "all";
    this._done ??= new DoneList(() => this._render());
  }

  _sync() {
    if (this._config && this.isConnected) this._done.sync(this._hass, this._config.todo_entity);
  }

  _release() {
    this._done?.stop();
  }

  _watched() {
    return [this._config.todo_entity].filter(Boolean);
  }

  // Without a to-do list to keep it, nothing can be ticked off.
  get _canTick() {
    const list = this._hass?.states?.[this._config.todo_entity];
    return Boolean(list && !["unknown", "unavailable"].includes(list.state));
  }

  _act(target) {
    const filter = target.closest("[data-filter]")?.dataset.filter;
    if (filter) {
      this._filter = filter;
      this._render();
      return;
    }
    const name = target.closest("[data-done]")?.dataset.done;
    if (name && this._canTick) this._done.complete(this._hass, this._config.todo_entity, name);
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  _date(due) {
    return due ? due.toLocaleDateString(this._hass?.language || "en", { day: "numeric", month: "short" }) : "";
  }

  _tileHtml(l) {
    const avatar = l.photo
      ? `<img class="thumb" src="${esc(l.photo)}" alt="${esc(l.name)}">`
      : `<div class="tile-icon">${svgPath(BR_ICONS.swap)}</div>`;
    const dueTxt = l.returned ? this._t("returned") : l.overdue ? this._t("overdue") : this._date(l.due) || this._t(l.direction);
    return `<div class="tile tone-${l.tone}">
      ${avatar}
      <div class="tile-main">
        <div class="tile-top"><span class="tile-name">${esc(l.name)}</span><span class="sbadge">${esc(dueTxt)}</span></div>
        <div class="tile-sub">${esc(this._t(l.direction))}${l.person ? ` · ${esc(l.person)}` : ""}</div>
      </div>
      ${!l.returned && this._canTick ? `<button type="button" data-done="${esc(l.todoKey)}">${esc(this._t("mark_returned"))}</button>` : ""}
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
    return `<div class="grid cols">${col(this._t("lent"), lent)}${col(this._t("borrowed"), borrowed)}</div>`;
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
    const loans = normalizeLoans(cfg, this._done.names());
    const summary = loanSummary(loans);

    const title = cfg.title || this._t("card_title");
    const sub = this._plural(summary.activeCount, "item_one", "item_other");
    const pillTxt = this._t(summary.statusKey);

    const look = `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${summary.tone}`;
    const art = cfg.illustration ? `${borrowScene({ night, uid: this._uid, tags: urgentTones(loans) })}<div class="scrim"></div>` : "";
    const head = `<div class="head">
        <div class="badge">${svgPath(BR_ICONS.swap)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}`;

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

    this._fill(`${dark ? "dark" : ""} tone-${summary.tone}`.trim(), { look, art, head, body });
  }
}
