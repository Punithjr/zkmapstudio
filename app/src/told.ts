// Which work, war or cooking a sentence of the story tells of: the move, the thing in the hand and the place where it is done.

import { isGesture } from './gesture';

export interface Told { move?: string; hold?: string; /** everybody named does it */ all?: boolean }
/** words of the story and the move they ask for; the first that fits counts */
export const DO: [string, RegExp][] = [
  ['anima', /ಅಣಿಮಾ|(ಸೂಕ್ಷ್ಮ|ಚಿಕ್ಕ|ಸಣ್ಣ|ಪುಟ್ಟ) ?ರೂಪ\S* ?(ತಾಳಿ|ತಳೆದ|ಪಡೆದ|ಧರಿಸಿ)|ಚಿಕ್ಕ(ವನಾದ|ವಳಾದ|ದಾಗಿ ಬದಲಾ)|\b(shrank|shrinks|became tiny)\b/i],
  ['mahima', /ಮಹಿಮಾ ?ಸಿದ್ಧಿ|(ಬೃಹತ್|ವಿರಾಟ್|ವಿಶ್ವ|ದೊಡ್ಡ|ಬೃಹದಾಕಾರದ) ?ರೂಪ\S* ?(\S+ )?(ತಾಳಿ|ತಳೆದ|ಪಡೆದ|ಧರಿಸಿ|ತೋರಿಸಿ)|ಬೆಟ್ಟದಷ್ಟು (ದೊಡ್ಡ|ಎತ್ತರ|ಬೆಳೆ)|grew (into a )?(giant|huge|gigantic)/i],
  ['garima', /ಗರಿಮಾ|(ಬೆಟ್ಟ|ಪರ್ವತ|ಬಂಡೆ)ದಷ್ಟು ಭಾರ|became (as )?heavy/i], ['laghima', /ಲಘಿಮಾ|ಹಗುರವಾಗಿ ತೇಲಿ|(ನೆಲದಿಂದ|ಗಾಳಿಯಲ್ಲಿ) (ಮೇಲಕ್ಕೆ |ಮೇಲೆ )?ತೇಲಿ|levitat/i],
  ['prapti', /ಪ್ರಾಪ್ತಿ ?ಸಿದ್ಧಿ|ಕೈಗೆ ತಾನಾಗಿ ಬಂ/i], ['prakamya', /ಪ್ರಾಕಾಮ್ಯ|ಇಚ್ಛಾ ?ಸಿದ್ಧಿ/i], ['ishitva', /ಈಶಿತ್ವ|ಪಂಚ ?ಭೂತ|five elements/i], ['vashitva', /ವಶಿತ್ವ|ವಶೀಕರಣ|hypnoti[sz]/i],
  ['eyefire', /ಮೂರನೇ ?ಕಣ್ಣ\S* ?(\S+ ){0,2}(ತೆರೆ|ತೆಗೆ|ಬಿಟ್ಟ)|third eye/i], ['tandava', /ತಾಂಡವ|\btandava?\b/i],
  ['chakra', /ಸುದರ್ಶನ ?(ಚಕ್ರ)?|ಚಕ್ರ(ವನ್ನು)? ?(\S+ ){0,2}(ಬಿಟ್ಟ|ಎಸೆದ|ಪ್ರಯೋಗಿಸಿ)|\b(discus|sudarshana)\b/i], ['trishul', /ತ್ರಿಶೂಲ\S* ?(\S+ ){0,2}(ಬಿಟ್ಟ|ಎಸೆದ|ಪ್ರಯೋಗಿಸಿ|ಬೀಸಿ)|(threw|hurled) (\w+ )?trident/i],
  ['flute', /ಕೊಳಲ\S* ?(\S+ ){0,2}(ನುಡಿಸ|ಊದ|ಬಾರಿಸ)|ಮುರಳಿ ?(ನುಡಿಸ|ಊದ)|play(s|ed|ing) (\w+ )?flute/i],
  ['tapas', /ತಪಸ್ಸ\S* ?(\S+ ){0,2}(ಮಾಡಿ|ಮಾಡು|ಕುಳಿತ|ಆಚರಿಸ|ಆರಂಭ|ಶುರು)|ಧ್ಯಾನ(ದಲ್ಲಿ|ಕ್ಕೆ|ವನ್ನು)? ?(ಮಾಡಿ|ಮಾಡು|ಕುಳಿತ|ಮಗ್ನ|ಮುಳುಗಿ)|\bmeditat(e|es|ed|ing)\b/i],
  ['mantra', /^\s*ಓಂ(\s|$)|(ಮಂತ್ರ(?!ಿ)|ಜಪ)\S* ?(\S+ ){0,2}(ಜಪಿಸಿ|ಜಪಿಸು|ಪಠಿಸಿ|ಪಠಿಸು|ಹೇಳಿದ|ಹೇಳುತ್ತ|ಉಚ್ಚರಿಸಿ)|ಜಪ ?ಮಾಡಿ|ಶ್ಲೋಕ\S* ?(ಹೇಳಿದ|ಪಠಿಸಿ)|\bchant(s|ed|ing)?\b/i],
  ['bless', /ಆಶೀರ್ವದಿಸಿ|ಆಶೀರ್ವಾದ ?(ಮಾಡಿ|ಕೊಟ್ಟ|ನೀಡಿದ)|ಹರಸಿದ|ಅಭಯ ?(ಕೊಟ್ಟ|ನೀಡಿದ)|ವರ(ವನ್ನು)? ?(ಕೊಟ್ಟ|ನೀಡಿದ|ದಯಪಾಲಿಸಿ)|\bblessed\b|granted (\w+ ){0,2}(boon|wish)/i],
  ['dodge', /(ಗುಂಡು|ಗುಂಡಿನ|ಗುಂಡುಗಳ|ಬಾಣ)\S* ?(\S+ ){0,2}ತಪ್ಪಿಸಿ|ಸ್ಲೋ ?ಮೋಷನ್|slow ?motion|bullet ?time|\bdodg(e|es|ed|ing) (\w+ ){0,3}(bullets?|shots?|arrows?)\b/i],
  ['vanish', /ಮಾಯವಾದ(ನು|ಳು|ರು)|ಮಾಯವಾಗಿ ಹೋದ|ಅದೃಶ್ಯ(ನಾದ|ಳಾದ|ರಾದ|ವಾದನು|ವಾದಳು)|\b(he|she|wizard|witch|magician|sorcerer|sorceress|ghost) (vanished|vanishes|disappeared|disappears|turned invisible)\b/i],
  ['appear', /ಪ್ರತ್ಯಕ್ಷ(ನಾದ|ಳಾದ|ರಾದ|ವಾದನು|ವಾದಳು)|appeared (from|out of) (nowhere|thin air|smoke)/i],
  ['clones', /(ಅನೇಕ|ಹಲವು|ಹಲವಾರು|ಐದು|ನಾಲ್ಕು|ಹತ್ತು|ನೂರು|ನೂರಾರು) ?ರೂಪ\S* ?(ತಾಳಿ|ತಳೆದ|ಪಡೆದ|ಧರಿಸಿ|ಆದ)|copies of (himself|herself)|multipl(ied|ies) (himself|herself)/i],
  ['portal', /ಮಾಯಾ? ?(ದ್ವಾರ|ಬಾಗಿಲು)|\bportal\b/i],
  ['heal', /(ಮಂತ್ರ(?!ಿ)|ಮಾಯಾ?|ಶಕ್ತಿ|ಬೆಳಕಿ)\S* (\S+ ){0,3}(ಗುಣಪಡಿಸಿ|ವಾಸಿ ?ಮಾಡಿ|ಗುಣ ?ಮಾಡಿ)|healing (light|magic|spell)|healed (\w+ ){1,3}with (\w+ )?(magic|light|spell)/i],
  ['ice', /ಮಂಜಿನ ?(ಶಕ್ತಿ|ಬಾಣ|ಚೆಂಡು|ಕಿರಣ)|(ಹಿಮ|ಮಂಜು|ಮಂಜನ್ನು)\S* ?(\S+ ){0,1}(ಎಸೆದ|ಬಿಟ್ಟ|ಚಿಮ್ಮಿಸಿ)|ಹೆಪ್ಪುಗಟ್ಟಿಸಿ|\b(froze|freezes) (him|her|the (giant|demon|monster|enemy))\b|\bice (blast|ball|spell|magic)\b/i],
  ['spell', /ಮಂತ್ರ(?!ಿ)\S* ?(\S+ ){0,2}(ಹಾಕಿದ|ಪ್ರಯೋಗಿಸಿ|ಬಿಟ್ಟ|ಎಸೆದ|ಬೀಸಿ)|ಜಾದೂ ಮಾಡಿ|(ಮಾಯಾ?|ಮಾಯದ) ?(ಶಕ್ತಿ|ಕಿರಣ)\S* ?(\S+ ){0,1}(ಎಸೆದ|ಬಿಟ್ಟ|ಪ್ರಯೋಗಿಸಿ|ಬಳಸಿ)|\bcasts? (a |the |his |her )?(\w+ )?spell\b|\bused (\w+ )?magic\b/i],
  ['laser', /ಲೇಸರ್|\blasers?\b/i],
  ['blaze', /ಬೆಂಕಿ(ಯನ್ನು|ಯ ಚೆಂಡು|ಚೆಂಡು|ಯುಂಡೆ)?\S* ?(\S+ ){0,2}(ಎಸೆ|ಉಗುಳ|ಹಾರಿಸ|ಬಿಟ್ಟ|ಸುರಿಸ|ಚಿಮ್ಮಿಸ)|\bfire ?balls?\b|\b(threw|throws|shot|shoots|hurled) fire\b/i],
  ['bolt', /ಮಿಂಚ(ು|ನ್ನು|ಿನ ಶಕ್ತಿ)\S* ?(\S+ ){0,2}(ಬಿಟ್ಟ|ಬಿಡು|ಎಸೆದ|ಹಾರಿಸ|ಚಿಮ್ಮಿಸ)|\b(threw|throws|shot|shoots|hurled) lightning\b/i],
  ['guard', /ರಕ್ಷಾ ?ಕವಚ|ಶಕ್ತಿ ?ಕವಚ|\bforce ?field\b|energy shield/i],
  ['charge', /ಶಕ್ತಿ(ಯನ್ನು)? ?(ಪಡೆದ|ಪಡೆಯು|ಒಟ್ಟುಗೂಡಿಸ|ತುಂಬಿಕೊಂಡ)|ಶಕ್ತಿ (ಬಂತು|ಬಂದಿತು|ಸಿಕ್ಕಿತು)|power(ed)? up|gained (his |her |the |super )*powers?/i],
  ['force', /ಮನಸ್ಸಿನ ?ಶಕ್ತಿ|ಮನಸ್ಸಿನಿಂದ\S* .{0,20}ಎತ್ತಿ|telekinesis|with (his|her|the) mind/i],
  ['dash', /ಮಿಂಚಿನ ?(ವೇಗ|ಓಟ|ಹಾಗೆ ಓಡ|ಂತೆ ಓಡ)|ಮಿಂಚಿನಂತೆ ಓಡ|super ?speed|lightning speed/i],
  ['soar', /ಆಕಾಶ(ಕ್ಕೆ|ದಲ್ಲಿ|ದೆಡೆಗೆ|ದ ಕಡೆಗೆ)? ?(\S+ ){0,2}(ಹಾರಿ|ಹಾರು|ನೆಗೆದ)|ಗಾಳಿಯಲ್ಲಿ (ತೇಲ|ಹಾರಿ|ಹಾರು)|\b(flew|flies|flying|soared) (\w+ ){0,3}(sky|air|away|up)\b/i],
  ['holo', /ಹಾಲೊ?ೋ?ಗ್ರಾ(ಮ್|ಂ)|\bholograms?\b/i],
  ['tickle', /ಕಚಗುಳಿ|ಕಚಕುಳಿ|\btickl(e|es|ed|ing)\b/i],
  ['hug', /ಅಪ್ಪಿ(ಕೊ|ದ|\s)|ತಬ್ಬಿ(ಕೊ|ದ)|ಅಪ್ಪುಗೆ|ಆಲಿಂಗ|ಮುದ್ದಾಡಿ|\bhug(s|ged|ging)?\b|\bembrac(e|es|ed|ing)\b/i],
  ['lift', /(ಮಗು|ಮಗಳ|ಮಗನ|ಕಂದ|ಹುಡುಗ|\S(ನನ್ನು|ಳನ್ನು)(?=\s))\S*( \S+)? ಎತ್ತಿ(ಕೊ|ದ|\s)|\b(lift|lifts|lifted|pick|picks|picked) (up )?(the |her |his )?(child|baby|boy|girl|son|daughter|toddler)\b/i],
  ['bow', /ಬಾಣ(ಗಳನ್ನು|ವನ್ನು|ಗಳು|ದಿಂದ|\s|$)|ಬಿಲ್ಲು|\barchers?\b|\barrows?\b/i],
  ['spear', /ಈಟಿ|ಭರ್ಜಿ|\bspears?\b/i],
  ['cheer', /ಜಯಘೋಷ|ಜಯಕಾರ|(ಯುದ್ಧ|ಕದನ|ಯುದ್ದ)\S* ಗೆದ್ದ|ವಿಜಯೋತ್ಸವ|\bcheer(ed|ing|s)?\b|won the (war|battle|fight)|\bvictor(y|ious)\b/i],
  ['sword', /ಕತ್ತಿ(ಯಿಂದ|ವರಸೆ| ಹಿಡಿ| ಬೀಸ| ಯುದ್)|ಖಡ್ಗ|ಯುದ್[ಧದ](ವನ್ನು|ವು)? ?(ಮಾಡಿ|ಮಾಡು|ಶುರು|ಆರಂಭ|ಪ್ರಾರಂಭ|ನಡೆಯಿ|ನಡೆದ)|ಹೋರಾಡಿ|ಹೋರಾಡು|ಕಾದಾಡಿ|ಕಾದಾಡು|\bswords?\b|(war|battle) (began|begins|starts|started)|\bfought\b|\bfighting\b/i],
  ['punch', /ಗುದ್ದಾಡ|ಕುಸ್ತಿ|ಹೊಡೆದಾಡ|\bwrestl|\bboxing\b|\bpunch/i],
  ['roll', /(ಚಪಾತಿ|ರೊಟ್ಟಿ|ಹಿಟ್ಟು)\S* .{0,12}(ಲಟ್ಟಿಸ|ತಟ್ಟಿ|ತಟ್ಟು|ಮಾಡಿ|ಮಾಡು)|\b(roll|rolled|rolling|made|making|makes) (the )?(chapatis?|rotis?|dough)\b/i],
  ['cut', /ತರಕಾರಿ\S* .{0,14}(ಹೆಚ್ಚಿ|ಹೆಚ್ಚು|ಕತ್ತರಿಸ)|\b(cut|cuts|cutting|chopp?ed|chopping|chops) (the |some )?vegetables/i],
  ['stir', /(ಅಡುಗೆ|ಅಡಿಗೆ|ಸಾರು|ಪಾಯಸ|ಅನ್ನ|ಊಟ)(ಯನ್ನು|ವನ್ನು)? ?(ತಯಾರಿಸ|ಬೇಯಿಸ|ಸಿದ್ಧಪಡಿಸ)|(ಅಡುಗೆ|ಅಡಿಗೆ|ಸಾರು|ಪಾಯಸ)(ಯನ್ನು|ವನ್ನು)? ?(ಮಾಡಿ|ಮಾಡು)|ಬೇಯಿಸಿದ|ಬೇಯಿಸುತ್ತ|\b(cook(ed|ing|s)|stirr(ed|ing))\b/i],
  ['chop', /ಕೊಡಲಿ(?!ಲ್ಲ)|(ಮರ|ಸೌದೆ|ಕಟ್ಟಿಗೆ)(ವನ್ನು|ಯನ್ನು|ಗಳನ್ನು)? ?(ಕಡಿ|ಒಡೆ)|\b(chop|chopp?ed|chopping|cut|cutting) (the |down |some |a )*(wood|trees?|logs?|firewood)\b|\baxe\b/i],
  ['dig', /(ಗಿಡ|ಸಸಿ|ಮರ|ಬೀಜ)\S* (\S+ ){0,2}(ನೆಟ್ಟ|ನೆಡು|ನೆಡಲು)|\bplant(ed|ing|s) (\w+ ){0,3}(trees?|saplings?|seeds?)\b|ಗುದ್ದಲಿ|ಅಗೆದ|ಅಗೆಯು|ಅಗೆಯಲು|ಉಳುಮೆ|(ಹೊಲ|ಗದ್ದೆ|ತೋಟ|ಜಮೀನಿ)\S* (ಕಷ್ಟಪಟ್ಟು )?(ಕೆಲಸ ಮಾಡ|ದುಡಿ)|ಬಿತ್ತನೆ|\b(dug|digging|digs|hoe|plough(ed|ing)|plow(ed|ing))\b|work(ed|ing|s) (hard )?(in|on) (the |his |her |their )(field|farm)/i],
  ['hammer', /ಸುತ್ತಿಗೆ|(ಕಮ್ಮಾರ|ಬಡಗಿ|ಅಕ್ಕಸಾಲಿ)\S* .{0,20}(ಕೆಲಸ ಮಾಡ|ತಯಾರಿಸ|ಬಡಿ)|\bhammer(ed|ing|s)?\b/i],
  ['sweep', /ಪೊರಕೆ|ಕಸ ?ಗುಡಿಸ(ಿ|ು|ತ|ಲು)|ಗುಡಿಸಿದ|ಗುಡಿಸುತ್ತ|\b(swept|sweeping|sweeps|broom)\b/i],
  ['read', /(ಪುಸ್ತಕ|ಓಲೆ|ಪತ್ರ|ಪಾಠ|ಕಥೆ)\S* .{0,10}(ಓದಿ|ಓದು)|\b(read|reads|reading) (a |the |his |her )?(book|letter|story|lesson)/i],
  ['drum', /ಡೋಲು|ಡೊಳ್ಳು|ತಮಟೆ|ನಗಾರಿ|\bdrum(s|med|ming)?\b/i],
  ['clap', /ಚಪ್ಪಾಳೆ|\bclapp(ed|ing)\b|\bclaps\b/i],
  ['faint', /ಮೂರ್ಛೆ|ಕುಸಿದು ?ಬಿದ್|\bfaint(ed|s)\b/i],
  ['cry', /ಕಣ್ಣೀರು|ಅತ್ತ(ನು|ಳು|ರು)|ಅಳುತ್ತ|\b(cried|crying|wept|weeping)\b/i],
  ['phone', /ಫೋನ್\S* .{0,8}(ಮಾಡಿ|ಮಾಡು|ಮಾತ)|ಕರೆ ಮಾಡಿ|\b(phoned|on the phone|phone call)\b/i],
  ['salute', /ಸೆಲ್ಯೂಟ್|\bsalut(e|ed|es|ing)\b/i],
  ['afraid', /ನಡುಗಿದ|ನಡುಗುತ್ತ|ಹೆದರಿದ(ನು|ಳು|ರು)|\b(trembled|trembling|frightened|terrified)\b/i],
  ['think', /ಯೋಚಿಸಿದ|ಯೋಚಿಸುತ್ತ|ಆಲೋಚಿಸಿದ|\b(thought|wondered)\b/i],
  ['laugh', /ನಕ್ಕ(ನು|ಳು|ರು)|ನಗುತ್ತ|\blaugh(ed|ing|s)\b/i],
  ['eat', /ಊಟ ಮಾಡಿ(ದ|ತ)|ಊಟ ಮಾಡುತ್ತ|ತಿಂದ(ನು|ಳು|ರು)|ತಿನ್ನುತ್ತ(ಾ|ಿ)|\b(ate|eating) /i],
  ['wave', /ಕೈ ?ಬೀಸಿ(ದ|\s)|\bwaved\b/i],
  ['namaste', /ನಮಸ್ಕರಿಸಿ|ನಮಸ್ಕಾರ ಮಾಡಿ|ಕೈ ?ಮುಗಿದ/],
  ['cup', /ಬೊಗಸೆ|\bcupped (his |her |their )?hands\b/i],
  ['pinch', /ಚಿಟಿಕೆ(?! ?ಹೊಡೆ)|\ba pinch of\b/i],
  ['drop', /(ಅಕ್ಷತೆ|ಹೂ|ಬೀಜ|ಪುಡಿ|ಉಪ್ಪು|ಕಾಳು)\S* ?(\S+ )?(ಉದುರಿಸಿ|ಚಿಮುಕಿಸಿ|ಎರಚಿ)|\bsprinkl(e|es|ed|ing)\b/i],
  ['raise', /(ಎರಡೂ |ಎರಡು )?ಕೈ(ಗಳನ್ನು|ಗಳು)? ?(ಮೇಲೆತ್ತಿ|ಮೇಲಕ್ಕೆತ್ತಿ|ಮೇಲಕ್ಕೆ ಎತ್ತಿ|ಮೇಲೆ ಎತ್ತಿ)|ಪ್ರಾರ್ಥಿಸಿ|\bpray(s|ed|ing)?\b/i],
  ['show', /ಸ್ವಾಗತಿಸಿ|ದಾರಿ ?ತೋರಿಸಿ|\bwelcomed\b|showed (\w+ ){0,2}way\b/i],
  ['give', /ಕೈ ?(\S+ )?ಚಾಚಿ|ಅಂಗೈ|ಕೊಟ್ಟ(ನು|ಳು|ರು)|\b(gave|gives|handed|offered) (him|her|them|the \w+|his \w+|her \w+) (a|an|the|some)\b/i]
];
const CARRY: [string, RegExp][] = [
  ['shield', /ಗುರಾಣಿ|\bshields?\b/i], ['pot', /ಬಿಂದಿಗೆ|ಕೊಡ(ದಲ್ಲಿ|ವನ್ನು)? ?(ಹೊತ್ತ|ತುಂಬ)|ನೀರು ?(ತಂದ|ತರಲು|ತರುತ್ತ)|(carr(y|ied|ying)|fetch(ed|ing)?) (the )?water/i],
  ['basket', /ಬುಟ್ಟಿ|\bbaskets?\b/i], ['bricks', /ಇಟ್ಟಿಗೆ|\bbricks?\b/i]
];
/** said of something that did not happen */
const NOT = /(ಮಾಡಲಿಲ್ಲ|ಮಾಡುವುದಿಲ್ಲ|ಮಾಡಬಾರದು|ಬೇಡ ಎಂ|ನಿಲ್ಲಿಸಿದ|ನಿಂತಿತು|did not|didn't|never|stopped)/i;
/** other things that fly */
const THINGS = /ಗಾಳಿಪಟ|ವಿಮಾನ|ಹಕ್ಕಿ|ಪಕ್ಷಿ|ಡ್ರೋನ್|ಹಾರಿತು|ಹಾರಿದವು|\b(kite|plane|birds?|drone|balloon)\b/i;
/** given, but not by hand */
const NO_GIFT = /(ಮಾತು|ಮುತ್ತು|ಭರವಸೆ|ಉತ್ತರ|ಒಪ್ಪಿಗೆ|ಅನುಮತಿ|ಶಿಕ್ಷೆ|ಏಟು|ಬಿಟ್ಟು|ಗಮನ|ಜನ್ಮ|ಸಲಹೆ|ಧೈರ್ಯ)(ಯನ್ನು|ವನ್ನು)? ?ಕೊಟ್ಟ/;
export function toldOf(text: string): Told {
  if (NOT.test(text)) return {}; const found = DO.find(([m, r]) => r.test(text) && !(m === 'soar' && THINGS.test(text)) && !(m === 'give' && NO_GIFT.test(text)))?.[0], move = (/^(lift|tickle|hug)$/.test(found || '') || isGesture(found || '')) && /ಲಿಲ್ಲ|ವುದಿಲ್ಲ|ಬಾರದು/.test(text) ? undefined : found, hold = CARRY.find(([, r]) => r.test(text))?.[0]; if (hold && isGesture(move || '')) return { hold }; /* what is carried is seen, not the empty hand */
  return { move, hold: hold === 'shield' || !move ? hold : move === 'cheer' ? 'sword' : undefined, all: move === 'sword' || move === 'punch' || (/^(cheer|bow|spear|clap|eat|dig|stir|raise|cup|laugh)$/.test(move || '') && /ರು[\s.!।]*$|\b(they|all|everyone|both)\b/i.test(text)) };
}

/** things that the story speaks of and that must be seen: a tree by its name, a young plant that is planted */
export function thingsOf(text: string): string[] {
  const out: string[] = []; if (/(ಗಿಡ|ಸಸಿ)\S* (\S+ ){0,2}(ನೆಟ್ಟ|ನೆಡು|ನೆಡಲು)|\bplant(ed|ing|s) (\w+ ){0,3}(trees?|saplings?)\b/i.test(text)) out.push('sapling');
  const t = ([['palm', /ತೆಂಗಿನ ?ಮರ|\bcoconut (tree|palm)/i], ['neem', /ಬೇವಿನ ?ಮರ|\bneem tree/i], ['peepal', /(ಅಶ್ವತ್ಥ|ಅರಳಿ) ?ಮರ|ಅರಳಿ ?ಕಟ್ಟೆ|\bpeepal/i], ['mango', /ಮಾವಿನ ?(ಹಣ್ಣಿನ ?)?ಮರ|\bmango tree/i], ['tree', /(ದೊಡ್ಡ|ಹಳೆಯ|ಹಳೇ) ?ಮರ|\b(big|old|huge) tree\b/i]] as [string, RegExp][]).find(([, r]) => r.test(text)); if (t) out.push(t[0]); return out;
}

/** words that name the new places */
export const PLACE_WORDS: [string, RegExp][] = [
  ['kailasa', /ಕೈಲಾಸ|\bkailash?a?\b/i], ['heaven', /ವೈಕುಂಠ|ಸ್ವರ್ಗ|ದೇವಲೋಕ|ಇಂದ್ರಲೋಕ|ಅಮರಾವತಿ|ಬ್ರಹ್ಮಲೋಕ|\bheavens?\b|vaikunta/i], ['patala', /ಪಾತಾಳ|ನಾಗಲೋಕ|\bpatala\b|nagaloka/i], ['ashrama', /ಆಶ್ರಮ|ಗುರುಕುಲ|\bashram|hermitage/i],
  ['digital', /ಡಿಜಿಟಲ್ ?(ಲೋಕ|ಜಗತ್ತ|ಪ್ರಪಂಚ)|ಮ್ಯಾಟ್ರಿಕ್ಸ್|(ಕೋಡ್|code) ?(ಲೋಕ|ಮಳೆ)|\bthe matrix\b|digital world|cyber ?(space|world)/i],
  ['lab', /ಲ್ಯಾಬ್|ಪ್ರಯೋಗಾಲಯ|ಪ್ರಯೋಗ ?ಶಾಲೆ|\blab(oratory)?\b/i],
  ['battle', /ಯುದ್[ಧದ] ?ಭೂಮಿ|ರಣರಂಗ|ರಣಭೂಮಿ|ಯುದ್[ಧದ] ?ರಂಗ|battle ?(field|ground)/i], ['fort', /ಕೋಟೆ|\bfort(ress)?\b/i],
  ['wedding', /ಮದುವೆ ?ಮಂಟಪ|ಮದುವೆ ?ಮನೆ|ಕಲ್ಯಾಣ ?ಮಂಟಪ|\bwedding\b/i], ['hospital', /ಆಸ್ಪತ್ರೆ|\bhospital\b/i], ['police', /ಠಾಣೆ|police station/i], ['court', /ನ್ಯಾಯಾಲಯ|ಕೋರ್ಟ್|\bcourt ?(room|house)?\b(?!yard)/i], ['haunted', /ಪಾಳು ?(ಮನೆ|ಬಂಗಲೆ|ಬಿದ್ದ)|ಭೂತ ?ಬಂಗಲೆ|haunted|ruined house/i], ['graveyard', /ಸ್ಮಶಾನ|graveyard|cemetery/i],
  ['workshop', /ಕುಲುಮೆ|ಕಮ್ಮಾರ|ಬಡಗಿ|ಕಾರ್ಯಾಗಾರ|ಕೆಲಸದ ಶಾಲೆ|\b(workshop|smithy|blacksmith|carpenter)\b/i], ['hearth', /ಹಳ್ಳಿ ?ಅಡುಗೆ|ಒಲೆ(ಯ|ಯಲ್ಲಿ|\s)|village kitchen|\bhearth\b/i], ['market', /ಸಂತೆ|ಮಾರುಕಟ್ಟೆ|\bmarket\b|\bbazaar\b/i]
];
/** where a sentence takes the story: a place that it names, or the one that its work needs */
export function placeOf(text: string, now: string): string {
  const named = PLACE_WORDS.find(([, r]) => r.test(text))?.[0]; if (named) return named; const m = toldOf(text).move || '';
  if (/^(bow|spear|sword)$/.test(m) && /ಯುದ್[ಧದ]|ಸೈನ್ಯ|ಸೇನೆ|ಶತ್ರು|\b(war|battle|army|enem)/i.test(text) && ['village', 'field', 'hill', 'market', 'workshop'].includes(now)) return 'battle';
  if (/^(stir|cut|roll)$/.test(m) && ['village', 'home', 'field'].includes(now)) return 'hearth'; if (m === 'dig' && now === 'village') return 'field'; return '';
}
