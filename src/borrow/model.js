// Data model for Loans and Returns (ha-borrow-card).

const LAYOUTS = new Set(["list", "split", "calendar"]);

export function daysUntil(dueDate, nowMs = Date.now()) {
  if (!dueDate) return null;
  const target = Date.parse(dueDate);
  if (!Number.isFinite(target)) return null;
  return Math.ceil((target - nowMs) / 86_400_000);
}

export function normalizeLoans(config = {}, returnedIds = new Set(), nowMs = Date.now()) {
  const raw = Array.isArray(config.items) ? config.items : [];
  return raw.map((item, idx) => {
    const id = item.id || `loan-${idx}`;
    const returned = Boolean(item.returned) || returnedIds.has(id);
    const direction = item.direction === "borrowed" ? "borrowed" : "lent";
    const days = daysUntil(item.due, nowMs);
    const overdue = !returned && days != null && days < 0;
    const dueSoon = !returned && days != null && days >= 0 && days <= 3;
    const tone = returned ? "idle" : overdue ? "alert" : dueSoon ? "amber" : direction === "lent" ? "teal" : "blue";
    return {
      id,
      name: item.name || `Item #${idx + 1}`,
      person: item.person || "",
      direction,
      due: item.due || "",
      days,
      photo: item.photo || "",
      returned,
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

export function normalizeConfig(config = {}) {
  return {
    layout: LAYOUTS.has(config.layout) ? config.layout : "list",
    illustration: config.illustration !== false,
    illustration_theme: config.illustration_theme === "day" || config.illustration_theme === "night" ? config.illustration_theme : "auto",
    show_returned: config.show_returned !== false,
    zoom: config.zoom !== false,
    title: config.title || "",
    items: config.items,
  };
}
