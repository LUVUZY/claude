import {Slide} from '../Slideshow';

// Deck 14 — "Who's the murderer? The victim: your wallet." Our own running-gag format. Every case points at an obvious
// coloured-tie suspect; every reveal is the businessman (yellow tie) with a joke business reason. One new scene per case
// and a different businessman pose per reveal — no picture is used twice. Plain layout: text on top, art below,
// nothing laid over the art. No statistics.

type Sh = Slide['shot'];
const Case = (n: number, text: string, shot: Sh, cr: 'wide' | 'happy' | 'flat' = 'wide'): Slide => ({shot, text: `Case ${n}: ${text}`, big: true, cr});
const It = (sub: string, shot: Sh, sl: 'flat' | 'happy' = 'flat'): Slide => ({shot, text: 'It was the businessman.', big: true, sub, sl});

export const DECK14: Slide[] = [
  {shot: 'table', text: "Who's the murderer?", big: true, sub: 'The victim: your wallet.', cr: 'open', sl: 'open'},
  Case(1, 'Red was holding the knife.', 'caseRed'),
  It('He sold Red the knife. Then the knife block. Then the warranty.', 'present', 'happy'),
  Case(2, 'Blue was caught on camera.', 'caseBlue', 'happy'),
  It('He sold the cameras. $9.99 a month. Forever.', 'interro'),
  Case(3, 'Green ran from the scene.', 'caseGreen'),
  It('Green was running to his "today only" sale.', 'smug'),
  Case(4, "Purple was holding the victim's wallet.", 'casePurple'),
  It("He's the one who emptied it.", 'sellerDesk', 'happy'),
  Case(5, 'Orange had no alibi.', 'caseOrange'),
  It('Orange was stuck in his checkout line. Buying gum.', 'counter', 'happy'),
  Case(6, 'Pink confessed.', 'casePink', 'flat'),
  It('He told Pink "everyone\'s doing it."', 'shrug', 'happy'),
  Case(7, 'Nobody was in the room.', 'caseRoom'),
  It('He was there. In the fine print.', 'think'),
  Case(8, 'The victim was home alone.', 'caseVictim', 'flat'),
  It('One-click checkout. At 2 a.m.', 'phone', 'happy'),
  {shot: 'lineup', text: 'Every. Single. Time.', big: true, cr: 'flat', sl: 'happy'},
  {shot: 'small', text: 'Learn his tricks before he uses them on you.', cta: 'mind', m: 'happy', sl: 'happy'},
];
