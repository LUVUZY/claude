import {Slide} from '../Slideshow';

// Deck 14 — "Who's the murderer? (The victim: your wallet.)" Our own format: a running-gag mystery. Each scenario is an
// everyday money trap shown on the suspects (round table / lineup); every reveal is the same answer — the businessman
// (yellow tie) — with a one-line explanation of the tactic. No statistics; the tactics are common, well-known pricing and
// retail practices described in plain words.

const S = (n: number, text: string, shot: 'table' | 'lineup'): Slide => ({shot, text: `Scenario ${n}: ${text}`, sub: 'Who did it?', cr: 'wide', sl: 'open'});
const R = (sub: string, shot: Slide['shot'], sl: 'flat' | 'happy' = 'flat'): Slide => ({shot, text: 'The businessman.', big: true, sub, sl, stamp: 'GUILTY', stampTop: 1130});

export const DECK14: Slide[] = [
  {shot: 'table', text: "Who's the murderer?", big: true, sub: 'The victim: your wallet. 10 scenarios.', cr: 'open', sl: 'open'},
  S(1, 'You went in for milk. You left with $60 of stuff.', 'table'),
  R('He put the milk all the way in the back.', 'interro'),
  S(2, 'Your "free trial" turned into a $15 charge.', 'lineup'),
  R("He knew you'd forget to cancel.", 'phone', 'happy'),
  S(3, '$9.99 felt like $9.', 'table'),
  R('He knows you only read the first number.', 'present'),
  S(4, 'You bought the large popcorn. It was "only 50¢ more."', 'lineup'),
  R('He priced the medium so the large looked like a steal.', 'sellerDesk', 'happy'),
  S(5, 'You "saved" 40% on a jacket you didn\'t need.', 'table'),
  R('He showed you a bigger "before" price first.', 'counter'),
  S(6, 'You bought it because there were "only 2 left."', 'lineup'),
  R('He knows rare feels valuable.', 'shrug', 'happy'),
  S(7, 'The hotel was $89 a night. Then came the fees.', 'table'),
  R('He showed you the small number first.', 'interro', 'happy'),
  S(8, 'You added a $12 thing just to get free shipping.', 'lineup'),
  R('He set the free shipping line just above your cart.', 'think'),
  S(9, "The game was free. You've spent $50 on skins.", 'table'),
  R('He made the first step free.', 'phone'),
  S(10, 'You signed up because "everyone\'s using it."', 'lineup'),
  R('He knows you follow the crowd.', 'present', 'happy'),
  {shot: 'lineup', text: 'Every. Single. Time.', big: true, cr: 'flat', sl: 'happy'},
  {shot: 'small', text: 'Learn his tricks before he uses them on you.', cta: 'mind', m: 'happy', sl: 'happy'},
];
