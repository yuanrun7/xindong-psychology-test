const icons = {
  heart: '<path d="M12 20.4S4 15.6 4 9.5A4.5 4.5 0 0 1 12 6.7a4.5 4.5 0 0 1 8 2.8c0 6.1-8 10.9-8 10.9Z"/><path d="M8.2 8.3c.7-.8 1.7-1.1 2.6-.8"/>',
  sparkles: '<path d="m12 3 1.2 3.3L16.5 7.5l-3.3 1.2L12 12l-1.2-3.3-3.3-1.2 3.3-1.2L12 3Z"/><path d="m18.5 13 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8ZM5.2 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
  arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
  shield: '<path d="M12 3 5.5 5.7v5.8c0 4.3 2.8 7.8 6.5 9.5 3.7-1.7 6.5-5.2 6.5-9.5V5.7L12 3Z"/><path d="m9.2 12 1.8 1.8 4-4"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10M12 14v2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
};

export function icon(name, label, className = 'icon') {
  const drawing = icons[name] ?? icons.heart;
  return `<svg class="${className}" viewBox="0 0 24 24" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`;
}

export function coverArt(label) {
  return `
    <svg class="cover-art" viewBox="0 0 320 190" role="img" aria-label="${label}">
      <circle cx="255" cy="38" r="70" fill="#fff" opacity=".36"/>
      <circle cx="54" cy="170" r="88" fill="#fff" opacity=".2"/>
      <path d="M160 142s-55-31-55-70c0-31 39-43 55-15 16-28 55-16 55 15 0 39-55 70-55 70Z" fill="#fff" opacity=".68"/>
      <path d="m73 37 5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#fff" opacity=".75"/>
    </svg>`;
}
