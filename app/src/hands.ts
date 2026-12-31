// Everything that a person can hold: small things (house.ts) and tools (jobs.ts).
import { HOLD } from './house';
import { gripOf, TOOLS } from './jobs';

const named = (o: Record<string, { t: string }>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.t]));
export const HOLDS: Record<string, string> = { none: 'ಏನೂ ಇಲ್ಲ', ...named(HOLD), ...named(TOOLS) };
/** how the arms carry what is in the hand */
export const holdHow = (k: string) => (!k ? '' : Object.hasOwn(HOLD, k) ? (HOLD[k].two ? 'two' : 'one') : gripOf(k));
