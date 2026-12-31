// ಕಥೆಯ ಪಠ್ಯವನ್ನು ಪಾತ್ರ, ದೃಶ್ಯ, ಸಂಭಾಷಣೆಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ. ಯಾವ server ಅಥವಾ API ಬೇಕಿಲ್ಲ.

// kind -> label, gender, age and drawing recipe (see draw.js)
export const KINDS = {
  man: { l: 'ಗಂಡಸು', g: 'm' }, woman: { l: 'ಹೆಂಗಸು', g: 'f' }, boy: { l: 'ಹುಡುಗ', g: 'm', age: 'child' }, girl: { l: 'ಹುಡುಗಿ', g: 'f', age: 'child' },
  farmer: { l: 'ರೈತ', g: 'm' }, king: { l: 'ರಾಜ', g: 'm' }, queen: { l: 'ರಾಣಿ', g: 'f' }, prince: { l: 'ರಾಜಕುಮಾರ', g: 'm' }, princess: { l: 'ರಾಜಕುಮಾರಿ', g: 'f' },
  minister: { l: 'ಮಂತ್ರಿ', g: 'm' }, soldier: { l: 'ಸೈನಿಕ', g: 'm' }, officer: { l: 'ಸೇನಾಧಿಕಾರಿ', g: 'm' }, general: { l: 'ಸೇನಾಪತಿ', g: 'm', age: 'old' }, pilot: { l: 'ಪೈಲಟ್', g: 'm' }, grandpa: { l: 'ಅಜ್ಜ', g: 'm', age: 'old' }, grandma: { l: 'ಅಜ್ಜಿ', g: 'f', age: 'old' },
  sage: { l: 'ಗುರು / ಋಷಿ', g: 'm', age: 'old' }, merchant: { l: 'ವ್ಯಾಪಾರಿ', g: 'm' }, teacher: { l: 'ಶಿಕ್ಷಕ', g: 'm' }, teacherF: { l: 'ಶಿಕ್ಷಕಿ', g: 'f' },
  business: { l: 'ಉದ್ಯಮಿ', g: 'm' }, hero: { l: 'ಸೂಪರ್ ಹೀರೋ', g: 'm' }, heroF: { l: 'ಸೂಪರ್ ಹೀರೋ (ಮಹಿಳೆ)', g: 'f' }, robot: { l: 'ರೋಬೋಟ್', g: 'm' }, scientist: { l: 'ವಿಜ್ಞಾನಿ', g: 'm' }, wizard: { l: 'ಮಾಯಾವಿ / ಮಾಂತ್ರಿಕ', g: 'm' }, witch: { l: 'ಮಾಯಾವಿನಿ', g: 'f' }, coder: { l: 'ಡಿಜಿಟಲ್ ಯೋಧ', g: 'm' }, doctor: { l: 'ವೈದ್ಯ', g: 'm' }, police: { l: 'ಪೊಲೀಸ್', g: 'm' }, thief: { l: 'ಕಳ್ಳ', g: 'm' }, demon: { l: 'ರಾಕ್ಷಸ', g: 'm', age: 'giant' },
  lion: { l: 'ಸಿಂಹ', g: 'm', a: 1 }, tiger: { l: 'ಹುಲಿ', g: 'm', a: 1 }, fox: { l: 'ನರಿ', g: 'm', a: 1 }, rabbit: { l: 'ಮೊಲ', g: 'f', a: 1, age: 'child' }, bear: { l: 'ಕರಡಿ', g: 'm', a: 1 },
  monkey: { l: 'ಕೋತಿ', g: 'm', a: 1, age: 'child' }, elephant: { l: 'ಆನೆ', g: 'm', a: 1 }, dog: { l: 'ನಾಯಿ', g: 'm', a: 1, age: 'child' }, cat: { l: 'ಬೆಕ್ಕು', g: 'f', a: 1, age: 'child' }, mouse: { l: 'ಇಲಿ', g: 'f', a: 1, age: 'child' },
  cow: { l: 'ಹಸು', g: 'f', a: 1 }, turtle: { l: 'ಆಮೆ', g: 'm', a: 1, age: 'child' }, crow: { l: 'ಕಾಗೆ', g: 'f', a: 1, age: 'child' }, parrot: { l: 'ಗಿಳಿ', g: 'f', a: 1, age: 'child' }
};
export const BGS = { village: 'ಹಳ್ಳಿ', forest: 'ಕಾಡು', home: 'ಮನೆ', palace: 'ಅರಮನೆ', river: 'ನದಿ / ಕೆರೆ', field: 'ಹೊಲ', hill: 'ಬೆಟ್ಟ', city: 'ನಗರ', school: 'ಶಾಲೆ', temple: 'ದೇವಸ್ಥಾನ', beach: 'ಸಮುದ್ರ' };
export const TIMES = { morning: 'ಬೆಳಿಗ್ಗೆ', day: 'ಹಗಲು', evening: 'ಸಂಜೆ', night: 'ರಾತ್ರಿ' };
export const FX = { none: 'ಇಲ್ಲ', rain: 'ಮಳೆ', storm: 'ಗುಡುಗು ಮಿಂಚು', wind: 'ಗಾಳಿ, ಎಲೆಗಳು', fire: 'ಬೆಂಕಿ', magic: 'ಮಾಯೆ', party: 'ಹಬ್ಬ', speed: 'ವೇಗ', snow: 'ಹಿಮ' };
export const EMO = { calm: 'ಶಾಂತ', happy: 'ಸಂತೋಷ', sad: 'ದುಃಖ', angry: 'ಕೋಪ', scared: 'ಭಯ', wow: 'ಆಶ್ಚರ್ಯ' };
export const ACT = { stand: 'ನಿಂತು', walk: 'ನಡಿಗೆ', run: 'ಓಟ', jump: 'ಜಿಗಿತ', sleep: 'ನಿದ್ದೆ', dance: 'ಕುಣಿತ' };

const words = (o) => Object.entries(o).flatMap(([k, v]) => v.split(' ').map((s) => [s, k])).sort((a, b) => b[0].length - a[0].length);
const ROLE = words({
  prince: 'ರಾಜಕುಮಾರ ಯುವರಾಜ', princess: 'ರಾಜಕುಮಾರಿ ಯುವರಾಣಿ', king: 'ರಾಜ ಮಹಾರಾಜ ದೊರೆ', queen: 'ರಾಣಿ ಮಹಾರಾಣಿ', minister: 'ಮಂತ್ರಿ', soldier: 'ಸೈನಿಕ ಯೋಧ', officer: 'ಸೇನಾಧಿಕಾರಿ ಕಮಾಂಡರ್ ಕರ್ನಲ್ ಮೇಜರ್ ಕ್ಯಾಪ್ಟನ್', general: 'ಸೇನಾಪತಿ ಜನರಲ್', pilot: 'ಪೈಲಟ್',
  farmer: 'ರೈತ ಕೃಷಿಕ', grandpa: 'ಅಜ್ಜ ತಾತ ಮುದುಕ ವೃದ್ಧ', grandma: 'ಅಜ್ಜಿ ಮುದುಕಿ ವೃದ್ಧೆ', sage: 'ಗುರು ಋಷಿ ಮುನಿ ಸನ್ಯಾಸಿ ಸಾಧು ಪೂಜಾರಿ', merchant: 'ವ್ಯಾಪಾರಿ ಶ್ರೀಮಂತ ಅಂಗಡಿಯವ ಮಾಲೀಕ', teacherF: 'ಶಿಕ್ಷಕಿ', teacher: 'ಶಿಕ್ಷಕ ಮೇಷ್ಟ್ರು',
  hero: 'ಸೂಪರ್‌ಹೀರೋ ಸೂಪರ್ಹೀರೋ ಸೂಪರ್‌ಮ್ಯಾನ್ ಮಹಾವೀರ', heroF: 'ಸೂಪರ್‌ವುಮನ್ ಸೂಪರ್‌ಗರ್ಲ್ ಮಹಾವೀರೆ', robot: 'ರೋಬೋಟ್ ರೋಬೊಟ್ ರೋಬೋ ಯಂತ್ರಮಾನವ', scientist: 'ವಿಜ್ಞಾನಿ', wizard: 'ಮಾಯಾವಿ ಮಾಂತ್ರಿಕ ಮಂತ್ರವಾದಿ ಜಾದೂಗಾರ', witch: 'ಮಾಯಾವಿನಿ ಮಾಂತ್ರಿಕಿ ಜಾದೂಗಾರ್ತಿ', coder: 'ಹ್ಯಾಕರ್',
  business: 'ಉದ್ಯಮಿ ಬಿಸಿನೆಸ್‌ಮನ್ ಬಿಸಿನೆಸ್ಮನ್', doctor: 'ವೈದ್ಯ ಡಾಕ್ಟರ್', police: 'ಪೊಲೀಸ್ ಪೋಲೀಸ್', thief: 'ಕಳ್ಳ ದರೋಡೆಕೋರ', demon: 'ರಾಕ್ಷಸ ಭೂತ ದೆವ್ವ', man: 'ಯುವಕ ತಂದೆ ಅಪ್ಪ ಗಂಡ ಮನುಷ್ಯ ಬೇಟೆಗಾರ ಮರಕಡಿಯುವವ ಅಣ್ಣ ಸೇವಕ', woman: 'ಯುವತಿ ತಾಯಿ ಅಮ್ಮ ಹೆಂಡತಿ ಮಹಿಳೆ ಹೆಂಗಸು ಅಕ್ಕ',
  boy: 'ಹುಡುಗ ಬಾಲಕ ಮಗ ಮಗು ತಮ್ಮ', girl: 'ಹುಡುಗಿ ಬಾಲಕಿ ಮಗಳು ಮಗಳ ತಂಗಿ', lion: 'ಸಿಂಹ', tiger: 'ಹುಲಿ ಚಿರತೆ', fox: 'ನರಿ ತೋಳ', rabbit: 'ಮೊಲ', bear: 'ಕರಡಿ', monkey: 'ಕೋತಿ ಮಂಗ ವಾನರ ಕಪಿ', elephant: 'ಆನೆ', dog: 'ನಾಯಿ', cat: 'ಬೆಕ್ಕು ಬೆಕ್ಕಿ', mouse: 'ಇಲಿ',
  cow: 'ಹಸು ಆಕಳು ಆಕಳ ಎತ್ತು', turtle: 'ಆಮೆ', crow: 'ಕಾಗೆ', parrot: 'ಗಿಳಿ ಹಕ್ಕಿ ಪಕ್ಷಿ ಗುಬ್ಬ'
});
const FULL = ['ಚಿರತೆ', 'ತೋಳ', 'ಎತ್ತು']; // animals drawn as a close relative but called by their own name
const NOTROLE = /^(ಎತ್ತುತ್ತ|ಸಿಂಹಾಸನ|ಮಂಗಳ|ಗುರುತ|ಗುರುವಾರ|ಕಳ್ಳತನ|ರಾಜಧಾನಿ|ರಾಜಕೀಯ|ರಾಜಕಾರಣ|ಅಪ್ಪಣೆ|ಅಪ್ಪಿ|ಗಂಡಾಂತರ|ಅಮ್ಮನವರ|ತಮ್ಮನ್ನು|ತಮ್ಮದ|ತಮ್ಮೊ|ತಾತ್ಕ|ಮಗ್ಗ|ಅಕ್ಕಪಕ್ಕ|ಅಕ್ಕಿ|ಭೂತಕಾಲ)|^(ತಮ್ಮ|ಗುಬ್ಬ)$/;
const PLACE = words({
  forest: 'ಕಾಡು ಕಾಡಿ ಕಾಡಲ್ಲಿ ಕಾನನ ಅರಣ್ಯ', village: 'ಹಳ್ಳಿ ಊರು ಊರಿ ಊರಲ್ಲಿ ಗ್ರಾಮ', home: 'ಮನೆ ಗುಡಿಸಲು ಗುಡಿಸಲಿ', palace: 'ಅರಮನೆ ಆಸ್ಥಾನ', river: 'ನದಿ ಕೆರೆ ಹೊಳೆ ಬಾವಿ ಸರೋವರ', field: 'ಹೊಲ ಗದ್ದೆ ತೋಟ ಜಮೀನು ಜಮೀನಿ',
  hill: 'ಬೆಟ್ಟ ಗುಡ್ಡ ಪರ್ವತ ಗುಹೆ', city: 'ನಗರ ಪಟ್ಟಣ ಪೇಟೆ ಬೆಂಗಳೂರು ಬೆಂಗಳೂರಿ ರಸ್ತೆ ಮಾರುಕಟ್ಟೆ', school: 'ಶಾಲೆ ತರಗತಿ', temple: 'ದೇವಸ್ಥಾನ ದೇವಾಲಯ ಗುಡಿಗೆ ಗುಡಿಯ', beach: 'ಸಮುದ್ರ ಕಡಲ'
});
const TIME = words({ night: 'ರಾತ್ರಿ ಮಧ್ಯರಾತ್ರಿ ಕತ್ತಲ', evening: 'ಸಂಜೆ ಸಾಯಂಕಾಲ', morning: 'ಬೆಳಿಗ್ಗೆ ಬೆಳಗ್ಗೆ ಮುಂಜಾನೆ ಮರುದಿನ', day: 'ಮಧ್ಯಾಹ್ನ ಹಗಲು' });
const FXW = words({ storm: 'ಗುಡುಗು ಗುಡುಗಿ ಮಿಂಚು ಮಿಂಚಿ ಬಿರುಗಾಳಿ', rain: 'ಮಳೆ', wind: 'ಗಾಳಿ', fire: 'ಬೆಂಕಿ', magic: 'ಮಾಯ ಮಾಂತ್ರಿಕ ಜಾದೂ ವರ ದೇವರು ದೇವತೆ', party: 'ಹಬ್ಬ ಮದುವೆ ಜಾತ್ರೆ ಉತ್ಸವ ಸಂಭ್ರಮ', speed: 'ಯುದ್ಧ ಹೋರಾಟ ಹೋರಾಡಿ', snow: 'ಹಿಮ' });
const EMOW = words({ happy: 'ಸಂತೋಷ ಖುಷಿ ಆನಂದ ನಕ್ಕ ನಗು ನಗುತ್ತ ಧನ್ಯವಾದ ಸಂಭ್ರಮ', sad: 'ದುಃಖ ಅತ್ತ ಅಳು ಅಳುತ್ತ ಬೇಸರ ಕಣ್ಣೀರು ಕಷ್ಟ ಹಸಿವ ಕ್ಷಮಿಸ', angry: 'ಕೋಪ ಸಿಟ್ಟು ಸಿಟ್ಟಿ ಘರ್ಜಿ ಯುದ್ಧ', scared: 'ಭಯ ಹೆದರ ಹೆದರಿ ಕಾಪಾಡ ನಡುಗ', wow: 'ಆಶ್ಚರ್ಯ ಅಚ್ಚರಿ ಅಯ್ಯೋ ಅರೆ' });
const ACTW = words({ run: 'ಓಡಿ ಓಡು ಓಡುತ್ತ', jump: 'ಹಾರಿ ಜಿಗಿ ನೆಗೆ', sleep: 'ನಿದ್ದೆ ನಿದ್ರೆ ಮಲಗಿ', dance: 'ಕುಣಿ ನೃತ್ಯ', walk: 'ನಡೆದ ನಡೆಯು ಹೋದ ಹೋಗು ಹೋಯಿ ಹೊರಟ ಬಂದ ಬಂದಿ' });
const FEMALE = /^(ಸೀತ|ಗೀತ|ಲಕ್ಷ್ಮಿ|ರಾಧ|ಗೌರಿ|ಲತ|ಸರಸ್ವತಿ|ಕಾವೇರಿ|ಪಾರ್ವತಿ|ಮೀರ|ಅನು|ಪೂಜ|ಕವಿತ|ಸುಮ|ಶಾಂತ|ಗಂಗ|ಚೈತ್ರ|ದಿವ್ಯ|ಅನಿತ|ಸುನಿತ|ಮಮತ|ರಮ್ಯ|ಪುಟ್ಟಿ|ನಂದಿನಿ|ಭಾಗ್ಯ|ಜಯ$|ಮಾಲ)|(ಮ್ಮ|ಕ್ಕ|ವತಿ|ತಾ|ಿಣಿ|ಶ್ರೀ)$/;
const SAY = /(ಹೇಳಿ|ಕೇಳಿ|ಕೂಗಿ|ಎಂದ|ಅಂದ|ಉತ್ತರಿಸಿ|ನುಡಿದ|ಬೇಡಿ|ಘರ್ಜಿ|ಎನ್ನು)/;
const NARR = /^(ನಿರೂಪಕ|ನಿರೂಪಣೆ|ಕಥೆ|ಕಥೆಗಾರ|narrator)/i;

const VIRAMA = '\u0CCD';
const starts = (w, s) => w.startsWith(s) && w[s.length] !== VIRAMA;
const split = (t) => t.split(/[\s,;:"“”'‘’()\-–.!?।]+/).filter(Boolean);
const find = (ws, table) => { for (const w of ws) if (!/^(ಹೊಳೆಯಿ|ಹೊಳೆಯು|ಹೆದರಬೇಡ|ಭಯಪಡಬೇಡ|ಅಳಬೇಡ|ಕಾಡುವ|ಕಾಡುತ್ತ)/.test(w)) for (const [s, k] of table) if (starts(w, s)) return k; return null; };
const NAME = /^(ರಾಜು|ರಾಜೇ|ರಾಜಣ್ಣ|ರಾಜಮ್ಮ|ರಾಜೀವ|ರಾಜಶೇ|ರಾಜಪ್ಪ|ಮಂಗಮ್ಮ|ಗುರುರಾಜ|ಗುರುಪ್ರ|ಅಣ್ಣಪ್ಪ|ಅಕ್ಕಮ್ಮ|ಸಿಂಹಾದ್ರಿ)/; // people's names that begin like a role
const roleOf = (w) => { if (NOTROLE.test(w) || NAME.test(w)) return null; for (const [s, k] of ROLE) if (starts(w, s)) return { k, s }; return null; };

/* names used without "ಎಂಬ": common ones, ones ending in -ಅಪ್ಪ -ಅಮ್ಮ -ಅಣ್ಣ -ಅಯ್ಯ, and any word that opens a sentence about one person and comes back later */
const MALE = 'ರಾಮು ರಾಮ ಕಿರಣ್ ರವಿ ರಾಜು ಸೋಮು ಸೋಮ ಗೋಪಾಲ ಗೋಪಿ ಕೃಷ್ಣ ಅರ್ಜುನ ಮಂಜುನಾಥ ಮಂಜು ಸುರೇಶ ರಮೇಶ ಮಹೇಶ ಗಣೇಶ ದಿನೇಶ ಮೋಹನ ಸಚಿನ್ ಬಸವ ಶಿವು ಚಂದ್ರು ನಾಗರಾಜ ಅಜಯ ವಿನಯ ಭೀಮ ತಿಮ್ಮ ಚಿಂಟು ಪುಟ್ಟಣ್ಣ'.split(' '), GIRLS = 'ಸೀತ ಗೀತಾ ಲಕ್ಷ್ಮಿ ರಾಧ ಗೌರಿ ಲತಾ ಸರಸ್ವತಿ ಪಾರ್ವತಿ ಮೀರಾ ಪೂಜಾ ಕವಿತಾ ಸುಮಾ ಚೈತ್ರಾ ದಿವ್ಯಾ ಅನಿತಾ ಸುನಿತಾ ಮಮತಾ ರಮ್ಯಾ ನಂದಿನಿ ಭಾಗ್ಯಾ ಮಾಲಾ'.split(' ');
const KIN = /^((?:[ಅ-ಔ]|[ಕ-ಹ](?:್[ಕ-ಹ])*[ಾ-ೌ]?ಂ?){2,}?(ಮ್ಮ|ಣ್ಣ|ಪ್ಪ|ಯ್ಯ))(?!್)/, CHILD = /(ಶಾಲೆ|ತರಗತಿ|ಆಟವಾಡ|ಆಟ ಆಡ|ಆಟಿಕೆ)/;
const COMMON = /^(ಅವ|ಇವ|ಆತ|ಆಕೆ|ಈತ|ಈಕೆ|ನಾನು|ನೀನು|ನಮ್ಮ|ನಿಮ್ಮ|ತನ್ನ|ನನ್ನ|ನಿನ್ನ|ಆಗ|ಈಗ|ಒಂದು|ಒಬ್ಬ|ಒಮ್ಮೆ|ಇನ್ನ|ಮತ್ತ|ನಂತರ|ಬಳಿಕ|ಆದರೆ|ಕೊನೆ|ತಕ್ಷಣ|ಹೀಗೆ|ಅಂದು|ಇಂದು|ಅಲ್ಲಿ|ಇಲ್ಲಿ|ಯಾರ|ಎಲ್ಲ|ಬಡ|ದೊಡ್ಡ|ಚಿಕ್ಕ|ಪುಟ್ಟ|ಸಣ್ಣ|ಒಳ್ಳೆ|ಕೆಟ್ಟ|ಸುಂದರ|ಸೂರ್ಯ|ಚಂದ್ರ|ದೇವ|ಜೋರ|ಬೇಗ|ತುಂಬ|ಪ್ರತಿ|ಕೂಡಲೇ|ಏಕೆ|ಏನು|ಹಾಗ|ಸ್ನೇಹಿತ|ಗೆಳ|ಡಿಜಿಟಲ್|ಮ್ಯಾಟ್ರಿಕ್ಸ್|ಮಾಯಾ|ಮಂತ್ರ|ಜಾದೂ)/;
function findNames(text) {
  const names = new Map(), all = split(text), said = new Set(all.filter((_, i) => /^(ಎಂಬ|ಹೆಸರಿನ)/.test(all[i + 1] || '')));
  const add = (stem, name, f, s) => { if ([...said].some((x) => starts(x, stem)) || names.has(stem)) return; names.set(stem, { name, kind: CHILD.test(s) ? (f ? 'girl' : 'boy') : f ? 'woman' : 'man' }); };
  for (const s of text.replace(/["“][^"”]*["”]/g, ' ').match(/[^.!?।\n]+/g) || []) {
    const ws = split(s), verb = ws.at(-1) || '';
    ws.forEach((w, i) => {
      if (roleOf(w)) return;
      const m = MALE.find((x) => starts(w, x)), f = GIRLS.find((x) => starts(w, x)), k = w.match(KIN);
      if (m) return add(m, m, false, s); if (f) return add(f, f === 'ಸೀತ' || f === 'ರಾಧ' ? f + 'ಾ' : f, true, s);
      if (k && !COMMON.test(w) && !NOTROLE.test(w)) return add(k[1], k[1], k[2] === 'ಮ್ಮ', s);
      if (i || ws.length < 2 || COMMON.test(w) || NOTROLE.test(w) || /(ಲ್ಲಿ|ಗೆ|ಕ್ಕೆ|ಿಂದ|ನ್ನು|ದ|ಂತೆ|ಾಗ|ಾಗಿ|ರು|ವು|ೂ|ೇ|ುತ್ತ)$/.test(w) || !/(ನು|ಳು|ತ್ತಾನೆ|ತ್ತಾಳೆ)$/.test(verb) || /ಗಳು$/.test(verb)) return;
      if ([PLACE, TIME, FXW, EMOW, ACTW].some((t) => find([w], t))) return;
      const stem = w.replace(/[ಾಿೀುೆ]$/, ''); if (stem.length > 1 && all.filter((x) => starts(x, stem)).length > 1) add(stem, w, /(ಳು|ತ್ತಾಳೆ)$/.test(verb), s);
    });
  }
  return [...names].sort((a, b) => b[0].length - a[0].length);
}

const SKIN = ['#f2c49b', '#e3a878', '#c98a5c', '#f6d2ae'], CLOTH = ['#e23b3b', '#2f7fd1', '#f29b1d', '#1f9d74', '#8a46c4', '#d63384', '#0d9aa8', '#c65a1e'];
const VOICE = { m: ['kn+m3', 38], f: ['kn+f2', 58] };

export function makeChar(name, kind, n) {
  const K = KINDS[kind], v = VOICE[K.g];
  let voice = v[0], pitch = v[1] + ((n * 7) % 15) - 6;
  if (K.age === 'child') { voice = 'kn+f4'; pitch = (K.g === 'm' ? 70 : 82) + (n % 3) * 4; }
  if (K.age === 'old') pitch = K.g === 'm' ? 26 : 48;
  if (K.age === 'giant' || kind === 'lion' || kind === 'bear') { voice = 'kn+m7'; pitch = 12; }
  return { id: 'c' + n, name, kind, skin: SKIN[n % 4], cloth: CLOTH[(n * 3) % 8], hair: ['#1d1420', '#3a1f14', '#2a1a3a'][n % 3], voice, pitch };
}

export function parseStory(text) {
  const names = findNames(text), chars = [], alias = [], add = (name, kind) => { const c = makeChar(name, kind, chars.length); chars.push(c); return c; };
  const link = (stem, c) => { alias.push([stem, c.id]); alias.sort((a, b) => b[0].length - a[0].length); };
  const who = (w) => { for (const [s, id] of alias) if (starts(w, s) && !NOTROLE.test(w) && (!NAME.test(w) || NAME.test(s))) return id; return null; };
  const byName = (nm, kind) => { const got = who(nm); if (got) return got; const c = add(nm, kind || (FEMALE.test(nm) ? 'woman' : 'man')); link(nm.replace(/ಾ$/, ''), c); return c.id; };

  // register "X ಎಂಬ ರೈತ", then plain roles, and return the ids mentioned in order
  const scan = (t) => {
    const ids = [], ws = split(t), i = ws.findIndex((w) => /^(ಎಂಬ|ಹೆಸರಿನ)/.test(w));
    if (i > 0) {
      const next = ws.slice(i + 1, i + 5), r = next.map(roleOf).find(Boolean), place = find(next.slice(0, 2), PLACE);
      if (r || !place) {
        const nm = [ws[i - 1]]; if (ws[i - 2] === 'ಮತ್ತು' && ws[i - 3]) nm.unshift(ws[i - 3]);
        const kids = /(ಮಕ್ಕಳು|ಸ್ನೇಹಿತ|ಗೆಳೆಯ)/.test(next.join(' '));
        for (const x of nm) { const id = byName(x, r ? r.k : kids ? (FEMALE.test(x) ? 'girl' : 'boy') : null); if (!ids.includes(id)) ids.push(id); if (r && nm.length === 1 && !who(r.s)) link(r.s, chars.find((c) => c.id === id)); }
      }
    }
    ws.forEach((w, j) => { // "ಕಮಾಂಡರ್ ವಿಕ್ರಮ್": a rank and then the name
      const r = roleOf(w), n = ws[j + 1]; if (!r || !/^(officer|general|pilot)$/.test(r.k) || !n || roleOf(n) || who(n) || !(n.endsWith(VIRAMA) || names.some(([s]) => starts(n, s)))) return;
      const c = add(n, r.k), stem = n.replace(/್$/, ''); link(n, c); if (stem !== n) link(stem, c); else link(stem.replace(/[ಾಿೀುೆ]$/, ''), c); if (!who(w)) link(r.s, c);
    });
    for (const w of ws) {
      let id = who(w);
      if (!id && !NOTROLE.test(w)) { const n = names.find(([s]) => starts(w, s)); if (n) { const c = add(n[1].name, n[1].kind); link(n[0], c); id = c.id; } }
      if (!id) { const r = roleOf(w); if (r) { const same = chars.find((c) => c.kind === r.k && c.name === KINDS[r.k].l); const c = (!FULL.includes(r.s) && same) || add(FULL.includes(r.s) ? r.s : KINDS[r.k].l === r.s || KINDS[r.k].a ? KINDS[r.k].l : r.s, r.k); link(r.s, c); id = c.id; } }
      if (id && !ids.includes(id)) ids.push(id);
    }
    return ids;
  };

  let lines = text.replace(/\r/g, '').split('\n').map((s) => s.trim()).filter(Boolean), title = '';
  if (lines.length > 1 && lines[0].length < 50 && !/[.!?।:"“]/.test(lines[0].slice(0, -1)) && !/[.।]$/.test(lines[0])) title = lines.shift();
  else if (/^(ಶೀರ್ಷಿಕೆ|title)\s*:/i.test(lines[0] || '')) title = lines.shift().split(':').slice(1).join(':').trim();

  // names used as "ರಾಮ: ..." are known from the start
  const beats = [];
  let last = null, prev = null;
  const push = (t, sp, ctx) => { t = t.trim(); if (split(t).length) beats.push({ text: t, speaker: sp, ctx: ctx || t, ids: null }); };
  const sentences = (t) => t.match(/[^.!?।]+[.!?।]*/g) || [];
  const speak = (ids) => { let id = ids[0]; if (!id) id = prev && prev !== last ? prev : (chars.find((c) => c.id !== last) || {}).id || null; if (id !== last) { prev = last; last = id; } return id; };
  for (const line of lines) {
    const m = line.match(/^([^:"“.!?]{1,30})\s*[:：]\s*(.+)$/);
    if (m && split(m[1]).length <= 3) {
      const nm = m[1].replace(/\(.*?\)/g, '').trim();
      if (NARR.test(nm)) { for (const s of sentences(m[2])) { scan(s); push(s, null); } continue; }
      const w0 = split(nm)[0], r = roleOf(w0), id = who(w0) || (r || names.some(([s]) => starts(w0, s)) ? scan(nm)[0] : byName(nm, null));
      speak([id]); push(m[2].replace(/["“”]/g, ''), id); continue;
    }
    const parts = line.split(/["“”]/);
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        let t = parts[i];
        if (i > 0) { const s = sentences(t)[0] || ''; if (SAY.test(s) && split(s).length <= 6) t = t.slice(s.length); }
        const ss = sentences(t);
        ss.forEach((s, j) => { const tag = j === ss.length - 1 && i + 1 < parts.length && (split(s).length <= 5 && SAY.test(s) || split(s).length <= 2); scan(s); if (!tag) push(s, null); });
      } else {
        const after = sentences(parts[i + 1] || '')[0] || '', before = (sentences(parts[i - 1] || '').pop() || '');
        let ids = SAY.test(after) ? scan(after) : [];
        if (!ids.length && !/[.!?।]\s*$/.test(before)) ids = scan(before);
        push(parts[i], speak(ids), parts[i] + ' ' + after + ' ' + (/[.!?।]\s*$/.test(before) ? '' : before));
      }
    }
  }

  // scenes
  const scenes = []; let bg = 'village', time = 'day', cur = null, recent = [], before = [], spk = [];
  for (const b of beats) {
    const own = split(b.ctx), narr = !b.speaker;
    const nb = (narr && find(own, PLACE)) || bg, nt = (narr && find(own, TIME)) || time, fx = narr ? find(own, FXW) : null;
    if (!cur || nb !== bg || nt !== time) { cur = { bg: nb, time: nt, fx: 'none', beats: [] }; scenes.push(cur); recent = []; bg = nb; time = nt; }
    if (fx) cur.fx = fx;
    let ids = b.speaker ? [b.speaker] : scan(b.text);
    if (b.speaker) spk = [...spk.filter((x) => x !== b.speaker), b.speaker].slice(-2);
    if (!ids.length && own.some((w) => /^ಇಬ್ಬರ/.test(w))) ids = spk.length === 2 ? [...spk] : [...before];
    else if (!ids.length && own.some((w) => /^(ಅವನ|ಅವಳ|ಅವರ|ಅದು|ಅದಕ್ಕೆ|ಎಲ್ಲರ)/.test(w))) ids = own.some((w) => /^(ಅವರ|ಎಲ್ಲರ)/.test(w)) ? [...before] : before.slice(-1);
    for (const id of ids) { recent = recent.filter((x) => x !== id); recent.push(id); }
    recent = recent.slice(-3); if (recent.length) before = [...recent];
    const mood = find(own.filter((w) => !/^(ಅಯ್ಯೋ|ಅರೆ$)/.test(w)), EMOW) || find(own, EMOW) || (/!/.test(b.text) && b.speaker ? 'wow' : 'calm');
    cur.beats.push({ text: b.text, speaker: b.speaker, focus: ids[0] || null, cast: [...recent], emo: mood, act: narr && ids.length ? find(own, ACTW) || 'stand' : 'stand' });
  }
  // stable left-to-right order inside a scene
  for (const s of scenes) { const o = []; s.beats.forEach((b) => b.cast.forEach((id) => o.includes(id) || o.push(id))); s.beats.forEach((b) => b.cast.sort((x, y) => o.indexOf(x) - o.indexOf(y))); }
  return { title: title || (chars.length ? chars.slice(0, 2).map((c) => c.name).join(' ಮತ್ತು ') : 'ನನ್ನ ಕಥೆ'), chars, scenes };
}

export const SAMPLES = {
  'ಸಿಂಹ ಮತ್ತು ಇಲಿ': `ಸಿಂಹ ಮತ್ತು ಇಲಿ
ಒಂದು ದಟ್ಟವಾದ ಕಾಡಿನಲ್ಲಿ ಒಂದು ಸಿಂಹ ಮಲಗಿ ನಿದ್ದೆ ಮಾಡುತ್ತಿತ್ತು.
ಆಗ ಒಂದು ಪುಟ್ಟ ಇಲಿ ಓಡಿ ಬಂದು ಸಿಂಹದ ಮೇಲೆ ಹತ್ತಿತು.
ಸಿಂಹ: ಯಾರದು? ನನ್ನ ನಿದ್ದೆ ಕೆಡಿಸಿದ್ದಕ್ಕೆ ನನಗೆ ಕೋಪ ಬಂದಿದೆ!
ಇಲಿ: ನನ್ನನ್ನು ಕ್ಷಮಿಸಿ. ಒಂದು ದಿನ ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.
ಸಿಂಹ ಜೋರಾಗಿ ನಕ್ಕು ಇಲಿಯನ್ನು ಬಿಟ್ಟುಬಿಟ್ಟಿತು.
ಒಂದು ರಾತ್ರಿ ಸಿಂಹ ಬೇಟೆಗಾರರ ಬಲೆಯಲ್ಲಿ ಸಿಕ್ಕಿಬಿದ್ದಿತು.
ಸಿಂಹ: ಅಯ್ಯೋ! ಯಾರಾದರೂ ನನ್ನನ್ನು ಕಾಪಾಡಿ!
ಇಲಿ: ಹೆದರಬೇಡಿ, ನಾನು ಈ ಬಲೆಯನ್ನು ಕತ್ತರಿಸುತ್ತೇನೆ.
ಮರುದಿನ ಇಬ್ಬರೂ ಒಳ್ಳೆಯ ಸ್ನೇಹಿತರಾದರು. ಸಿಂಹ ಮತ್ತು ಇಲಿ ಸಂತೋಷದಿಂದ ಕುಣಿದಾಡಿದವು.`,
  'ಪ್ರಾಮಾಣಿಕ ರೈತ': `ಪ್ರಾಮಾಣಿಕ ರೈತ
ಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ರಾಮಣ್ಣ ಎಂಬ ಬಡ ರೈತ ಇದ್ದನು.
ಒಂದು ದಿನ ಅವನು ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುವಾಗ ಚಿನ್ನದ ಚೀಲ ಸಿಕ್ಕಿತು. ರೈತನಿಗೆ ತುಂಬಾ ಆಶ್ಚರ್ಯವಾಯಿತು.
ರಾಮಣ್ಣ: ಇದು ನನ್ನದಲ್ಲ. ಇದನ್ನು ರಾಜನಿಗೆ ಕೊಡುತ್ತೇನೆ.
ರಾಮಣ್ಣ ನಡೆದುಕೊಂಡು ಅರಮನೆಗೆ ಬಂದನು.
ರಾಮಣ್ಣ: ಮಹಾರಾಜರೇ, ಈ ಚಿನ್ನ ನನ್ನ ಹೊಲದಲ್ಲಿ ಸಿಕ್ಕಿತು.
ರಾಜ: ನಿನ್ನ ಪ್ರಾಮಾಣಿಕತೆ ನೋಡಿ ನನಗೆ ಸಂತೋಷವಾಯಿತು!
ರಾಜ: ಈ ಚಿನ್ನವನ್ನು ನಿನಗೇ ಬಹುಮಾನವಾಗಿ ಕೊಡುತ್ತೇನೆ.
ಸಂಜೆ ಹಳ್ಳಿಯಲ್ಲಿ ದೊಡ್ಡ ಹಬ್ಬ ನಡೆಯಿತು. ರಾಮಣ್ಣ ಸಂತೋಷದಿಂದ ಕುಣಿದನು.`,
  'ನರಿ ಮತ್ತು ಕಾಗೆ': `ನರಿ ಮತ್ತು ಕಾಗೆ
ಒಂದು ಕಾಡಿನಲ್ಲಿ ಕಾಳು ಎಂಬ ಕಾಗೆ ಇತ್ತು.
ಒಂದು ಬೆಳಿಗ್ಗೆ ಅದಕ್ಕೆ ಒಂದು ತುಂಡು ಬೆಣ್ಣೆ ಸಿಕ್ಕಿತು. ಕಾಗೆ ಮರದ ಕೊಂಬೆಯ ಮೇಲೆ ಖುಷಿಯಿಂದ ಕುಳಿತಿತು.
ಅಲ್ಲಿಗೆ ಚಾಣ ಎಂಬ ನರಿ ಬಂತು.
ನರಿ: ಕಾಗೆಯಣ್ಣ, ನಿನ್ನ ಧ್ವನಿ ತುಂಬಾ ಸುಂದರ. ಒಂದು ಹಾಡು ಹಾಡು!
ಕಾಗೆ: ಕಾ ಕಾ!
ಬೆಣ್ಣೆ ಕೆಳಗೆ ಬಿತ್ತು. ನರಿ ಅದನ್ನು ತಿಂದು ನಕ್ಕಿತು.
ಸಂಜೆ ಕಾಗೆ ಬೇಸರದಿಂದ ಕುಳಿತಿತ್ತು.
ಕಾಗೆ: ಇನ್ನು ಮುಂದೆ ಹೊಗಳಿಕೆಗೆ ಮರುಳಾಗುವುದಿಲ್ಲ.`,
  'ಮಾಯಾ ಮರ': `ಮಾಯಾ ಮರ
ಒಂದು ಊರಿನಲ್ಲಿ ಗೀತಾ ಎಂಬ ಹುಡುಗಿ ಮತ್ತು ಅವಳ ಅಜ್ಜಿ ಇದ್ದರು.
ಅಜ್ಜಿ "ಕಾಡಿನ ಮಾಯಾ ಮರ ಒಳ್ಳೆಯವರಿಗೆ ಮಾತ್ರ ಕಾಣುತ್ತದೆ" ಎಂದು ಹೇಳಿದಳು.
ಗೀತಾ ಕಾಡಿಗೆ ಹೋದಳು. ಜೋರಾಗಿ ಮಳೆ ಬಂತು.
ಅಲ್ಲಿ ಒಂದು ಮೊಲ ಭಯದಿಂದ ನಡುಗುತ್ತಿತ್ತು.
ಗೀತಾ: ಹೆದರಬೇಡ ಪುಟ್ಟ ಮೊಲ, ನಾನು ನಿನಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.
ಮೊಲ: ಧನ್ಯವಾದ ಗೀತಾ! ನೀನು ತುಂಬಾ ಒಳ್ಳೆಯವಳು.
ರಾತ್ರಿ ಮಾಯಾ ಮರ ಬೆಳಕಿನಿಂದ ಹೊಳೆಯಿತು. ಗೀತಾ ಆಶ್ಚರ್ಯದಿಂದ ನೋಡಿದಳು.
ಗೀತಾ: ಅಜ್ಜಿ ಹೇಳಿದ್ದು ನಿಜ!`
};
