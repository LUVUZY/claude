import React from 'react';
import {Pack, Slide, Tier} from '../Slideshow';

// Deck 07 — lead borrowed from @compel.marketing's 75.6K-view post: "Imagine you're selling a $30 bag… and nobody's
// buying." Format: one principle per slide, a ✕/✓ example card under it. The principles, examples and sources are ours.
// Example copy on the cards is illustrative (what a seller could write), not a claim about real sales.
// Sources behind the principles:
//  - Langer, Blank & Chanowitz (1978): giving a reason ("because…") raised compliance from 60% to 93–94% (small request).
//  - Simonson (1989): adding a third option pulls choices toward the middle (compromise effect).
//  - Shampanier, Mazar & Ariely (2007): a free option draws far more choices than a slightly cheaper paid one.
//  - Goldstein, Cialdini & Griskevicius (2008): "most guests do this" beat a generic appeal (44% vs 35%).
//  - Worchel, Lee & Adewole (1975): cookies from a near-empty jar were rated more desirable.
//  - Anderson & Simester (2003): the same dress sold more at $39 than at $34 or $44.
//  - Kahneman & Tversky (1979): losses weigh more than equal gains.
//  - Iyengar & Lepper (2000): 6 jams → 30% bought, 24 jams → 3% bought.

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK07: Slide[] = [
  {shot: 'two', text: "Imagine you're selling a $30 bag… and nobody's buying.", m: 'open', sl: 'flat'},
  {shot: 'seller', text: 'Okay…', big: true, sl: 'flat'},
  {shot: 'small', text: "People don't buy the bag. They buy who they become with it.", m: 'happy', sl: 'open', card: {opts: [{label: '"Genuine leather, 3 pockets"', bad: true, art: X('3\nPOCKETS')}, {label: '"The bag people ask you about"', good: true, art: X('ASK\nABOUT IT', '#FFD60A')}]}},
  {shot: 'small', text: 'Give them a reason. Any reason.', m: 'happy', sl: 'wide', card: {opts: [{label: '"Buy our bag"', sub: '60% said yes', bad: true, art: X('BUY\nIT')}, {label: '"…because it fits a 15-inch laptop"', sub: '93–94% said yes', good: true, art: X('BECAUSE', '#FFD60A')}], source: 'LANGER ET AL., 1978'}},
  {shot: 'deskSmall', text: 'Three options beat two. The middle one sells.', m: 'happy', sl: 'open', card: {opts: [{label: 'small or large', bad: true, art: <div style={{display: 'flex', gap: 10}}><Tier price="$20" /><Tier price="$40" /></div>}, {label: 'small, medium, large', good: true, art: <div style={{display: 'flex', gap: 8}}><Tier price="$20" /><Tier price="$30" hi /><Tier price="$45" /></div>}], source: 'SIMONSON, 1989'}},
  {shot: 'small', text: 'Free beats cheap. Every time.', m: 'happy', sl: 'happy', card: {opts: [{label: '"$5 off"', bad: true, art: X('$5\nOFF')}, {label: '"Free pouch included"', good: true, art: X('FREE\nPOUCH', '#FFD60A')}], source: 'SHAMPANIER ET AL., 2007'}},
  {shot: 'mentor', text: 'People copy people.', big: true, m: 'happy'},
  {shot: 'small', text: 'Show them what other people pick.', m: 'happy', sl: 'open', card: {opts: [{label: '"Best quality bag"', bad: true, art: X('BEST\nQUALITY')}, {label: '"Our most-picked bag"', good: true, art: X('MOST\nPICKED', '#FFD60A')}], source: 'GOLDSTEIN ET AL., 2008'}},
  {shot: 'deskSmall', text: 'Make it feel rare.', m: 'happy', sl: 'wide', card: {opts: [{label: '"In stock"', bad: true, art: X('IN\nSTOCK')}, {label: '"Small batch. Back next month."', good: true, art: X('SMALL\nBATCH', '#FFD60A')}], source: 'WORCHEL ET AL., 1975'}},
  {shot: 'small', text: 'End the price in 9.', m: 'happy', sl: 'happy', card: {opts: [{label: '$30', bad: true, art: X('$30')}, {label: '$29', good: true, art: X('$29', '#FFD60A')}], source: 'ANDERSON & SIMESTER, 2003'}},
  {shot: 'think', text: 'So sell what they lose without it?', big: true, sl: 'open'},
  {shot: 'small', text: 'Exactly. Losing hurts more than winning feels good.', m: 'happy', sl: 'wide', card: {opts: [{label: '"Stay organized"', bad: true, art: X('STAY\nORGANIZED')}, {label: '"Stop losing your keys"', good: true, art: X('STOP\nLOSING', '#FFD60A')}], source: 'KAHNEMAN & TVERSKY, 1979'}},
  {shot: 'small', text: 'And show fewer colours, not more.', m: 'happy', sl: 'open', card: {opts: [{label: '24 colours', sub: '3% bought (jam study)', bad: true, art: X('24')}, {label: '6 colours', sub: '30% bought (jam study)', good: true, art: X('6', '#FFD60A')}], source: 'IYENGAR & LEPPER, 2000'}},
  {shot: 'two', text: "So I don't need a better bag. I need a better pitch.", m: 'happy', sl: 'happy'},
  {shot: 'small', text: 'Learn what makes buyers say yes.', cta: 'mind', m: 'happy', sl: 'happy'},
];
