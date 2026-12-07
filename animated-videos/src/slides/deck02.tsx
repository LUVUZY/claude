import React from 'react';
import {Pack, Slide, Tier} from '../Slideshow';

// Deck 02 — "Imagine you're selling a $30 candle… and nobody's buying." (Inside the Buyers Mind)
// Sources:
//  - Ariely, Predictably Irrational (2008): Economist offer test with 100 MIT students. Web $59 / print $125 / print+web $125:
//    84% chose print+web. Without the print-only decoy: 68% chose web only, 32% print+web.
//  - Anderson & Simester (2003), Quantitative Marketing and Economics: the same dress sold more at $39 than at $34 or $44.
//  - Goldstein, Cialdini & Griskevicius (2008), J. Consumer Research: "most guests reuse their towels" card → 44% reuse
//    vs 35% with the standard environmental card.
export const DECK02: Slide[] = [
  {text: "Imagine you're selling a $30 candle… and nobody's buying.", m: 'open', sl: 'flat'},
  {text: 'Okay…', big: true, shot: 'seller', sl: 'flat'},
  {text: 'Online only: $59. Print only: $125. Print + online: $125. Which do you pick?', card: {opts: [{label: 'online', art: <Tier price="$59" />}, {label: 'print', art: <Tier price="$125" />}, {label: 'both', art: <Tier price="$125" />}]}},
  {text: 'Both. Obviously.', big: true, shot: 'seller', sl: 'happy'},
  {text: 'Why?', big: true, shot: 'mentor', m: 'flat'},
  {text: "Print alone costs the same. Online's basically free.", big: true, shot: 'seller', sl: 'open'},
  {text: 'Nobody bought print only. But removing it changed everything.', m: 'happy', sl: 'wide', card: {title: 'with the useless option', opts: [{label: 'online', sub: '16%', art: <Tier price="$59" />}, {label: 'print', sub: '0%', art: <Tier price="$125" />}, {label: 'both', sub: '84%', good: true, art: <Tier price="$125" hi />}], source: 'ARIELY, 2008'}},
  {text: 'Without it, most people picked the cheap one.', m: 'open', sl: 'wide', card: {title: 'without it', opts: [{label: 'online', sub: '68%', art: <Tier price="$59" hi />}, {label: 'both', sub: '32%', art: <Tier price="$125" />}], source: 'ARIELY, 2008'}},
  {text: "That's the decoy effect. One option exists to sell the other.", m: 'happy', sl: 'open'},
  {text: 'What else?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Same dress. $34, $39 or $44. Which price sold the most?', card: {opts: [{label: '$34', art: <Pack text="$34" color="#FFFFFF" />}, {label: '$39', art: <Pack text="$39" color="#FFFFFF" />}, {label: '$44', art: <Pack text="$44" color="#FFFFFF" />}]}},
  {text: '$34. The cheapest.', big: true, shot: 'seller', sl: 'open'},
  {text: 'Nope.', big: true, shot: 'mentor', m: 'happy'},
  {text: '$39 outsold both. Even the cheaper one.', m: 'happy', sl: 'wide', card: {opts: [{label: '$34', bad: true, art: <Pack text="$34" color="#FFFFFF" />}, {label: '$39', good: true, art: <Pack text="$39" color="#FFD60A" />}, {label: '$44', bad: true, art: <Pack text="$44" color="#FFFFFF" />}], source: 'ANDERSON & SIMESTER, 2003'}},
  {text: "Prices ending in 9 feel like a deal. That's charm pricing.", m: 'happy', sl: 'open'},
  {text: 'And the last one?', big: true, shot: 'seller', sl: 'open'},
  {text: 'A hotel wants you to reuse your towel. Which card works better?', card: {opts: [{label: '"Help save the planet"', art: <Pack text={"PLANET"} color="#BDE3C7" />}, {label: '"Most guests in this room reuse their towels"', art: <Pack text={"MOST\nGUESTS"} color="#BFD0FF" />}]}},
  {text: 'Save the planet?', big: true, shot: 'seller', sl: 'open'},
  {text: '"Most guests do it" won. 44% vs 35%.', m: 'happy', sl: 'wide', card: {opts: [{label: 'save the planet', sub: '35% reused', bad: true, art: <Pack text={"PLANET"} color="#BDE3C7" />}, {label: 'most guests do it', sub: '44% reused', good: true, art: <Pack text={"MOST\nGUESTS"} color="#BFD0FF" />}], source: 'GOLDSTEIN ET AL., 2008'}},
  {text: "People copy people. That's social proof.", big: true, m: 'happy', sl: 'open'},
  {text: 'So I never changed the candle. I changed what the buyer saw next to it.', m: 'happy', sl: 'happy'},
  {text: 'See what your buyer sees.', cta: 'mind', m: 'happy', sl: 'happy'},
];
