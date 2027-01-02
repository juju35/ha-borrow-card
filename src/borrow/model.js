// Data model for Loans and Returns (ha-borrow-card).

const LAYOUTS = new Set(["list", "split", "calendar"]);

// A date alone is a day of the browser's calendar, not midnight UTC.
const asDate = (v) => {
  if (!v) return null;
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? `${v}T00:00:00` : v);
  return Number.isNaN(d.getTime()) ? null : d;
};
const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

export function daysUntil(dueDate, nowMs = Date.now()) {
  if (!dueDate) return null;
  const due = asDate(dueDate);
  if (!due) return null;
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((midnight(due) - midnight(new Date(nowMs))) / 86_400_000);
}

export function normalizeLoans(config = {}, returned = new Set(), nowMs = Date.now()) {
  const items = rows(config.items);
  const counts = new Map();
  const seen = new Set();
  for (const item of items) counts.set(item.name, (counts.get(item.name) ?? 0) + 1);
  return items.map((item, idx) => {
    const id = item.id || `loan-${idx}`;
    const name = item.name || `Item #${idx + 1}`;
    const todoKey = counts.get(name) > 1 ? String(id) : name;
    // Ticked off by its name before another one took the same: it is the first of them.
    const first = !seen.has(name);
    seen.add(name);
    const isBack = Boolean(item.returned) || returned.has(id) || returned.has(todoKey) || (first && returned.has(name));
    const direction = item.direction === "borrowed" ? "borrowed" : "lent";
    const days = daysUntil(item.due, nowMs);
    const overdue = !isBack && days != null && days < 0;
    const dueSoon = !isBack && days != null && days >= 0 && days <= 3;
    const tone = isBack ? "idle" : overdue ? "alert" : dueSoon ? "amber" : direction === "lent" ? "teal" : "blue";
    return {
      id,
      name,
      todoKey,
      person: item.person || "",
      direction,
      due: asDate(item.due),
      days,
      photo: item.photo || "",
      returned: isBack,
      overdue,
      dueSoon,
      tone,
    };
  });
}

export function loanSummary(loans) {
  const active = loans.filter((l) => !l.returned);
  if (!active.length) return { tone: "idle", statusKey: "status_clear", activeCount: 0, overdueCount: 0 };
  const overdueCount = active.filter((l) => l.overdue).length;
  const dueSoon = active.some((l) => l.dueSoon);
  const tone = overdueCount ? "alert" : dueSoon ? "amber" : "teal";
  const statusKey = overdueCount ? "status_overdue" : dueSoon ? "status_due_soon" : "status_active";
  return { tone, statusKey, activeCount: active.length, overdueCount };
}

// The colours of the three most urgent loans, for the labels of the header.
export const urgentTones = (loans) =>
  loans
    .filter((l) => !l.returned)
    .sort((a, b) => (a.days ?? Number.POSITIVE_INFINITY) - (b.days ?? Number.POSITIVE_INFINITY) || 0)
    .slice(0, 3)
    .map((l) => l.tone);

export function normalizeConfig(config = {}) {
  return {
    layout: LAYOUTS.has(config.layout) ? config.layout : "list",
    illustration: config.illustration !== false,
    illustration_theme: config.illustration_theme === "day" || config.illustration_theme === "night" ? config.illustration_theme : "auto",
    show_returned: config.show_returned !== false,
    zoom: config.zoom !== false,
    title: config.title || "",
    todo_entity: config.todo_entity || "",
    items: config.items,
  };
}
