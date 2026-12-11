// ==============================================================
// SALIN NG MGA DATOS NA NASA INGLES
// Ang badge at oras ng bawat tanggapan ay nakasulat sa Ingles sa
// database at sa defaultOfficeData.js. Hindi sila hiwalay na hanay
// bawat wika — kaya dito sila isinasalin kapag Tagalog ang kiosk.
// Ang hindi kilala ay iniiwan kung ano siya: mas mabuting Ingles kaysa
// maling salin.
// ==============================================================

// Ang unang palapag ay "Ground Floor" saanman — sa mapa, sa listahan, at
// sa badge ng tanggapan.
export const floorName = (n, lang) => {
  if (Number(n) === 1) return 'Ground Floor';
  return lang === 'TL' ? `Palapag ${n}` : `Floor ${n}`;
};

// "2nd Floor - West" → "Ika-2 Palapag – West Side". Ang 1st ay "Ground Floor",
// gaya ng nasa hanay ng palapag sa mapa.
const BADGE_PLACES = {
  'Rear Grand Concourse': 'Likod ng Grand Concourse',
  'West Wing Complex': 'West Wing',
  'Left Courtyard Wing': 'Kaliwang bahagi ng Courtyard',
  'West Wing Corridor': 'Pasilyo ng West Wing',
  'Central Concourse Wall': 'Central Concourse',
  'Central Concourse Gate': 'Harap ng Central Concourse',
  'East Wing Utilities': 'East Wing (Utilities)',
  'Utilities Section': 'Utilities',
  'Main Lobby (Left of Entrance)': 'Main Lobby (Kaliwa ng Pasukan)',
  'Main Entrance (Right Side)': 'Main Entrance (Kanan)',
  'West Wing': 'West Wing',
  'North Wing': 'North Wing',
  'East Wing': 'East Wing',
  'South Wing': 'South Wing',
  'West': 'West Side',
  'North': 'North Side',
  'East': 'East Side',
  'South': 'South Side',
  'Center': 'Gitna',
  'Utilities': 'Utilities',
};

const ORDINAL_FLOOR_TL = {
  1: 'Ground Floor',
  2: 'Ika-2 Palapag',
  3: 'Ika-3 Palapag',
  4: 'Ika-4 Palapag',
  5: 'Ika-5 Palapag',
  6: 'Ika-6 Palapag',
  7: 'Ika-7 Palapag',
};

export const localizeBadge = (badge, lang) => {
  if (typeof badge !== 'string') return badge;
  // "1st Floor - West Wing" → "Ground Floor - West Wing" kahit Ingles.
  if (lang !== 'TL') return badge.replace(/^(\s*)1st\s+Floor\b/i, '$1Ground Floor');
  const m = badge.match(/^\s*(\d)(?:st|nd|rd|th)\s+Floor\s*(?:[-–]\s*(.*))?$/i);
  if (!m) return badge;
  const floor = ORDINAL_FLOOR_TL[m[1]] || `Palapag ${m[1]}`;
  if (!m[2]) return floor;
  const place = m[2].trim();
  return `${floor} – ${BADGE_PLACES[place] || place}`;
};

// Mga karaniwang pariralang nasa oras ng tanggapan.
const HOURS_PHRASES = [
  [/24\/7 Safety Dispatch Window/i, '24/7 Safety Dispatch Window'],
  [/Open 24\/7/i, 'Bukas 24/7'],
  [/By Reservation/i, 'Kailangan ng reservation'],
  [/Closed for Renovation/i, 'Sarado — inaayos'],
  [/\(Event Dependent\)/i, '(Depende sa event)'],
  [/\(Mon-Fri\)/i, '(Lunes–Biyernes)'],
  [/\(Mon-Sat\)/i, '(Lunes–Sabado)'],
  [/\(Daily\)/i, '(Araw-araw)'],
];

export const localizeHours = (hours, lang) => {
  if (lang !== 'TL' || typeof hours !== 'string') return hours;
  return HOURS_PHRASES.reduce((text, [re, tl]) => text.replace(re, tl), hours);
};

// Kalagayan ng elevator o escalator (tingnan ang getLiftStatuses sa
// api.js), para sa route picker at sa mapa. Walang label ang 'available'
// — doon walang kailangang sabihin.
export const liftStatusLabel = (status, lang) => {
  const EN = lang !== 'TL';
  if (status === 'maintenance') return EN ? 'Under maintenance' : 'Inaayos';
  if (status === 'broken') return EN ? 'Out of order' : 'Sira';
  return '';
};

// Ang paliwanag ng tanggapan sa wikang napili. Kapag wala pang Tagalog
// na bersyon, ang Ingles ang lumalabas — hindi blangko.
export const officeDescription = (office, lang) => {
  if (!office) return '';
  if (lang === 'TL' && typeof office.descriptionTl === 'string' && office.descriptionTl.trim() !== '') {
    return office.descriptionTl;
  }
  return office.description || '';
};
