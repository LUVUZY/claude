import React from 'react';
import {Pack, Slide} from '../Slideshow';
import {Stamps} from './deck05';

// Deck 09 — "Imagine you own a café… and people only come once." (Inside the Buyers Mind) Compel-style lead, our content.
// Sources:
//  - Kivetz, Urminsky & Zheng (2006), J. Marketing Research, "The Goal-Gradient Hypothesis Resurrected": a café's
//    buy-10-get-1-free card — time between coffee purchases fell by about 20% from the first stamp to the last; a 12-stamp
//    card with 2 bonus stamps pre-filled was finished faster than a plain 10-stamp card.
//  - Yang, Kimes & Sessarego (2009), Cornell Center for Hospitality Research, "$ or Dollars": guests given numeral-only
//    menu prices spent significantly more than those whose prices had a dollar sign or were written out.
//  - Strohmetz, Rind, Fisher & Lynn (2002), J. Applied Social Psychology, "Sweetening the Till": diners who got a small
//    candy with the check tipped more than diners who got none.

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK09: Slide[] = [
  {shot: 'desk', text: "Imagine you own a café… and people only come once.", m: 'open', sl: 'flat'},
  {shot: 'sellerDesk', text: 'Okay…', big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'A café gives out "buy 10, get 1 free" cards. When do people come back fastest?', card: {opts: [{label: 'stamp 1', art: <Stamps slots={10} done={1} />}, {label: 'stamp 9', art: <Stamps slots={10} done={9} />}]}},
  {shot: 'sellerDesk', text: "At the start. They're excited.", big: true, sl: 'happy'},
  {shot: 'mentorSit', text: 'Nope.', big: true, m: 'happy'},
  {shot: 'deskSmall', text: 'The closer they got to the free coffee, the faster they came back. About 20% faster.', m: 'happy', sl: 'wide', card: {opts: [{label: 'stamp 1', sub: 'slower', bad: true, art: <Stamps slots={10} done={1} />}, {label: 'stamp 9', sub: '~20% faster', good: true, art: <Stamps slots={10} done={9} hi />}], source: 'KIVETZ ET AL., 2006'}},
  {shot: 'think', text: 'So how do I make them feel close?', big: true, sl: 'open'},
  {shot: 'mentorSit', text: 'Start the card with 2 stamps already filled.', big: true, m: 'happy'},
  {shot: 'small', text: 'Same study: a 12-stamp card with 2 free stamps got finished faster than a plain 10-stamp card.', m: 'happy', sl: 'wide', card: {opts: [{label: '10 stamps, none filled', bad: true, art: <Stamps slots={10} done={0} />}, {label: '12 stamps, 2 on us', sub: 'finished faster', good: true, art: <Stamps slots={12} done={2} hi />}], source: 'KIVETZ ET AL., 2006'}},
  {shot: 'sellerDesk', text: 'What about the menu?', big: true, sl: 'open'},
  {shot: 'deskSmall', text: 'A restaurant tested two menus. One said "$12.00". The other just said "12". Which made people spend more?', card: {opts: [{label: 'with a $', art: X('$12.00')}, {label: 'no $', art: X('12')}]}},
  {shot: 'seller', text: "Neither. It's the same price.", big: true, sl: 'flat'},
  {shot: 'deskSmall', text: 'Guests with no dollar signs spent more.', m: 'happy', sl: 'wide', card: {opts: [{label: '"$12.00"', bad: true, art: X('$12.00')}, {label: '"12"', sub: 'spent more', good: true, art: X('12', '#FFD60A')}], source: 'YANG, KIMES & SESSAREGO, 2009'}},
  {shot: 'mentorSit', text: 'And give a little something with the bill.', big: true, m: 'happy'},
  {shot: 'small', text: 'Servers who left a candy with the check got bigger tips.', m: 'happy', sl: 'open', card: {opts: [{label: 'just the bill', bad: true, art: X('BILL')}, {label: 'bill + a candy', sub: 'bigger tips', good: true, art: X('BILL +\nCANDY', '#FFD60A')}], source: 'STROHMETZ ET AL., 2002'}},
  {shot: 'think', text: 'Why would a candy matter?', big: true, sl: 'open'},
  {shot: 'mentor', text: 'A small gift makes people want to give something back.', big: true, m: 'happy'},
  {shot: 'two', text: 'So I need a head-start card, a calmer menu and a small gift.', m: 'happy', sl: 'happy'},
  {shot: 'desk', text: 'Exactly.', big: true, m: 'happy', sl: 'happy'},
  {shot: 'deskSmall', text: 'Know what makes buyers come back.', cta: 'mind', m: 'happy', sl: 'happy'},
];
