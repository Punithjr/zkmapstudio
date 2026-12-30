// Short comic films for a phone held upright: many quick shots, near faces, big feelings.
import { actorOf, film, fix, scene, shot, type Act, type Film } from './film';

const CUT = ['mid', 'close', 'low', 'close', 'push'];
/** an open film told the quick way, or back again; places of the camera that the user chose stay */
export function toReel(f: Film, on: boolean): Film {
  if (!on) return { ...f, reel: undefined, aspect: '16:9' }; let n = 0;
  return { ...f, reel: true, bold: true, aspect: '9:16', scenes: f.scenes.map((s) => ({ ...s, shots: s.shots.map((k) => (k.cam !== 'auto' ? k : { ...k, cam: Object.values(k.acts).some((a) => a.move === 'faint') ? 'mid' : CUT[n++ % CUT.length] })) })) };
}

/** a finished reel to watch, change and learn from: who ate the laddus? */
export function laddus(): Film {
  const g = actorOf('ಅಜ್ಜಿ', 'grandma'), m = actorOf('ಅಮ್ಮ', 'woman', { cloth: '#2f7f7a' }), b = actorOf('ಚಿಂಟು', 'boy'), p = actorOf('ಪುಟ್ಟ', 'baby'), cast = [g, m, b, p];
  const a = (move: string, feel = 'none', hold?: string, x?: number, z?: number): Act => ({ move, feel, ...(hold ? { hold } : {}), ...(x === undefined ? {} : { x, z }) }), at = (id: string, x: number, z: number, rot: number | null = null) => ({ id, x, z, rot });
  return fix(film({ title: 'ಲಡ್ಡು ಕಳ್ಳ ಯಾರು?', reel: true, bold: true, aspect: '9:16', music: 'happy', four: 'none', rate: 160, cast, scenes: [
    scene({ place: 'kitchen', on: [at(g.id, 0.3, -1.2, 0), at(p.id, -1.2, 0.9)], shots: [
      shot({ who: g.id, text: 'ಹಬ್ಬಕ್ಕೆ ಲಡ್ಡು ಸಿದ್ಧ!', emo: 'happy', cam: 'mid', acts: { [g.id]: a('stand', 'smile', 'tin'), [p.id]: a('floor') } }),
      shot({ secs: 1.5, cam: 'close', acts: { [p.id]: a('floor', 'surprise') } }),
      shot({ secs: 2, emo: 'happy', cam: 'low', acts: { [p.id]: a('crawl', 'smile', undefined, -0.1, 1.3), [g.id]: a('stand', 'smile') } })
    ] }),
    scene({ place: 'hall', on: [at(b.id, 0.6, 0.4, -0.25), at(g.id, -0.65, 0.2, 0.3), at(m.id, -1.75, -0.9)], shots: [
      shot({ secs: 1.4, emo: 'happy', cam: 'mid', acts: { [b.id]: a('stand', 'smile', 'ball') } }),
      shot({ secs: 1.7, emo: 'wow', cam: 'mid', acts: { [g.id]: a('stand', 'surprise', 'empty'), [b.id]: a('stand', 'none', 'ball') } }),
      shot({ who: g.id, text: 'ಚಿಂಟು! ನೀನೇ ತಿಂದೆಯಾ?', emo: 'angry', cam: 'close', acts: { [g.id]: a('point', 'angry'), [b.id]: a('stand', 'fear', 'ball') } }),
      shot({ who: b.id, text: 'ನಾನಲ್ಲ ಅಜ್ಜಿ!', emo: 'scared', cam: 'close', acts: { [b.id]: a('stand', 'fear', 'ball') } }),
      shot({ who: m.id, text: 'ಹಾಗಾದರೆ ಯಾರು?', emo: 'wow', cam: 'mid', acts: { [m.id]: a('stand', 'surprise') } })
    ] }),
    scene({ place: 'hall', on: [at(m.id, 0.45, -0.3, -0.5), at(p.id, -0.4, 0.75, 0.25)], props: [[-0.9, 0.2], [0.55, 0.6], [-1.7, 0.9], [1.6, 0.3], [0.95, 1.5]].map(([x, z], i) => ({ id: `laddu${i}`, kind: 'laddus', x, z, rot: i * 1.3, size: 1 })), shots: [
      shot({ secs: 1.8, cam: 'high', emo: 'wow', acts: { [p.id]: a('eat', 'smile', 'laddu'), [m.id]: a('stand', 'surprise') } }),
      shot({ secs: 1.3, cam: 'close', emo: 'wow', acts: { [m.id]: a('stand', 'surprise') } }),
      shot({ secs: 1.6, cam: 'close', emo: 'happy', acts: { [p.id]: a('eat', 'none', 'laddu') } }),
      shot({ secs: 2.3, cam: 'mid', emo: 'scared', acts: { [m.id]: a('faint', 'fear') } }),
      shot({ who: p.id, text: 'ಇನ್ನೊಂದು ಬೇಕು!', emo: 'happy', cam: 'mid', acts: { [p.id]: a('floor', 'smile', 'laddu'), [m.id]: a('sleep') } }),
      shot({ secs: 2, cam: 'close', emo: 'happy', acts: { [p.id]: a('laugh', 'smile'), [m.id]: a('sleep') } })
    ] })
  ] }));
}
