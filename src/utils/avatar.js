const AVATAR_GRADIENTS = [
  ['#f5a623', '#f97316'],
  ['#2f6fed', '#60a5fa'],
  ['#0f9d8f', '#34d3c4'],
  ['#8b5cf6', '#c084fc'],
  ['#ec4899', '#f472b6'],
  ['#059669', '#34d399'],
];

const hashString = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

export const getInitials = (name) => {
  const clean = (name || '').trim();
  if (!clean) return '?';
  const parts = clean.replace('Dr.', '').split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/**
 * Generates a data-URI SVG avatar with gradient background + initials.
 * No external images required -> no broken images, ever.
 */
export const generateAvatarUrl = (name, size = 160) => {
  const initials = getInitials(name);
  const [c1, c2] = AVATAR_GRADIENTS[hashString(name) % AVATAR_GRADIENTS.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#g)"/>
  <circle cx="${size * 0.5}" cy="${size * 0.42}" r="${size * 0.26}" fill="rgba(255,255,255,0.22)"/>
  <text x="${size / 2}" y="${size * 0.58}" font-family="Arial, sans-serif" font-size="${size * 0.36}" font-weight="bold" fill="#ffffff" text-anchor="middle">${initials}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
