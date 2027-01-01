// The film with twenty people: who they are, and ten scenes of about a minute each, in Kannada and in English.
// Everybody has an own face, body, clothes and voice. Nobody is taken from a real film or a real person.
import { uid } from './people';
import * as F from './film';
import type { Act, Actor, Film, Scene, Shot } from './film';
import { GENRES } from './genres';
import type { Spec } from './human';
import { all, blank, INDIAN } from './people';

export type Lang = 'kn' | 'en';
/** how long the ready film is, and up to which lines are spoken */
export const LENGTHS: Record<string, [string, number]> = { '3': ['ಚಿಕ್ಕದು, ಸುಮಾರು 4 ನಿಮಿಷ', 1], '5': ['ಮಧ್ಯಮ, ಸುಮಾರು 7 ನಿಮಿಷ', 2], '10': ['ಪೂರ್ತಿ, ಸುಮಾರು 10 ನಿಮಿಷ', 3] };

interface Role { role: [string, string]; name: [string, string]; /** voice and its height; no two are the same */ voice: [string, number]; hat?: string; size?: number; look: Partial<Spec> }
const G = '#d9ab3c', c = (color: string, edge?: string, print = 'plain') => ({ color, edge, print });
const JEWELS = ['bindi', 'necklace', 'earrings', 'bangles'];
const soldier = (cloth: string, turban: string, o: Partial<Spec>): Partial<Spec> => ({ outfit: 'kurta', extras: ['turban'], cloth: { kurta: c(cloth, '#b98c3a'), pyjama: c('#3a2a22'), turban: c(turban, '#caa24a') }, ...o });
/** the cast: number 1 is the first */
export const CAST: Role[] = [
  { role: ['ನಾಯಕ', 'Hero'], name: ['ವಿಕ್ರಮ', 'Vikrama'], voice: ['kn+m3', 40], look: { age: 27, height: 0.45, muscle: 0.75, weight: -0.1, skin: 0.5, hair: 'swept', beard: 'stubble', outfit: 'divya', cloth: { kurta: c('#274a78', G), panche: c('#e9dcc0', G), towel: c('#a8331f', G) }, face: { jaw: 0.5, chinWide: 0.3, cheekBone: 0.3, eyeSize: 0.1, noseOut: 0.3, faceLong: 0.15, mouthWide: 0.1 } } },
  { role: ['ನಾಯಕಿ', 'Heroine'], name: ['ಚಂದ್ರಿಕಾ', 'Chandrika'], voice: ['kn+f2', 58], look: { sex: 1, age: 24, height: 0.15, muscle: 0.2, skin: 0.44, hair: 'braid01', outfit: 'langa', extras: [...JEWELS, 'flowers'], cloth: { langa: c('#8c1f4a', G, 'butta'), blouse: c('#d98a1f', G), pallu: c('#8c1f4a', G) }, face: { eyeSize: 0.55, oval: 0.4, lipFull: 0.35, noseWidth: -0.25, chinWide: -0.3, cheek: 0.2 } } },
  { role: ['ರಾಜ', 'King'], name: ['ವೀರಭದ್ರ', 'Veerabhadra'], voice: ['kn+m1', 24], hat: 'crown', look: { age: 57, height: 0.2, weight: 0.4, muscle: 0.3, skin: 0.46, hair: 'short01', hairColor: '#6d6660', beard: 'beard1', lines: 0.6, outfit: 'divya', extras: ['tilaka'], cloth: { kurta: c('#7d1430', G, 'butta'), panche: c('#e8c478', G), towel: c('#c8892a', G) }, face: { faceWide: 0.4, faceFat: 0.3, noseHump: 0.5, noseLong: 0.3, forehead: 0.3, ears: 0.3 } } },
  { role: ['ರಾಣಿ', 'Queen'], name: ['ಸುಮಂಗಲೆ', 'Sumangale'], voice: ['kn+f3', 46], hat: 'crown', look: { sex: 1, age: 48, weight: 0.25, skin: 0.4, hair: 'bun', hairColor: '#2c2523', lines: 0.25, outfit: 'saree', extras: [...JEWELS, 'flowers'], cloth: { saree: c('#14614f', G, 'butta'), blouse: c('#a8741c', G) }, face: { faceWide: 0.25, cheek: 0.4, eyeSize: 0.3, lipFull: 0.15, noseLong: -0.2, eyeTilt: 0.2, chinLong: -0.2 } } },
  { role: ['ಯುವರಾಜ', 'Prince'], name: ['ಆದಿತ್ಯ', 'Aditya'], voice: ['kn+m3', 56], hat: 'crown', look: { age: 19, height: 0, weight: -0.3, muscle: 0, skin: 0.42, hair: 'short02', beard: 'none', outfit: 'kurta', extras: ['tilaka'], cloth: { kurta: c('#3a2a86', G, 'butta'), pyjama: c('#efe6d0') }, face: { faceWide: -0.35, faceLong: 0.2, eyeSize: 0.35, jaw: -0.35, noseWidth: -0.3, chinOut: -0.2, lipFull: 0.2 } } },
  { role: ['ಸೇನಾಧಿಪತಿ', 'Commander'], name: ['ಭೈರವ', 'Bhairava'], voice: ['kn+m7', 20], look: { age: 46, height: 0.55, weight: 0.2, muscle: 0.5, skin: 0.64, hair: 'short02', beard: 'tache2', grey: 0.4, lines: 0.5, outfit: 'kurta', extras: ['turban', 'tilaka'], cloth: { kurta: c('#6a1b16', G), pyjama: c('#2b2422'), turban: c('#d9a02c', '#8c1f1f') }, face: { jaw: 0.75, faceWide: 0.45, noseWidth: 0.45, eyeSize: -0.3, cheekBone: 0.35, chinWide: 0.5 } } },
  { role: ['ಮುಖ್ಯ ಖಳನಾಯಕ', 'Villain'], name: ['ಕಾಳಿಂಗ', 'Kalinga'], voice: ['kn+m7', 8], look: { age: 41, height: 0.7, weight: 0.15, muscle: 0.55, skin: 0.72, hair: 'afro01', beard: 'beard2', lines: 0.45, outfit: 'kurta', extras: ['cape'], cloth: { kurta: c('#1d1a1c', '#7a1b1b'), pyjama: c('#151314'), cape: c('#3c0f12', '#8c6a2c') }, face: { eyeSize: -0.4, eyeTilt: -0.35, noseHump: 0.7, noseLong: 0.35, cheekBone: 0.7, faceFat: -0.4, lipFull: -0.3, chinLong: 0.4 } } },
  { role: ['ಖಳನಾಯಕನ ಸಹಚರ', 'Villain’s aide'], name: ['ನಂಜ', 'Nanja'], voice: ['kn+m1', 50], look: { age: 31, height: -0.25, weight: -0.35, skin: 0.58, hair: 'short04', beard: 'stubble', outfit: 'raitha', cloth: { shirt: c('#3d3a30'), panche: c('#57503f', '#2b2b2b'), towel: c('#5b1f1f', '#2b2b2b') }, face: { faceWide: -0.45, faceLong: 0.45, eyeApart: -0.3, noseLong: 0.4, chinWide: -0.4, mouthWide: 0.35, ears: 0.6 } } },
  { role: ['ಗುರು', 'Teacher'], name: ['ವಿದ್ಯಾನಂದ', 'Vidyananda'], voice: ['kn+m1', 14], look: { age: 74, height: 0, weight: -0.25, skin: 0.48, hair: 'short01', hairColor: '#dedad2', beard: 'beard2', outfit: 'panche', extras: ['vibhuti'], lines: 0.9, cloth: { shirt: c('#d9762a'), panche: c('#dd7d2c', '#b5531a') }, face: { faceLong: 0.4, forehead: 0.6, faceFat: -0.3, eyeSize: 0.2, noseHump: 0.25, noseTip: -0.3, ears: 0.5 } } },
  { role: ['ಮಂತ್ರಿ', 'Minister'], name: ['ಮಾಧವ', 'Madhava'], voice: ['kn+m3', 28], look: { age: 62, height: -0.1, weight: 0.6, skin: 0.38, hair: 'none', beard: 'tache1', hairColor: '#8d877e', lines: 0.5, outfit: 'kurta', extras: ['turban', 'tilaka'], cloth: { kurta: c('#e6dcc2', '#2f5b46'), pyjama: c('#d9cdaf'), turban: c('#2f6b52', G) }, face: { faceFat: 0.7, faceWide: 0.3, cheek: 0.5, chinLong: -0.3, noseTip: 0.4, eyeSize: -0.1, mouthWide: 0.2 } } },
  { role: ['ಸೈನಿಕ 1', 'Soldier 1'], name: ['ರಂಗ', 'Ranga'], voice: ['kn+m3', 48], look: soldier('#8a2b1c', '#c2561d', { age: 25, height: 0.2, muscle: 0.45, skin: 0.55, hair: 'short02', beard: 'tache1', face: { cheek: 0.4, eyeSize: 0.3, noseTip: 0.35, mouthWide: 0.35, jaw: 0.1, oval: 0.3 } }) },
  { role: ['ಸೈನಿಕ 2', 'Soldier 2'], name: ['ಭೀಮಣ್ಣ', 'Bheemanna'], voice: ['kn+m7', 32], size: 1.06, look: soldier('#8a2b1c', '#8a2b1c', { age: 38, height: 0.75, weight: 0.45, muscle: 0.5, skin: 0.68, hair: 'short04', beard: 'beard1', face: { faceWide: 0.65, jaw: 0.5, noseWidth: 0.6, lipFull: 0.5, faceFat: 0.35, eyeApart: 0.3 } }) },
  { role: ['ಸೈನಿಕ 3', 'Soldier 3'], name: ['ಕೆಂಚ', 'Kencha'], voice: ['kn+m1', 62], look: soldier('#8a2b1c', '#e0b23a', { age: 21, height: -0.3, weight: -0.3, muscle: 0.15, skin: 0.36, hair: 'short02', beard: 'none', face: { faceLong: -0.35, eyeSize: 0.5, noseLong: -0.4, cheek: 0.15, chinOut: 0.3, eyeTilt: 0.3, lipFull: -0.1 } }) },
  { role: ['ಸೈನಿಕ 4', 'Soldier 4'], name: ['ಮಲ್ಲ', 'Malla'], voice: ['kn+m7', 42], look: soldier('#8a2b1c', '#2c4f86', { age: 33, height: 0.35, muscle: 0.6, weight: 0, skin: 0.6, hair: 'short01', beard: 'tache2', face: { faceLong: 0.45, cheekBone: 0.5, noseOut: 0.45, noseHump: 0.3, eyeSize: -0.15, chinLong: 0.4, mouthWide: -0.25 } }) },
  { role: ['ಸೈನಿಕ 5', 'Soldier 5'], name: ['ಸಿದ್ದ', 'Sidda'], voice: ['kn+m3', 18], look: soldier('#8a2b1c', '#eee6d2', { age: 50, height: 0.05, weight: 0.2, muscle: 0.4, skin: 0.52, hair: 'short04', hairColor: '#77716a', beard: 'tache2', lines: 0.7, grey: 0.6, face: { forehead: 0.45, faceFat: 0.1, eyeOpen: -0.35, noseWidth: 0.25, chinWide: 0.35, ears: 0.4, oval: -0.3 } }) },
  { role: ['ವೈದ್ಯೆ', 'Physician'], name: ['ಅಂಬಿಕಾ', 'Ambika'], voice: ['kn+f2', 42], look: { sex: 1, age: 43, height: 0.1, weight: 0.05, skin: 0.56, hair: 'bun', hairColor: '#3b3330', grey: 0.3, lines: 0.3, outfit: 'saree', extras: ['bindi', 'earrings', 'bangles'], cloth: { saree: c('#e4dcc6', '#2f6b3f'), blouse: c('#2f6b3f', '#e4dcc6') }, face: { faceLong: 0.35, cheekBone: 0.45, noseLong: 0.25, eyeSize: 0.05, lipFull: -0.15, jaw: 0.25, eyeTilt: -0.15 } } },
  { role: ['ವ್ಯಾಪಾರಿ', 'Merchant'], name: ['ಧನಪಾಲ', 'Dhanapala'], voice: ['kn+m1', 38], look: { age: 52, height: -0.2, weight: 0.8, skin: 0.4, hair: 'none', beard: 'tache2', outfit: 'kurta', extras: ['turban'], cloth: { kurta: c('#c9861f', '#7a1b1b', 'stripes'), pyjama: c('#efe6d0'), turban: c('#b01e4f', G) }, face: { faceFat: 0.9, faceWide: 0.55, cheek: 0.7, noseTip: 0.5, eyeSize: -0.25, chinLong: -0.4, lipFull: 0.3 } } },
  { role: ['ಗ್ರಾಮಸ್ಥ 1', 'Villager 1'], name: ['ತಿಮ್ಮಣ್ಣ', 'Thimmanna'], voice: ['kn+m7', 54], look: { age: 64, height: -0.15, weight: -0.4, muscle: 0.1, skin: 0.74, hair: 'short04', hairColor: '#b9b4ab', beard: 'stubble', lines: 1, outfit: 'raitha', extras: ['turban'], cloth: { shirt: c('#d9cfb8'), panche: c('#e8e0cb', '#7a5a2c'), towel: c('#b5632c', '#e8e0cb'), turban: c('#d8d0ba', '#b5632c') }, face: { faceFat: -0.7, cheekBone: 0.6, noseWidth: 0.5, chinOut: 0.35, eyeOpen: -0.2, mouthWide: 0.15, forehead: -0.2 } } },
  { role: ['ಗ್ರಾಮಸ್ಥ 2', 'Villager 2'], name: ['ಲಕ್ಷ್ಮಮ್ಮ', 'Lakshmamma'], voice: ['kn+f3', 64], hat: 'pot', look: { sex: 1, age: 36, height: -0.25, weight: 0.15, skin: 0.7, hair: 'braid01', outfit: 'saree', extras: ['bindi', 'bangles', 'earrings'], cloth: { saree: c('#c2561d', '#7a1b4a', 'flowers'), blouse: c('#6a2147', '#e0b23a') }, face: { faceWide: 0.45, noseWidth: 0.4, lipFull: 0.55, eyeApart: 0.25, cheek: -0.1, faceLong: -0.25, chinWide: 0.3 } } },
  { role: ['ದೂತ', 'Messenger'], name: ['ಚೆನ್ನ', 'Chenna'], voice: ['kn+m3', 68], look: { age: 23, height: 0.1, weight: -0.45, muscle: 0.1, skin: 0.62, hair: 'short01', beard: 'tache1', outfit: 'raitha', cloth: { shirt: c('#3f6f8a'), panche: c('#d9cba6', '#3f6f8a'), towel: c('#e0b23a', '#3f6f8a') }, face: { faceWide: -0.25, oval: 0.55, eyeTilt: 0.4, noseLong: 0.1, noseWidth: -0.15, lipFull: 0.4, chinLong: 0.25, ears: -0.3 } } }
];
export const idOf = (n: number) => `P${String(n).padStart(2, '0')}`;

/** one of the twenty. A 3D person that the user keeps under the number of the part plays it instead */
export function player(n: number, lang: Lang): Actor {
  const r = CAST[n - 1], k = lang === 'en' ? 1 : 0, l = r.look, f = (l.sex || 0) > 0.5, face = { ...l.face }; for (const [q, x] of Object.entries(INDIAN)) face[q] = Math.max(-1, Math.min(1, Math.round(((face[q] || 0) + x * 0.6) * 100) / 100));
  return F.fixActor({ id: idOf(n), name: r.name[k], kind: 'man', ref: '', spec: blank({ id: `epic${n}`, name: r.name[k], brows: f ? 3 : n % 3 === 0 ? 4 : n % 2 ? 1 : 2, lips: f ? 0.3 : 0.06, extras: [], feet: 'sandals', ...l, face }), hat: r.hat || 'none', size: r.size || 1, voice: r.voice[0], pitch: r.voice[1] });
}

/* ---------- ten scenes ---------- */
type Do = string | Partial<Act>;
/** from which length on it is spoken, who, feeling, Kannada, English, who does what, camera */
type Row = [1 | 2 | 3, number, string, string, string, Record<number, Do>?, string?];
interface Part { t: [string, string]; place: string; time: string; weather?: string; music?: string; /** number, x, z */ on: [number, number, number][]; /** what somebody does or holds all through the scene */ all?: Record<number, Do>; props?: [string, number, number, number?, number?][]; rows: Row[] }
const N = 0, W = (x: number, z: number, move = 'walk'): Partial<Act> => ({ move, x, z });
export const SCENES: Part[] = [
  { t: ['ರಾಜ್ಯದ ಪರಿಚಯ', 'The kingdom'], place: 'palace', time: 'morning', on: [[3, 0, -5.3], [4, -1.75, -4.1], [5, 1.75, -4.1], [10, 2.5, -2.2]], all: { 3: 'sit' }, rows: [
    [1, N, 'calm', 'ಬೆಟ್ಟಗಳ ನಡುವೆ ಸುವರ್ಣಗಿರಿ ಎಂಬ ಸುಂದರ ರಾಜ್ಯ. ಅಲ್ಲಿ ರಾಜ ವೀರಭದ್ರ ಜನರನ್ನು ಮಕ್ಕಳಂತೆ ನೋಡಿಕೊಳ್ಳುತ್ತಿದ್ದ.', 'Between the hills lay a fair kingdom called Suvarnagiri. King Veerabhadra cared for its people like his own children.', {}, 'wide'],
    [1, 10, 'calm', 'ಮಹಾರಾಜರಿಗೆ ಜಯವಾಗಲಿ. ಈ ವರ್ಷ ಮಳೆ ಕಡಿಮೆ, ಕೆರೆಗಳು ಬರಿದಾಗುತ್ತಿವೆ.', 'Victory to the king. The rains were poor this year, and our lakes are running dry.', { 10: 'namaste' }],
    [1, 3, 'calm', 'ನಮ್ಮ ಉಗ್ರಾಣದ ಬಾಗಿಲು ತೆರೆಯಿರಿ. ಯಾರೂ ಹಸಿದು ಮಲಗಬಾರದು.', 'Open the doors of our granary. Nobody must go to bed hungry.'],
    [2, 4, 'calm', 'ಜನರ ನಗುವೇ ನಮ್ಮ ಕಿರೀಟ. ಅದನ್ನು ಮರೆಯುವುದು ಬೇಡ.', 'The smile of our people is our crown. Let us never forget that.'],
    [3, 5, 'happy', 'ಅಪ್ಪಾಜಿ, ನಾನೇ ಹಳ್ಳಿಗಳಿಗೆ ಹೋಗಿ ಧಾನ್ಯ ಹಂಚುತ್ತೇನೆ.', 'Father, I will ride to the villages and share out the grain myself.', { 5: W(1.3, -2.9) }],
    [3, 3, 'happy', 'ಶಹಬ್ಬಾಸ್ ಆದಿತ್ಯ. ರಾಜನಾಗುವವನು ಮೊದಲು ಸೇವಕನಾಗಬೇಕು.', 'Well said, Aditya. He who will be king must first learn to serve.'],
    [2, 10, 'scared', 'ಇನ್ನೊಂದು ಮಾತು ಪ್ರಭು. ಗಡಿಯಲ್ಲಿ ಕಾಳಿಂಗ ಸೈನ್ಯ ಸೇರಿಸುತ್ತಿದ್ದಾನೆ.', 'One more thing, my lord. Kalinga is gathering an army at our border.', { 10: W(1.5, -2.6) }, 'close'],
    [3, 4, 'scared', 'ಕಾಳಿಂಗನೇ? ಇಪ್ಪತ್ತೈದು ವರ್ಷಗಳ ಹಿಂದಿನ ಆ ರಾತ್ರಿ ಇನ್ನೂ ನನ್ನ ಕಣ್ಣ ಮುಂದಿದೆ.', 'Kalinga? That night, twenty five years ago, is still before my eyes.', {}, 'close'],
    [3, 5, 'wow', 'ಯಾವ ರಾತ್ರಿ ಅಮ್ಮ? ನೀವು ಎಂದೂ ಹೇಳಿಲ್ಲ.', 'Which night, mother? You have never told me.'],
    [3, 3, 'sad', 'ಸಮಯ ಬಂದಾಗ ಹೇಳುತ್ತೇವೆ ಮಗು.', 'We will tell you when the time comes, my son.', {}, 'close'],
    [1, 3, 'angry', 'ಮಂತ್ರಿಗಳೇ, ಗುರು ವಿದ್ಯಾನಂದರ ಶಿಷ್ಯ ವಿಕ್ರಮನನ್ನು ಕರೆಸಿ.', 'Minister, send for Vikrama, the pupil of Guru Vidyananda.', { 3: 'stand' }],
    [2, 10, 'calm', 'ಅಪ್ಪಣೆ ಪ್ರಭು. ಈಗಲೇ ರಂಗನನ್ನು ಕಳುಹಿಸುತ್ತೇನೆ.', 'As you command, my lord. I shall send Ranga at once.', { 10: 'namaste' }] ] },
  { t: ['ನಾಯಕನ ಪರಿಚಯ', 'The hero'], place: 'ashrama', time: 'morning', on: [[1, -0.7, 0], [9, 1.1, -0.4], [11, 9, 1.2]], rows: [
    [1, N, 'calm', 'ಕಾಡಿನ ಅಂಚಿನ ಆಶ್ರಮದಲ್ಲಿ ವಿಕ್ರಮ ಪ್ರತಿದಿನ ಸೂರ್ಯನಿಗಿಂತ ಮೊದಲು ಎದ್ದು ಅಭ್ಯಾಸ ಮಾಡುತ್ತಿದ್ದ.', 'In a hermitage at the edge of the forest, Vikrama rose before the sun each day to train.', { 1: { move: 'sword', hold: 'sword' } }, 'wide'],
    [1, 9, 'calm', 'ವಿಕ್ರಮ, ಕತ್ತಿ ಕೈಯಲ್ಲಿದ್ದರೆ ಸಾಲದು. ಕರುಣೆ ಹೃದಯದಲ್ಲಿರಬೇಕು.', 'Vikrama, a sword in the hand is not enough. There must be mercy in the heart.'],
    [1, 1, 'calm', 'ನಿಮ್ಮ ಮಾತೇ ನನ್ನ ದಾರಿ, ಗುರುಗಳೇ.', 'Your word is my path, master.', { 1: 'namaste' }],
    [2, 1, 'sad', 'ಆದರೂ ಒಂದು ಪ್ರಶ್ನೆ. ನನ್ನ ತಂದೆ ತಾಯಿ ಯಾರು? ಇಂದಾದರೂ ಹೇಳುವಿರಾ?', 'Yet one question remains. Who are my father and mother? Will you tell me today?', {}, 'close'],
    [2, 9, 'calm', 'ನದಿ ತನ್ನ ಕಡಲನ್ನು ತಾನೇ ಸೇರುತ್ತದೆ. ಆ ದಿನ ದೂರವಿಲ್ಲ.', 'A river finds its own sea. That day is not far.'],
    [3, 9, 'calm', 'ನಿನ್ನ ಕೈಯಲ್ಲಿರುವ ಆ ಹಳೆಯ ಕಡಗವನ್ನು ಜೋಪಾನವಾಗಿ ಇಟ್ಟುಕೋ.', 'Keep that old bangle on your wrist safe.', { 9: 'point' }, 'close'],
    [3, 1, 'wow', 'ಇದು ನಾನು ಮಗುವಾಗಿದ್ದಾಗಿನಿಂದ ನನ್ನ ಜೊತೆಗಿದೆ.', 'It has been with me since I was a baby.'],
    [1, N, 'calm', 'ಅಷ್ಟರಲ್ಲಿ ಅರಮನೆಯ ಸೈನಿಕ ರಂಗ ಓಡಿ ಬಂದ.', 'Just then Ranga, a soldier of the palace, came running.', { 11: W(2.5, 0.9, 'run') }, 'wide'],
    [1, 11, 'scared', 'ವಿಕ್ರಮರೇ, ಮಹಾರಾಜರು ನಿಮ್ಮನ್ನು ಕರೆದಿದ್ದಾರೆ. ಗಡಿಯಲ್ಲಿ ಅಪಾಯ!', 'Vikrama, the king calls for you. There is danger at the border!'],
    [3, 1, 'angry', 'ಯಾರಿಂದ ಅಪಾಯ?', 'Danger from whom?'],
    [3, 11, 'scared', 'ಕಾಳಿಂಗನಿಂದ. ನಮ್ಮ ಇಬ್ಬರು ಸೈನಿಕರು ಭೀಮಣ್ಣ ಮತ್ತು ಕೆಂಚ ಕಾಣೆಯಾಗಿದ್ದಾರೆ.', 'From Kalinga. Two of our men, Bheemanna and Kencha, are missing.'],
    [2, 9, 'calm', 'ಹೋಗು ಮಗು. ನಿನ್ನ ಪರೀಕ್ಷೆಯ ದಿನ ಬಂದಿದೆ.', 'Go, my child. The day of your trial has come.', { 9: 'raise' }],
    [2, 1, 'angry', 'ಸುವರ್ಣಗಿರಿಗಾಗಿ ನನ್ನ ಪ್ರಾಣವೂ ಸಿದ್ಧ. ನಡೆ ರಂಗ!', 'For Suvarnagiri I would give my life. Come, Ranga!', { 1: W(5, 1.4), 11: W(6.2, 1.4) }, 'follow'] ] },
  { t: ['ನಾಯಕಿ ಮತ್ತು ರಾಜಮನೆತನ', 'The heroine'], place: 'market', time: 'day', on: [[2, -0.5, 0], [17, 1.1, -0.5], [18, -2, 0.1], [1, 8, 1.4]], all: { 18: { hold: 'basket' } }, rows: [
    [1, N, 'calm', 'ದಾರಿಯಲ್ಲಿ ಒಂದು ಸಂತೆ. ಅಲ್ಲಿ ಚಂದ್ರಿಕಾ ಹಳ್ಳಿಯವರ ಪರವಾಗಿ ಮಾತನಾಡುತ್ತಿದ್ದಳು.', 'On the way there was a market. There Chandrika was speaking up for the villagers.', {}, 'wide'],
    [1, 2, 'angry', 'ಧನಪಾಲರೇ, ಬರಗಾಲದಲ್ಲಿ ಅಕ್ಕಿಯ ಬೆಲೆ ಮೂರು ಪಟ್ಟು ಮಾಡುವುದು ನ್ಯಾಯವೇ?', 'Dhanapala, is it fair to triple the price of rice in a drought?', { 2: 'point' }],
    [1, 17, 'scared', 'ನಾನೇನು ಮಾಡಲಿ ತಾಯಿ? ಕಾಳಿಂಗನ ಜನ ನನ್ನ ಗಾಡಿಗಳನ್ನು ದೋಚಿದರು.', 'What can I do, my lady? Kalinga’s men robbed my carts.', { 17: 'cup' }],
    [2, 18, 'sad', 'ನಮ್ಮ ಬೀಜದ ಭತ್ತವನ್ನೂ ಒಯ್ದರು. ಮಕ್ಕಳಿಗೆ ಗಂಜಿಯೂ ಇಲ್ಲ.', 'They took even our seed rice. There is no gruel left for the children.', {}, 'close'],
    [2, 2, 'calm', 'ಚಿಂತೆ ಬೇಡ ತಿಮ್ಮಣ್ಣ. ಅರಮನೆಯ ಉಗ್ರಾಣ ಇಂದೇ ತೆರೆಯುತ್ತದೆ.', 'Do not worry, Thimmanna. The palace granary opens today.'],
    [1, 1, 'calm', 'ಅರಮನೆಯ ಸುದ್ದಿ ನಿಮಗೆ ಹೇಗೆ ಗೊತ್ತು?', 'How do you know the news of the palace?', { 1: W(2.6, 0.9) }],
    [1, 2, 'happy', 'ನಾನು ಅರಮನೆಯಲ್ಲೇ ಬೆಳೆದವಳು. ನನ್ನ ತಂದೆ ಹಿಂದಿನ ಸೇನಾಧಿಪತಿ.', 'I grew up in the palace. My father was the commander before this one.', {}, 'close'],
    [3, 17, 'happy', 'ಮಹಾರಾಣಿಯವರು ಇವರನ್ನು ಮಗಳಂತೆ ಸಾಕಿದ್ದಾರೆ.', 'The queen has raised her like a daughter.'],
    [3, 1, 'happy', 'ಕ್ಷಮಿಸಿ. ನಾನು ವಿಕ್ರಮ. ಮಹಾರಾಜರ ಕರೆಗೆ ಹೊರಟಿದ್ದೇನೆ.', 'Forgive me. I am Vikrama. I am on my way to answer the king.', { 1: 'namaste' }],
    [3, 18, 'happy', 'ನಿಮ್ಮಿಬ್ಬರನ್ನು ನೋಡಿದರೆ ನಮಗೆ ಧೈರ್ಯ ಬರುತ್ತದೆ.', 'Seeing the two of you gives us courage.'],
    [2, 2, 'angry', 'ಹಾಗಿದ್ದರೆ ಜೊತೆಗೇ ಹೋಗೋಣ. ಕಾಳಿಂಗನ ಗುಪ್ತ ದಾರಿ ನನಗೆ ಗೊತ್ತು.', 'Then let us go together. I know Kalinga’s hidden path.'],
    [3, N, 'calm', 'ಇಬ್ಬರೂ ಅರಮನೆಯತ್ತ ಹೊರಟರು. ಹಳ್ಳಿಯವರು ಅವರನ್ನು ಹರಸಿದರು.', 'The two set out for the palace, and the villagers blessed them.', { 2: W(4.5, 1.6), 1: W(5.8, 1.6), 17: 'wave' }, 'wide'] ] },
  { t: ['ಖಳನಾಯಕನ ಪ್ರವೇಶ', 'The villain'], place: 'haunted', time: 'night', props: [['fire', -0.9, 1.9], ['lamp', 1.1, 1.3], ['lamp', -3.6, 1.6], ['lamp', 3, 1.2]], on: [[7, 0, -0.4], [8, 1.9, 0.1], [12, -1.8, 0.3], [13, -2.9, 0.8]], rows: [
    [1, N, 'scared', 'ಅದೇ ರಾತ್ರಿ, ಪಾಳು ಬಿದ್ದ ಹಳೆಯ ಮನೆಯಲ್ಲಿ ಕಾಳಿಂಗ ಇಬ್ಬರು ಸೈನಿಕರನ್ನು ಸೆರೆಯಲ್ಲಿಟ್ಟಿದ್ದ.', 'That same night, in an old ruined house, Kalinga held two soldiers captive.', {}, 'wide'],
    [1, 7, 'angry', 'ಹೇಳಿ! ಅರಮನೆಯ ಕೋಟೆಗೆ ಗುಪ್ತ ಬಾಗಿಲು ಎಲ್ಲಿದೆ?', 'Speak! Where is the secret gate of the fort?', { 7: 'point' }],
    [1, 12, 'angry', 'ನಮ್ಮ ಪ್ರಾಣ ಹೋದರೂ ನಾವು ರಾಜ್ಯಕ್ಕೆ ದ್ರೋಹ ಮಾಡುವುದಿಲ್ಲ.', 'We would sooner die than betray our kingdom.'],
    [2, 13, 'scared', 'ಭೀಮಣ್ಣ ಹೇಳಿದ್ದು ಸರಿ. ಒಂದು ಮಾತೂ ಹೇಳುವುದಿಲ್ಲ.', 'Bheemanna is right. Not one word from us.'],
    [1, 7, 'happy', 'ಧೈರ್ಯ ಚೆನ್ನಾಗಿದೆ. ಆದರೆ ನಾಳೆ ಸುವರ್ಣಗಿರಿ ನನ್ನದಾಗುತ್ತದೆ.', 'Brave words. But tomorrow Suvarnagiri will be mine.', { 7: 'laugh' }, 'low'],
    [3, 8, 'scared', 'ಒಡೆಯ, ಇವರನ್ನು ಬಿಟ್ಟುಬಿಡೋಣ. ಇವರ ಮನೆಯಲ್ಲೂ ಮಕ್ಕಳಿದ್ದಾರೆ.', 'Master, let us release them. They too have children at home.'],
    [3, 7, 'angry', 'ನಂಜ! ಕರುಣೆ ದುರ್ಬಲರ ಆಯುಧ.', 'Nanja! Mercy is the weapon of the weak.', {}, 'close'],
    [2, 7, 'angry', 'ಇಪ್ಪತ್ತೈದು ವರ್ಷಗಳ ಹಿಂದೆ ಅವರ ಮೊದಲ ಮಗನನ್ನು ಕಳೆದುಕೊಂಡರು. ಈಗ ರಾಜ್ಯವನ್ನೂ ಕಳೆದುಕೊಳ್ಳುತ್ತಾರೆ.', 'Twenty five years ago they lost their first son. Now they will lose the kingdom too.', {}, 'push'],
    [2, 7, 'calm', 'ರಾಜನಿಗೆ ನಾನು ಕಳಿಸಿದ ಹಣ್ಣಿನ ಬುಟ್ಟಿ ಇಷ್ಟೊತ್ತಿಗೆ ತಲುಪಿರಬೇಕು.', 'The basket of fruit I sent the king must have reached him by now.', { 7: 'think' }],
    [3, 7, 'calm', 'ಬೆಳಗಾಗುವವರೆಗೆ ಇವರನ್ನು ಕಾಯುತ್ತಿರು. ನಾನು ಸೈನ್ಯವನ್ನು ನೋಡಿ ಬರುತ್ತೇನೆ.', 'Guard them until dawn. I am going to see to my army.', { 7: W(3.4, 1.6) }],
    [3, 8, 'sad', 'ಶ್… ಸದ್ದು ಮಾಡಬೇಡಿ. ಹಿಂದಿನ ಬಾಗಿಲು ತೆರೆದಿದೆ. ಓಡಿ ಹೋಗಿ.', 'Hush, make no sound. The back door is open. Run.', { 8: W(-0.6, 0.8) }, 'close'],
    [3, 13, 'wow', 'ನೀನು ನಮ್ಮನ್ನು ಬಿಡುತ್ತಿದ್ದೀಯಾ? ಈ ಉಪಕಾರ ಮರೆಯುವುದಿಲ್ಲ.', 'You are letting us go? We shall never forget this.', { 13: 'namaste' }] ] },
  { t: ['ಮಂತ್ರಾಲೋಚನೆ', 'The council'], place: 'palace', time: 'evening', on: [[3, 0, -5.3], [4, -1.75, -4.3], [5, 1.75, -4.3], [10, 2.7, -3.2], [9, -2.7, -3.2], [6, 2, -1.8], [1, -0.9, -2], [2, -2.2, -1.9]], all: { 3: 'sit' }, rows: [
    [1, N, 'calm', 'ಸಂಜೆ ಅರಮನೆಯಲ್ಲಿ ಎಲ್ಲರೂ ಸೇರಿ ಆಲೋಚನೆ ನಡೆಸಿದರು.', 'That evening they all gathered in the palace to take counsel.', {}, 'wide'],
    [1, 6, 'angry', 'ಪ್ರಭು, ಕಾಳಿಂಗನ ಸೈನ್ಯ ನಮಗಿಂತ ಮೂರು ಪಟ್ಟು ದೊಡ್ಡದು.', 'My lord, Kalinga’s army is three times as large as ours.'],
    [1, 1, 'calm', 'ಸಂಖ್ಯೆ ಅವನದು, ನೆಲ ನಮ್ಮದು. ಅವನನ್ನು ಕಣಿವೆಗೆ ಎಳೆಯೋಣ.', 'The numbers are his, but the ground is ours. Let us draw him into the valley.'],
    [2, 2, 'angry', 'ಅವನು ಬಳಸುವ ಗುಪ್ತ ದಾರಿ ಅಲ್ಲೇ ಕೊನೆಯಾಗುತ್ತದೆ. ಅಲ್ಲಿ ಅವನಿಗೆ ತಿರುಗಲು ಜಾಗವಿಲ್ಲ.', 'The hidden path he uses ends right there. He will have no room to turn.', { 2: 'show' }],
    [3, 10, 'scared', 'ಒಪ್ಪಂದಕ್ಕೆ ಪ್ರಯತ್ನಿಸಬಹುದಲ್ಲವೇ? ಯುದ್ಧ ಯಾರಿಗೂ ಒಳ್ಳೆಯದಲ್ಲ.', 'Could we not try for a treaty? War is good for nobody.'],
    [3, 9, 'calm', 'ಶಾಂತಿಯ ಬಾಗಿಲು ತೆರೆದಿಡೋಣ. ಆದರೆ ಕೋಟೆಯ ಬಾಗಿಲು ಮುಚ್ಚಿರಲಿ.', 'Let us keep the door of peace open, but the gate of the fort shut.'],
    [3, 5, 'angry', 'ಅಪ್ಪಾಜಿ, ನನಗೂ ಯುದ್ಧಕ್ಕೆ ಹೋಗಲು ಅನುಮತಿ ಕೊಡಿ.', 'Father, let me go to battle too.', { 5: W(1, -3) }],
    [3, 4, 'scared', 'ಬೇಡ ಆದಿತ್ಯ. ಒಬ್ಬ ಮಗನನ್ನು ಕಳೆದುಕೊಂಡ ನೋವು ಸಾಕು.', 'No, Aditya. The pain of losing one son is enough.', {}, 'close'],
    [2, 3, 'calm', 'ಯುವರಾಜ ಕೋಟೆಯನ್ನು ಕಾಯಲಿ. ವಿಕ್ರಮ, ಮುಂಚೂಣಿ ನಿನ್ನದು.', 'The prince shall guard the fort. Vikrama, you will lead the front.'],
    [1, 1, 'angry', 'ಅಪ್ಪಣೆ ಮಹಾರಾಜ. ಈ ಮಣ್ಣಿನ ಒಂದು ಹಿಡಿಯನ್ನೂ ಬಿಟ್ಟುಕೊಡುವುದಿಲ್ಲ.', 'As you command, my king. I will not give up even a handful of this soil.', { 1: 'salute' }],
    [2, 6, 'happy', 'ನನ್ನ ಸೈನಿಕರು ಬೆಳಗಿನ ಜಾವಕ್ಕೆ ಸಿದ್ಧರಾಗಿರುತ್ತಾರೆ.', 'My soldiers will be ready by dawn.'],
    [1, 3, 'angry', 'ಸುವರ್ಣಗಿರಿಗೆ ಜಯವಾಗಲಿ!', 'Victory to Suvarnagiri!', { 3: 'cheer', 1: 'cheer', 6: 'cheer', 5: 'cheer' }, 'wide'] ] },
  { t: ['ಸೇನೆಯ ಸಿದ್ಧತೆ', 'The army prepares'], place: 'fort', time: 'morning', on: [[6, 0, 0.9], [11, -2.2, -0.5], [14, -0.8, -0.9], [15, 0.8, -0.9], [12, 10, 0.4], [13, 11.2, 0.9]], all: { 11: { hold: 'spear' }, 14: { hold: 'sword' }, 15: { hold: 'spear' } }, rows: [
    [1, N, 'calm', 'ಬೆಳಗಾಯಿತು. ಕೋಟೆಯ ಅಂಗಳದಲ್ಲಿ ಸೇನಾಧಿಪತಿ ಭೈರವ ಸೈನ್ಯವನ್ನು ಸಜ್ಜುಗೊಳಿಸಿದ.', 'Dawn came. In the yard of the fort, commander Bhairava made the army ready.', { 11: { move: 'spear', hold: 'spear' }, 14: { move: 'sword', hold: 'sword' }, 15: { move: 'spear', hold: 'spear' } }, 'wide'],
    [1, 6, 'angry', 'ವೀರರೇ, ನಿಮ್ಮ ಹಿಂದೆ ನಿಮ್ಮ ಮನೆಗಳಿವೆ. ಹೆಜ್ಜೆ ಹಿಂದಿಡಬೇಡಿ!', 'Brave men, behind you stand your homes. Do not take one step back!'],
    [2, 11, 'angry', 'ನಾವು ಸಿದ್ಧ ಸೇನಾಧಿಪತಿಗಳೇ!', 'We are ready, commander!'],
    [3, 14, 'calm', 'ನನ್ನ ಅಜ್ಜನ ಕತ್ತಿ ಇದು. ಇಂದು ಇದಕ್ಕೆ ಕೆಲಸ ಬಂದಿದೆ.', 'This is my grandfather’s sword. Today it has work to do.'],
    [3, 15, 'calm', 'ಇದು ನನ್ನ ಹತ್ತನೇ ಯುದ್ಧ. ಹೆದರಬೇಡ ಮಲ್ಲ, ಪಕ್ಕದಲ್ಲೇ ಇರುತ್ತೇನೆ.', 'This is my tenth battle. Do not fear, Malla, I will be at your side.'],
    [3, 14, 'happy', 'ನೀವು ಪಕ್ಕದಲ್ಲಿದ್ದರೆ ನನಗೆ ಹೆದರಿಕೆಯೇ ಇಲ್ಲ.', 'With you beside me I have no fear at all.'],
    [1, N, 'wow', 'ಆಗ ಕಾಣೆಯಾಗಿದ್ದ ಭೀಮಣ್ಣ ಮತ್ತು ಕೆಂಚ ಓಡಿ ಬಂದರು.', 'Just then the missing Bheemanna and Kencha came running in.', { 12: W(2.4, 0.2, 'run'), 13: W(3.5, 0.7, 'run') }, 'wide'],
    [1, 12, 'scared', 'ಸೇನಾಧಿಪತಿಗಳೇ! ಕಾಳಿಂಗ ಇಂದು ಮಧ್ಯಾಹ್ನವೇ ದಾಳಿ ಮಾಡುತ್ತಾನೆ.', 'Commander! Kalinga will attack today, at noon.'],
    [3, 6, 'wow', 'ನೀವಿಬ್ಬರೂ ಹೇಗೆ ಪಾರಾದಿರಿ?', 'How did you two get away?'],
    [3, 13, 'calm', 'ಅವನ ಸಹಚರ ನಂಜ ನಮ್ಮನ್ನು ಬಿಟ್ಟ. ಅವನ ಮನಸ್ಸಿನಲ್ಲಿ ಒಳ್ಳೆಯತನವಿದೆ.', 'His aide Nanja let us go. There is goodness in that man.'],
    [2, 6, 'calm', 'ಆ ಮಾತು ನೆನಪಿರಲಿ. ಈಗ ಎಲ್ಲರೂ ಕಣಿವೆಯತ್ತ!', 'Remember that. Now, everyone to the valley!', { 6: 'point' }],
    [2, 15, 'angry', 'ಸುವರ್ಣಗಿರಿಗೆ ಜಯ! ನಡೆಯಿರಿ ವೀರರೇ!', 'Victory to Suvarnagiri! March on, brave men!', { 6: 'cheer', 11: { move: 'cheer', hold: 'sword' }, 14: { move: 'cheer', hold: 'sword' }, 15: { move: 'cheer', hold: 'sword' }, 12: 'cheer', 13: 'cheer' }, 'wide'] ] },
  { t: ['ಸಂಘರ್ಷ', 'The clash'], place: 'battle', time: 'day', weather: 'wind', on: [[1, -1.1, 0.5], [6, -2.6, -0.5], [11, -3.9, 0.2], [12, -4.6, -1.1], [13, -3.2, -1.7], [7, 1.1, 0.5], [8, 3, -0.3]], all: { 1: { hold: 'sword' }, 7: { hold: 'sword' }, 6: { hold: 'sword' }, 11: { hold: 'spear' }, 12: { hold: 'shield' }, 13: { hold: 'spear' } }, rows: [
    [1, N, 'angry', 'ಮಧ್ಯಾಹ್ನ ಕಣಿವೆಯಲ್ಲಿ ಎರಡೂ ಸೈನ್ಯಗಳು ಎದುರಾದವು.', 'At noon the two sides met in the valley.', {}, 'wide'],
    [1, 7, 'angry', 'ಒಬ್ಬ ಆಶ್ರಮದ ಹುಡುಗನನ್ನು ನನ್ನ ಮುಂದೆ ನಿಲ್ಲಿಸಿದ್ದಾರೆಯೇ?', 'Have they sent a boy from a hermitage to face me?', {}, 'low'],
    [1, 1, 'angry', 'ಈ ನೆಲಕ್ಕೆ ಕಾಲಿಡುವ ಮೊದಲು ನನ್ನನ್ನು ದಾಟಬೇಕು ಕಾಳಿಂಗ.', 'Before you set foot on this land, you must get past me, Kalinga.', {}, 'close'],
    [1, N, 'angry', 'ಕತ್ತಿಗೆ ಕತ್ತಿ ತಾಗಿತು. ಕಣಿವೆ ಗುಡುಗಿದಂತೆ ಸದ್ದು ಮಾಡಿತು.', 'Sword struck sword, and the valley rang like thunder.', { 1: 'sword', 7: 'sword', 6: 'sword', 11: 'spear', 12: 'sword', 13: 'spear' }],
    [2, 6, 'angry', 'ಎಡಕ್ಕೆ ಬನ್ನಿ! ಅವನಿಗೆ ತಿರುಗಲು ಜಾಗ ಕೊಡಬೇಡಿ!', 'To the left! Give him no room to turn!', { 6: 'point', 1: 'sword', 7: 'sword' }],
    [3, 11, 'angry', 'ಭೀಮಣ್ಣ, ಗುರಾಣಿ ಮೇಲೆತ್ತು!', 'Bheemanna, shield up!', { 11: 'spear', 12: 'sword' }],
    [3, 12, 'angry', 'ನಾನಿರುವವರೆಗೆ ಯಾರೂ ಈ ಸಾಲು ಒಡೆಯಲಾರರು!', 'While I stand, nobody breaks this line!'],
    [2, 8, 'scared', 'ಒಡೆಯ, ನಮ್ಮ ಸೈನ್ಯ ಕಣಿವೆಯಲ್ಲಿ ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿದೆ!', 'Master, our army is trapped in the valley!', { 8: W(2.2, 1.1, 'run') }],
    [1, 7, 'angry', 'ಇಂದು ಹಿಂದೆ ಸರಿಯುತ್ತೇನೆ. ಆದರೆ ನಿಮ್ಮ ರಾಜ ಬೆಳಗಿನವರೆಗೆ ಉಳಿಯುವುದಿಲ್ಲ!', 'I fall back today. But your king will not live to see the morning!', { 7: 'laugh' }, 'close'],
    [3, 1, 'wow', 'ಏನೆಂದೆ? ರಾಜರಿಗೆ ಏನು ಮಾಡಿದೆ?', 'What did you say? What have you done to the king?'],
    [2, N, 'scared', 'ಕಾಳಿಂಗ ಧೂಳಿನಲ್ಲಿ ಮರೆಯಾದ. ವಿಕ್ರಮನ ಎದೆ ನಡುಗಿತು.', 'Kalinga vanished into the dust, and a chill went through Vikrama.', { 7: W(8.5, -1.5, 'run'), 8: W(9.3, -0.5, 'run') }, 'wide'],
    [3, 13, 'scared', 'ಹಣ್ಣಿನ ಬುಟ್ಟಿ! ಅದರಲ್ಲಿ ವಿಷವಿದೆ ಎಂದು ಅವನು ಹೇಳಿದ್ದ!', 'The basket of fruit! He sent it. There must be poison in it!', {}, 'close'],
    [3, 1, 'angry', 'ಸೇನಾಧಿಪತಿಗಳೇ, ಗಡಿ ನಿಮ್ಮದು. ನಾನು ಕೋಟೆಯನ್ನು ಕಾಯುತ್ತೇನೆ!', 'Commander, hold the border. I will guard the fort!', { 1: W(-7, 1.6, 'run') }, 'follow'] ] },
  { t: ['ಪ್ರಮುಖ ತಿರುವು', 'The secret'], place: 'palace', time: 'night', on: [[3, 0, -5.3], [4, -1.7, -4.3], [16, 1.6, -4.2], [5, 2.8, -3.4], [2, -2.8, -3.4], [9, -2.2, -2], [10, 2.3, -2]], all: { 3: 'sit' }, rows: [
    [1, N, 'sad', 'ಅರಮನೆಯಲ್ಲಿ ರಾಜ ವೀರಭದ್ರ ವಿಷದಿಂದ ನರಳುತ್ತಿದ್ದ. ವೈದ್ಯೆ ಅಂಬಿಕಾ ರಾತ್ರಿಯಿಡೀ ಔಷಧ ಕೊಟ್ಟಳು.', 'In the palace King Veerabhadra lay ill with poison. All night long the physician Ambika gave him medicine.', {}, 'wide'],
    [1, 16, 'calm', 'ಹೆದರಬೇಡಿ. ವಿಷ ಇಳಿದಿದೆ. ಮಹಾರಾಜರು ಉಳಿಯುತ್ತಾರೆ.', 'Do not be afraid. The poison has left him. The king will live.', { 16: { move: 'stand', hold: 'cup' } }],
    [2, 4, 'sad', 'ನೀವು ನಮ್ಮ ರಾಜ್ಯವನ್ನೇ ಉಳಿಸಿದಿರಿ ಅಂಬಿಕಾ.', 'You have saved our whole kingdom, Ambika.', { 4: 'namaste' }],
    [3, 10, 'sad', 'ಆ ಹಣ್ಣಿನ ಬುಟ್ಟಿಯನ್ನು ಪರೀಕ್ಷಿಸದೆ ಒಳಗೆ ಬಿಟ್ಟದ್ದು ನನ್ನ ತಪ್ಪು.', 'It was my mistake to let that basket in without testing it.'],
    [3, 3, 'calm', 'ತಪ್ಪು ಒಪ್ಪಿಕೊಳ್ಳುವವನೇ ನಿಜವಾದ ಮಂತ್ರಿ, ಮಾಧವ.', 'He who owns his mistake is a true minister, Madhava.'],
    [2, 2, 'calm', 'ಮಹಾರಾಜ, ವಿಕ್ರಮ ಕಣಿವೆಯಲ್ಲಿ ಗೆದ್ದಿದ್ದಾನೆ. ಕಾಳಿಂಗ ಹಿಂದೆ ಸರಿದ.', 'My king, Vikrama has won in the valley. Kalinga fell back.'],
    [1, 9, 'calm', 'ಈಗ ನಾನು ಇಪ್ಪತ್ತೈದು ವರ್ಷಗಳ ಸತ್ಯವನ್ನು ಹೇಳಬೇಕು.', 'Now I must tell a truth that is twenty five years old.', { 9: W(-0.9, -2.6) }, 'close'],
    [1, 9, 'calm', 'ಕಾಳಿಂಗನಿಂದ ಉಳಿಸಲು ನಾನು ನದಿಯಿಂದ ಎತ್ತಿಕೊಂಡ ಆ ಮಗು, ನಿಮ್ಮ ಮೊದಲ ಮಗ. ಅವನೇ ವಿಕ್ರಮ!', 'The child I lifted from the river and hid from Kalinga was your first son. He is Vikrama!', {}, 'push'],
    [1, 4, 'wow', 'ನನ್ನ ಮಗ ಬದುಕಿದ್ದಾನೆಯೇ? ಅವನ ಕೈಯ ಆ ಕಡಗ… ನಾನೇ ತೊಡಿಸಿದ್ದು!', 'My son is alive? That bangle on his wrist, I put it there myself!', { 4: 'cry' }, 'close'],
    [3, 5, 'happy', 'ನನಗೆ ಒಬ್ಬ ಅಣ್ಣ ಇದ್ದಾನೆ! ಎಂಥ ಸಂತೋಷದ ಸುದ್ದಿ!', 'I have an elder brother! What wonderful news!', { 5: 'cheer' }],
    [2, 3, 'sad', 'ನನ್ನ ಮಗನೇ ನನ್ನ ರಾಜ್ಯವನ್ನು ಕಾಯುತ್ತಿದ್ದಾನೆ…', 'So it is my own son who guards my kingdom.', {}, 'close'],
    [3, 2, 'scared', 'ಆದರೆ ಕಾಳಿಂಗ ಇಂದು ಸಂಜೆ ಕೋಟೆಗೆ ಬರುತ್ತಾನೆ. ವಿಕ್ರಮನಿಗೆ ಇದು ಗೊತ್ತಾಗಬೇಕು.', 'But Kalinga will come to the fort this evening. Vikrama must be told.'] ] },
  { t: ['ಅಂತಿಮ ಮುಖಾಮುಖಿ', 'The last stand'], place: 'fort', time: 'evening', on: [[1, -1.1, 0.6], [7, 1.1, 0.6], [8, 2.8, 0], [6, -2.7, 0], [11, -4, -0.7], [12, -2.2, -1.6], [13, -0.8, -2], [14, 0.8, -2], [15, 2.3, -1.6]], all: { 1: { hold: 'sword' }, 7: { hold: 'sword' }, 6: { hold: 'sword' }, 11: { hold: 'spear' }, 12: { hold: 'shield' }, 13: { hold: 'spear' }, 14: { hold: 'sword' }, 15: { hold: 'spear' } }, rows: [
    [1, N, 'angry', 'ಸೂರ್ಯ ಮುಳುಗುವ ಹೊತ್ತು. ಕೋಟೆಯ ಬಾಗಿಲಲ್ಲಿ ಕಾಳಿಂಗ ಮತ್ತೆ ಬಂದು ನಿಂತ.', 'The sun was setting when Kalinga stood once more at the gate of the fort.', {}, 'wide'],
    [1, 7, 'angry', 'ಇದು ನಮ್ಮಿಬ್ಬರ ನಡುವಿನ ಯುದ್ಧ. ಬಾ ವಿಕ್ರಮ!', 'This fight is between the two of us. Come, Vikrama!', { 7: 'point' }, 'low'],
    [1, 1, 'angry', 'ನನಗೆ ಸೇಡು ಬೇಡ. ನನ್ನ ಜನರಿಗೆ ಶಾಂತಿ ಬೇಕು.', 'I do not want revenge. I want peace for my people.', {}, 'close'],
    [1, N, 'angry', 'ಇಬ್ಬರ ಕತ್ತಿಗಳೂ ಮಿಂಚಿದವು.', 'Their two swords flashed.', { 1: 'sword', 7: 'sword' }],
    [3, 6, 'angry', 'ಯಾರೂ ಮಧ್ಯೆ ಹೋಗಬೇಡಿ! ಇದು ಅವನ ಪರೀಕ್ಷೆ.', 'Nobody steps in! This is his trial.', { 1: 'sword', 7: 'sword' }],
    [3, 14, 'scared', 'ವಿಕ್ರಮರೇ, ಎಚ್ಚರ! ಅವನ ಎಡಗೈ ನೋಡಿ!', 'Vikrama, take care! Watch his left hand!', { 14: 'point', 1: 'sword', 7: 'sword' }],
    [2, 7, 'angry', 'ನಂಜ! ಏನು ನೋಡುತ್ತಿದ್ದೀಯ? ಸೈನ್ಯವನ್ನು ಕರೆ!', 'Nanja! What are you staring at? Call the army!'],
    [1, 8, 'angry', 'ಇಲ್ಲ ಒಡೆಯ. ಇನ್ನು ಮುಂದೆ ನಾನು ಅನ್ಯಾಯದ ಜೊತೆಗಿಲ್ಲ.', 'No, master. I will stand with injustice no longer.', { 8: W(-3.4, 1.4) }, 'mid'],
    [2, 12, 'happy', 'ಬಾ ನಂಜ. ನಮ್ಮ ಪ್ರಾಣ ಉಳಿಸಿದ ನಿನಗೆ ಇಲ್ಲಿ ಜಾಗವಿದೆ.', 'Come, Nanja. You saved our lives, and there is a place for you here.'],
    [1, 1, 'calm', 'ಕತ್ತಿ ಕೆಳಗಿಡು ಕಾಳಿಂಗ. ಶರಣಾದವನನ್ನು ನಾನು ಕೊಲ್ಲುವುದಿಲ್ಲ.', 'Lay down your sword, Kalinga. I do not strike a man who yields.', { 1: 'guard' }],
    [2, 7, 'sad', 'ನಾನು ಸೋತೆ… ನಿನ್ನ ಕತ್ತಿಗಲ್ಲ, ನಿನ್ನ ಕರುಣೆಗೆ.', 'I have lost. Not to your sword, but to your mercy.', { 7: { move: 'namaste', hold: 'none' } }, 'close'],
    [3, 15, 'happy', 'ಹತ್ತು ಯುದ್ಧ ನೋಡಿದ್ದೇನೆ. ಇಂಥ ಗೆಲುವು ಇದೇ ಮೊದಲು!', 'I have seen ten battles, but never a victory like this!'],
    [3, 11, 'happy', 'ವಿಕ್ರಮನಿಗೆ ಜಯವಾಗಲಿ!', 'Victory to Vikrama!', { 11: { move: 'cheer', hold: 'sword' }, 12: { move: 'cheer', hold: 'sword' }, 13: { move: 'cheer', hold: 'sword' }, 14: { move: 'cheer', hold: 'sword' }, 15: { move: 'cheer', hold: 'sword' }, 6: 'cheer' }, 'wide'] ] },
  { t: ['ಕಥೆಯ ಅಂತ್ಯ', 'The end'], place: 'fort', time: 'day', on: [[3, -0.45, 0], [4, -1.35, 0.1], [1, 0.5, 0], [5, 1.4, 0.1], [2, 2.3, 0.3], [9, -2.25, 0.3], [20, 8, 1.6], [10, -3.1, -0.5], [6, -1.85, -0.85], [16, -0.9, -0.95], [7, 0.05, -1], [8, 0.98, -0.95], [17, 1.9, -0.8], [18, 2.8, -0.5], [19, 3.6, -0.2], [11, -2.5, -1.75], [12, -1.35, -1.95], [13, -0.4, -2], [14, 0.55, -2], [15, 1.5, -1.9]], all: { 19: { hold: 'pot' } }, rows: [
    [1, N, 'happy', 'ಮರುದಿನ ಇಡೀ ಸುವರ್ಣಗಿರಿ ಕೋಟೆಯ ಅಂಗಳದಲ್ಲಿ ಸೇರಿತು.', 'The next day all of Suvarnagiri gathered in the yard of the fort.', {}, 'wide'],
    [1, 20, 'happy', 'ಮಹಾರಾಜ, ಸಿಹಿ ಸುದ್ದಿ! ಗಡಿಯ ಎಲ್ಲಾ ಹಳ್ಳಿಗಳಲ್ಲೂ ಮಳೆ ಬಂದಿದೆ!', 'My king, sweet news! Rain has fallen on all the villages of the border!', { 20: W(2.6, 1.6, 'run') }, 'follow'],
    [1, 3, 'happy', 'ಜನರೇ ಕೇಳಿ. ಇವನು ವಿಕ್ರಮ. ಕಳೆದುಹೋಗಿದ್ದ ನಿಮ್ಮ ಹಿರಿಯ ಯುವರಾಜ!', 'Hear me, my people. This is Vikrama, your elder prince who was lost!', { 3: 'show' }, 'mid'],
    [1, 4, 'happy', 'ನನ್ನ ಕಂದ, ಇಪ್ಪತ್ತೈದು ವರ್ಷ ಈ ಕ್ಷಣಕ್ಕಾಗಿ ಕಾದಿದ್ದೆ.', 'My child, twenty five years I have waited for this moment.', {}, 'close'],
    [2, 1, 'happy', 'ಅಮ್ಮ… ನದಿ ತನ್ನ ಕಡಲನ್ನು ಸೇರಿತು.', 'Mother, the river has found its sea.', { 1: 'namaste' }, 'close'],
    [3, 5, 'happy', 'ಅಣ್ಣ, ಇನ್ನು ಕತ್ತಿವರಸೆ ನನಗೂ ಕಲಿಸಬೇಕು!', 'Brother, now you must teach me the sword as well!'],
    [2, 7, 'sad', 'ನಾನು ಒಡೆದ ಕೆರೆಗಳನ್ನು ನನ್ನ ಕೈಯಿಂದಲೇ ಕಟ್ಟಿಕೊಡುತ್ತೇನೆ.', 'The lakes I broke I will rebuild with my own hands.', { 7: 'namaste' }, 'mid'],
    [3, 17, 'happy', 'ಇಂದಿನಿಂದ ಅಕ್ಕಿ ಹಳೆಯ ಬೆಲೆಗೇ. ಇದು ಧನಪಾಲನ ಮಾತು!', 'From today rice is sold at the old price. Dhanapala gives his word!', {}, 'mid'],
    [3, 19, 'happy', 'ನಮ್ಮ ಊರಿನ ಬಾವಿ ತುಂಬಿದೆ. ಎಲ್ಲರೂ ಬನ್ನಿ, ಹಬ್ಬ ಮಾಡೋಣ!', 'Our village well is full. Come, everyone, let us feast!', {}, 'mid'],
    [2, 2, 'happy', 'ಧೈರ್ಯ ಒಬ್ಬರದಲ್ಲ, ಎಲ್ಲರದು. ಅದಕ್ಕೇ ನಾವು ಗೆದ್ದೆವು.', 'Courage belongs to all of us, not to one. That is why we won.'],
    [3, 9, 'calm', 'ಕರುಣೆ ಗೆದ್ದ ದಿನ, ರಾಜ್ಯ ಗೆಲ್ಲುತ್ತದೆ.', 'The day mercy wins, the kingdom wins.', { 9: 'raise' }],
    [1, N, 'happy', 'ಸುವರ್ಣಗಿರಿಯಲ್ಲಿ ಮತ್ತೆ ನಗು ತುಂಬಿತು. ಇಪ್ಪತ್ತು ಜನರ ಧೈರ್ಯದ ಕಥೆ ಹಾಡಾಗಿ ಉಳಿಯಿತು.', 'Laughter filled Suvarnagiri again, and the courage of these twenty lived on as a song.', { 1: 'cheer', 5: 'cheer', 6: 'cheer', 11: 'cheer', 12: 'cheer', 13: 'cheer', 14: 'cheer', 15: 'cheer', 2: 'clap', 4: 'clap', 10: 'clap', 16: 'clap', 17: 'clap', 18: 'raise', 20: 'cheer', 3: 'raise', 8: 'clap', 9: 'raise' }, 'wide'] ] }
];
export const TITLE: Record<Lang, [string, string]> = { kn: ['ಸುವರ್ಣಗಿರಿಯ ವೀರರು', '20 ಪಾತ್ರಗಳ 3D ಸಿನಿಮಾ'], en: ['Heroes of Suvarnagiri', 'A 3D film with twenty characters'] };

/** the ready film, in one language and one of three lengths */
export function epic(o: { title?: string; lang: Lang; level: number; genre?: string; aspect?: Film['aspect'] }): Film {
  const k = o.lang === 'en' ? 1 : 0, cast = CAST.map((_, i) => player(i + 1, o.lang)), act = (d: Do): Act => ({ move: 'stand', feel: 'none', ...(typeof d === 'string' ? { move: d } : d) });
  const scenes: Scene[] = SCENES.map((p) => F.scene({ place: p.place, time: p.time, weather: p.weather || 'none', on: p.on.map(([n, x, z]) => ({ id: idOf(n), x, z, rot: null })), props: (p.props || []).map(([kind, x, z, rot = 0, size = 1]) => ({ id: uid(), kind, x, z, rot, size })), shots: p.rows.filter((r) => r[0] <= o.level).map(([, n, emo, kn, en, own = {}, cam]): Shot => {
    const acts: Record<string, Act> = {}; for (const [q, d] of Object.entries(own)) { const a = act(d), base = p.all?.[+q]; if (base && typeof base !== 'string' && a.hold === undefined) a.hold = base.hold; if (a.hold === 'none') delete a.hold; acts[idOf(+q)] = a; } for (const [q, d] of Object.entries(p.all || {})) acts[idOf(+q)] ??= act(d);
    return F.shot({ text: k ? en : kn, who: n ? idOf(n) : '', emo, acts, cam: cam || 'auto' });
  }) }));
  const g = GENRES[o.genre || 'war'] || GENRES.war; return F.fix({ ...F.film({ title: o.title?.trim() || TITLE[o.lang][0], sub: TITLE[o.lang][1], aspect: o.aspect || '16:9', genre: o.genre && GENRES[o.genre] ? o.genre : 'war', music: 'auto', grade: g.grade, four: 'soft', narr: 'kn+f3', rate: 140, cast, scenes }) });
}
/** the names of the scenes of a film made from this story */
export const nameOf = (i: number, lang: Lang, f: Film) => (f.cast[0]?.id === 'P01' && f.scenes.length === SCENES.length ? SCENES[i].t[lang === 'en' ? 1 : 0] : '');

/* ---------- is everybody somebody else? ---------- */
export interface Same { a: string; b: string; what: 'face' | 'voice' }
/** two parts must not share a face or a voice */
export function alike(f: Film): Same[] {
  const mine = all(), l = f.cast.filter((x) => x.kind === 'man' && x.spec).map((x) => ({ x, s: mine.find((p) => p.spec.id === x.ref)?.spec || x.spec! })), out: Same[] = [];
  const face = (s: Spec) => JSON.stringify([s.photo?.w, s.photo ? 0 : [s.sex, s.age, s.race, s.skin, s.beard, Object.entries(s.face).filter(([, v]) => v).sort()]]);
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const p = l[i], q = l[j]; if (face(p.s) === face(q.s)) out.push({ a: p.x.id, b: q.x.id, what: 'face' }); if (p.x.voice === q.x.voice && Math.abs(p.x.pitch - q.x.pitch) < 4 && (p.x.el || '') === (q.x.el || '')) out.push({ a: p.x.id, b: q.x.id, what: 'voice' }); } return out;
}
/** gives those who sound like somebody else another height of voice */
export function parted(f: Film): Film {
  const taken: [string, number, string][] = []; return { ...f, cast: f.cast.map((a) => { const el = a.el || '', hit = (v: string, p: number) => !el && taken.some(([w, q, e]) => w === v && !e && Math.abs(p - q) < 5), f0 = a.voice.includes('f'); let v = a.voice, p = a.pitch; if (hit(v, p)) { const lo = f0 ? 36 : 6, hi = f0 ? 88 : 74, kinds = [v, ...Object.keys(F.VOICES).filter((w) => w !== v && w !== 'kn+f4' && w.includes('+f') === v.includes('+f'))]; find: for (const w of kinds) for (let d = 5; d < 84; d += 5) for (const q of [a.pitch + d, a.pitch - d]) if (q >= lo && q <= hi && !hit(w, q)) { v = w; p = q; break find; } } taken.push([v, p, el]); return v === a.voice && p === a.pitch ? a : { ...a, voice: v, pitch: p }; }) };
}
