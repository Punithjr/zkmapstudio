// What people do in a sentence of the story and the things it names, in short English words for a picture service.
import { toldOf } from './told';

const DOING: Record<string, string> = {
  stir: 'cooking, stirring a pot on a stove', cut: 'cutting vegetables', roll: 'rolling chapati dough', chop: 'chopping wood with an axe', dig: 'working in the field with a hoe', hammer: 'hammering at work', sweep: 'sweeping the floor with a broom', read: 'reading a book', drum: 'playing a drum', clap: 'clapping hands',
  faint: 'lying on the ground', cry: 'crying', phone: 'talking on a phone', salute: 'saluting', afraid: 'frightened', think: 'thinking', laugh: 'laughing', eat: 'eating food', wave: 'waving a hand', namaste: 'hands joined in namaste', hug: 'hugging', lift: 'lifting a child in the arms',
  bow: 'aiming a bow and arrow', spear: 'holding a spear', sword: 'fighting with a sword', punch: 'wrestling', cheer: 'cheering with raised arms', soar: 'flying in the sky', spell: 'casting a glowing magic spell', blaze: 'throwing a fireball', bolt: 'throwing lightning', tandava: 'dancing',
};
const MORE: [string, RegExp][] = [['working in the field with a hoe', /(ಹೊಲ|ಗದ್ದೆ|ತೋಟ|ಜಮೀನಿ).*ಕೆಲಸ/], ['playing', /ಆಟ ?ವಾ?ಾ?ಡ|ಆಡಿದ|ಆಡುತ್ತ/], ['singing', /ಹಾಡಿದ|ಹಾಡುತ್ತ|ಹಾಡು ಹೇಳಿ/], ['sitting', /ಕುಳಿತ|ಕೂತಿ|ಕೂತು/], ['swimming', /ಈಜಿದ|ಈಜುತ್ತ|ಈಜಾಡ/], ['fishing', /ಮೀನು ಹಿಡಿ/], ['praying', /ಪ್ರಾರ್ಥಿಸ|ಪ್ರಾರ್ಥನೆ|ಪೂಜೆ ಮಾಡ/], ['drinking', /ಕುಡಿದ|ಕುಡಿಯುತ್ತ/]];
/* a word of the story starts with one of these */
const THINGS: [string, string][] = [
  ['kite', 'ಗಾಳಿಪಟ'], ['flowers', 'ಹೂವು|ಹೂವಿ|ಹೂಗಳ|ಹೂಮಾಲೆ'], ['mangoes', 'ಮಾವಿನ ?ಹಣ್ಣು|ಮಾವಿನಹಣ್ಣ'], ['bananas', 'ಬಾಳೆ ?ಹಣ್ಣ'], ['fruit', 'ಹಣ್ಣು|ಹಣ್ಣನ್ನು|ಹಣ್ಣಿನ'], ['coins', 'ನಾಣ್ಯ'], ['ring', 'ಉಂಗುರ'], ['necklace', 'ಹಾರವನ್ನು|ಸರವನ್ನು|ಕಂಠಿಹಾರ'], ['treasure chest', 'ನಿಧಿ|ಖಜಾನೆ'], ['wooden box', 'ಪೆಟ್ಟಿಗೆ'], ['book', 'ಪುಸ್ತಕ'], ['letter', 'ಪತ್ರವನ್ನು|ಪತ್ರ '], ['lamp', 'ದೀಪ|ಲಾಟೀನ'], ['ball', 'ಚೆಂಡು|ಚೆಂಡನ್ನು|ಚೆಂಡಿನ'], ['boat', 'ದೋಣಿ'], ['car', 'ಕಾರು|ಕಾರಿನ'], ['bus', 'ಬಸ್ಸು|ಬಸ್ಸಿ|ಬಸ್'], ['bicycle', 'ಸೈಕಲ್'], ['train', 'ರೈಲು|ರೈಲಿ'], ['bullock cart', 'ಎತ್ತಿನ ?ಗಾಡಿ'], ['chariot', 'ರಥವ|ರಥದ'], ['umbrella', 'ಛತ್ರಿ|ಕೊಡೆ'], ['water pot', 'ಕೊಡ(?!ಲಿ|ೆ|ು|ಬ|ಿ|ಗು)|ಬಿಂದಿಗೆ'], ['well', 'ಬಾವಿ'], ['key', 'ಕೀಲಿ'], ['map', 'ನಕ್ಷೆ'], ['flute', 'ಕೊಳಲ'], ['crown', 'ಕಿರೀಟ'], ['mirror', 'ಕನ್ನಡಿ'], ['egg', 'ಮೊಟ್ಟೆ'], ['nest', 'ಗೂಡು|ಗೂಡಿ'],
];
const thing = (t: string) => {
  const at = (w: string) => new RegExp(`(?:^|[\\s"“(])((?:ಚಿನ್ನದ|ಬಂಗಾರದ|ಬೆಳ್ಳಿಯ|ಮಾಯಾ|ಮಾಯದ|ಮಾಂತ್ರಿಕ|ಹಳೆಯ|ದೊಡ್ಡ|ಕೆಂಪು) )?(?:${w})`).exec(t);
  const bell = /(ಗಂಟೆಯನ್ನು|ಗಂಟೆ (ಸಿಕ್ಕ|ಬಾರಿಸ|ನೋಡ|ಕಂಡ|ಹಿಡಿ|ಕಟ್ಟ|ಬಿದ್ದ)|(ಚಿನ್ನದ|ಬಂಗಾರದ|ಬೆಳ್ಳಿಯ|ದೇವಸ್ಥಾನದ|ಶಾಲೆಯ) ಗಂಟೆ)/.test(t), all: [string, string][] = bell ? [['bell', 'ಗಂಟೆ'], ...THINGS] : THINGS, out: string[] = [];
  for (const [e, k] of all) { const m = at(k); if (!m || (e === 'fruit' && out.some((x) => /mango|banana/.test(x)))) continue; const how = /ಚಿನ್ನ|ಬಂಗಾರ/.test(m[1] || '') ? 'golden ' : /ಬೆಳ್ಳಿ/.test(m[1] || '') ? 'silver ' : /ಮಾಯ|ಮಾಂತ್ರಿಕ/.test(m[1] || '') ? 'glowing magic ' : /ಹಳೆಯ/.test(m[1] || '') ? 'old ' : /ದೊಡ್ಡ/.test(m[1] || '') ? 'big ' : /ಕೆಂಪು/.test(m[1] || '') ? 'red ' : ''; out.push(`${/s$/.test(e) && e !== 'bus' || e === 'fruit' ? '' : /^[aeiou]/.test(how + e) ? 'an ' : 'a '}${how}${e}`); }
  return out.slice(0, 2);
};
const BIG = /boat|car|bus|bicycle|train|cart|chariot|well|nest|chest/, TOOL = /stirring|cutting|rolling|chopping|hoe|hammering|sweeping/;
/** `words` (people, mood, act. place, light) with what the Kannada text says they do and hold */
export function shown(text: string, words: string): string {
  const cut = words.indexOf('. '), who = cut < 0 ? words : words.slice(0, cut), rest = cut < 0 ? '' : words.slice(cut), none = who.startsWith('scenery'), things = thing(text);
  const crowd = who.includes(', together'), big = things.length > 0 && BIG.test(things[0]), found = /ಸಿಕ್ಕ|ಸಿಗ|ಕಂಡ|ನೋಡಿ|ಕೊಟ್ಟ|ಹಿಡಿ|ತಂದ|ತೆಗೆದು|ಎತ್ತಿ/.test(text);
  let told = none ? '' : DOING[toldOf(text).move || ''] || MORE.find(([, r]) => r.test(text))?.[0]  || '';
  if (things.length && !big && found && TOOL.test(told)) told = ''; /* the thing that was found matters more than the tool in the hand */
  const add = [told && !who.includes(told) ? told : '', things.length && !(told === 'reading a book' && /book|letter/.test(things[0])) ? `${none || crowd ? 'with' : big ? 'beside' : 'holding'} ${things.join(' and ')}` : ''].filter(Boolean).join(', ');
  return add ? `${who}, ${add}${rest}` : words;
}
