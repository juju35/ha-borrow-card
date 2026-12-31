// Illustrated 90 px headers (list, split, calendar) with textured ground bars and zoom button.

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

export function borrowScene({ layout, night, uid }) {
  const id = (n) => `${uid}${n}`;
  const wall = night ? "#1b2129" : "#eef4f3";
  const wood = night ? "#4a3522" : "#b38352";

  if (layout === "split") {
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <rect width="520" height="82" fill="${wall}"/>
      <g transform="translate(334,20)">
        <rect x="0" y="14" width="52" height="40" rx="5" fill="#0d9488"/>
        <rect x="8" y="22" width="36" height="10" rx="2" fill="#f0fdfa"/>
        <rect x="74" y="20" width="52" height="34" rx="5" fill="#1d6fd6"/>
        <rect x="82" y="27" width="36" height="10" rx="2" fill="#eff6ff"/>
      </g>
      <rect y="82" width="520" height="8" fill="${wood}"/>
      <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.18)"/>
    </svg>`;
  }

  if (layout === "calendar") {
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <rect width="520" height="82" fill="${wall}"/>
      <g transform="translate(362,14)">
        <rect x="0" y="8" width="64" height="54" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
        <rect x="0" y="8" width="64" height="14" rx="4" fill="#0d9488"/>
        <circle cx="18" cy="36" r="5" fill="#0d9488"/>
        <circle cx="34" cy="36" r="5" fill="#f59e0b"/>
        <circle cx="48" cy="50" r="5" fill="#c9332b"/>
      </g>
      <rect y="82" width="520" height="8" fill="${wood}"/>
      <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.18)"/>
    </svg>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs>
      <pattern id="${id("wd")}" width="48" height="8" patternUnits="userSpaceOnUse">
        <rect width="48" height="8" fill="${wood}"/>
        <line x1="0" y1="4" x2="48" y2="4" stroke="${night ? "#362516" : "#966b3f"}" stroke-width=".6"/>
      </pattern>
    </defs>
    <rect width="520" height="82" fill="${wall}"/>
    <g transform="translate(340,18)">
      <rect x="0" y="20" width="44" height="36" rx="4" fill="#c28e3d"/>
      <rect x="14" y="14" width="16" height="6" rx="2" fill="#926323"/>
      <rect x="58" y="8" width="22" height="48" rx="3" fill="#0d9488"/>
      <rect x="84" y="14" width="20" height="42" rx="3" fill="#1d6fd6"/>
      <rect x="108" y="22" width="32" height="34" rx="4" fill="#475569"/>
      <circle cx="124" cy="39" r="9" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
    </g>
    <rect y="82" width="520" height="8" fill="url(#${id("wd")})"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.18)"/>
  </svg>`;
}
