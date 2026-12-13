import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 12 — "Imagine you're selling pizza… and nobody's buying." Compel-style lead (everyday product, short cover), our content.
// Sources:
//  - Buell, Kim & Tsay (2017), Management Science, "Creating Reciprocal Value Through Operational Transparency": in a
//    cafeteria field experiment, when cooks and customers could see each other, customer-reported quality rose 22.2% and
//    throughput time fell 19.2%.
//  - Buell & Norton (2011), Management Science, "The Labor Illusion": a travel-search site that showed the work it was doing
//    while people waited (each airline being checked) was valued more than one with a plain progress bar; some people even
//    chose to wait longer for the same results.
//  - Prelec & Simester (2001), Marketing Letters, "Always Leave Home Without It": in a sealed-bid auction for the same
//    basketball tickets, MBA students told to pay by credit card bid substantially more than those told to pay cash.

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK12: Slide[] = [
  {shot: 'two', text: "Imagine you're selling pizza… and nobody's buying.", m: 'open', sl: 'flat'},
  {shot: 'sellerDesk', text: 'Okay…', big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'A cafeteria tested it: in one setup, the cooks and customers could see each other. What happened?', card: {opts: [{label: 'kitchen hidden', art: X('HIDDEN')}, {label: 'kitchen in view', art: X('OPEN')}]}},
  {shot: 'seller', text: 'Nothing. Food is food.', big: true, sl: 'flat'},
  {shot: 'mentorSit', text: 'Nope.', big: true, m: 'happy'},
  {shot: 'deskSmall', text: 'People rated the food 22% better. And it came out faster.', m: 'happy', sl: 'wide', card: {opts: [{label: 'kitchen hidden', bad: true, art: X('HIDDEN')}, {label: 'kitchen in view', sub: '+22% quality', good: true, art: X('OPEN', '#FFD60A')}], source: 'BUELL, KIM & TSAY, 2017'}},
  {shot: 'think', text: 'So people want to see the work?', big: true, sl: 'open'},
  {shot: 'mentorSit', text: 'Yes. Even online.', big: true, m: 'happy'},
  {shot: 'deskSmall', text: 'A travel site either showed a plain loading bar, or showed each airline it was checking. Which did people value more?', card: {opts: [{label: 'loading bar', art: X('BAR')}, {label: 'showing the work', art: X('LIVE')}]}},
  {shot: 'seller', text: 'Whatever. Results are results.', big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'The one that showed the work. Some people even chose to wait longer for it.', m: 'happy', sl: 'wide', card: {opts: [{label: 'loading bar', bad: true, art: X('BAR')}, {label: 'showing the work', sub: 'valued more', good: true, art: X('LIVE', '#FFD60A')}], source: 'BUELL & NORTON, 2011'}},
  {shot: 'mentorSit', text: 'So show the dough, the oven, the fire.', big: true, m: 'happy'},
  {shot: 'sellerDesk', text: 'Anything else?', big: true, sl: 'open'},
  {shot: 'deskSmall', text: 'Students bid on the same basketball tickets. Half had to pay cash, half by card. Who bid more?', card: {opts: [{label: 'pay cash', art: X('CASH')}, {label: 'pay by card', art: X('CARD')}]}},
  {shot: 'seller', text: 'Same tickets. Same bids.', big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'The card group bid way more for the exact same tickets.', m: 'happy', sl: 'wide', card: {opts: [{label: 'pay cash', bad: true, art: X('CASH')}, {label: 'pay by card', sub: 'bid way more', good: true, art: X('CARD', '#FFD60A')}], source: 'PRELEC & SIMESTER, 2001'}},
  {shot: 'two', text: 'So: let them see the kitchen, show the work, and take cards.', m: 'happy', sl: 'happy'},
  {shot: 'desk', text: 'Exactly.', big: true, m: 'happy', sl: 'happy'},
  {shot: 'deskSmall', text: 'Know what makes buyers pay more.', cta: 'mind', m: 'happy', sl: 'happy'},
];
