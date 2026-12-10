import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 11 — "Imagine you're selling lemonade… and nobody's buying." Compel-style lead (everyday product, short cover), our content.
// Sources:
//  - Thaler (1985), Marketing Science, "Mental Accounting and Consumer Choice": the same beer on a beach — median
//    reported willingness to pay $2.65 if bought from a fancy resort hotel vs $1.50 from a small run-down grocery store.
//  - Cai, Chen & Fang (2009), American Economic Review, "Observational Learning": restaurant tables shown a placard of the
//    top 5 most popular dishes → demand for those dishes rose 13–20%.
//  - Atalay, Bodur & Rasolofoarison (2012), J. Consumer Research, "Shining in the Center": products in the horizontal
//    center get more attention right before the choice and are chosen more often.

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK11: Slide[] = [
  {shot: 'two', text: "Imagine you're selling lemonade… and nobody's buying.", m: 'open', sl: 'flat'},
  {shot: 'sellerDesk', text: 'Okay…', big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'Same cold beer. One from a fancy hotel, one from a run-down store. How much would people pay?', card: {opts: [{label: 'fancy hotel', art: X('HOTEL')}, {label: 'run-down store', art: X('STORE')}]}},
  {shot: 'seller', text: "The same. It's the same beer.", big: true, sl: 'flat'},
  {shot: 'mentorSit', text: 'Nope.', big: true, m: 'happy'},
  {shot: 'deskSmall', text: 'People said $2.65 from the fancy hotel. Only $1.50 from the run-down store.', m: 'happy', sl: 'wide', card: {opts: [{label: 'run-down store', sub: '$1.50', bad: true, art: X('STORE')}, {label: 'fancy hotel', sub: '$2.65', good: true, art: X('HOTEL', '#FFD60A')}], source: 'THALER, 1985'}},
  {shot: 'think', text: 'So my stand looks cheap?', big: true, sl: 'open'},
  {shot: 'mentorSit', text: 'Make it look like the nice place. Same lemonade, better price.', big: true, m: 'happy'},
  {shot: 'deskSmall', text: 'A restaurant put a card on some tables naming its 5 most popular dishes. What happened?', card: {opts: [{label: 'no card', art: X('MENU')}, {label: '"top 5" card', art: X('TOP 5')}]}},
  {shot: 'seller', text: 'Nothing. People order what they want.', big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'Those dishes sold 13 to 20% more.', m: 'happy', sl: 'wide', card: {opts: [{label: 'no card', bad: true, art: X('MENU')}, {label: '"top 5" card', sub: '+13–20%', good: true, art: X('TOP 5', '#FFD60A')}], source: 'CAI, CHEN & FANG, 2009'}},
  {shot: 'mentorSit', text: 'So put "most popular" on your best cup.', big: true, m: 'happy'},
  {shot: 'think', text: 'Where do I put it?', big: true, sl: 'open'},
  {shot: 'deskSmall', text: 'In the middle. Products in the center get the last look before people choose, and get picked more.', m: 'happy', sl: 'wide', card: {opts: [{label: 'on the end', bad: true, art: X('CUP')}, {label: 'in the middle', sub: 'picked more', good: true, art: X('CUP', '#FFD60A')}], source: 'ATALAY ET AL., 2012'}},
  {shot: 'two', text: 'So: a nicer stand, a "most popular" sign and my best cup in the middle.', m: 'happy', sl: 'happy'},
  {shot: 'desk', text: 'Exactly.', big: true, m: 'happy', sl: 'happy'},
  {shot: 'deskSmall', text: 'Know what makes buyers say yes.', cta: 'mind', m: 'happy', sl: 'happy'},
];
