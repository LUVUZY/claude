import React from 'react';
import {Jar, Pack, Slide, Tier} from '../Slideshow';

// Deck 10 — numbered-list style (the other compel format). "Imagine you're selling a $24 candle… and nobody's buying."
// (Fix Your Product). Example copy on cards is illustrative, not a claim about real sales.
// Sources:
//  1. Levin & Gaeth (1988), J. Consumer Research: "75% lean" beef rated better than the same beef labelled "25% fat".
//  2. Plassmann, O'Doherty, Shiv & Rangel (2008), PNAS: the same wine was rated better when labelled $90 than $10.
//  3. Ariely, Predictably Irrational (2008): the Economist decoy offer.
//  4. Worchel, Lee & Adewole (1975): cookies from a jar of 2 were rated more desirable than from a jar of 10.
//  5. Anderson & Simester (2003), Quantitative Marketing & Economics: a dress sold more at $39 than at $34 or $44.
//  6. Norton, Mochon & Ariely (2012), J. Consumer Psychology: people valued IKEA boxes they built themselves 63% more.
//  7. Strohmetz, Rind, Fisher & Lynn (2002), J. Applied Social Psychology: a small candy with the bill → bigger tips.
//  8. Goldstein, Cialdini & Griskevicius (2008), J. Consumer Research: "most guests reuse towels" beat a generic appeal.

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK10: Slide[] = [
  {shot: 'two', text: "Imagine you're selling a $24 candle… and nobody's buying.", m: 'open', sl: 'flat'},
  {shot: 'seller', text: 'Okay…', big: true, sl: 'flat'},
  {shot: 'small', big: true, text: '1. The Framing Effect', sub: 'Same fact, nicer words. People buy the nicer words.', m: 'happy', sl: 'open', card: {opts: [{label: '"Burns out after 40 hours"', bad: true, art: X('BURNS\nOUT')}, {label: '"40 hours of glow"', good: true, art: X('40 HRS\nGLOW', '#FFD60A')}], source: 'LEVIN & GAETH, 1988'}},
  {shot: 'deskSmall', big: true, text: '2. The Price-Quality Effect', sub: 'People enjoy the same thing more when it costs more.', m: 'happy', sl: 'wide', card: {opts: [{label: 'same wine, "$10"', bad: true, art: X('$10')}, {label: 'same wine, "$90"', sub: 'rated better', good: true, art: X('$90', '#FFD60A')}], source: 'PLASSMANN ET AL., 2008'}},
  {shot: 'think', text: 'So a cheap candle can feel like a worse candle?', big: true, sl: 'open'},
  {shot: 'mentor', text: 'Exactly. Cheap can look like a warning.', big: true, m: 'happy'},
  {shot: 'small', big: true, text: '3. The Decoy Effect', sub: 'A size nobody wants makes the one you want look smart.', m: 'happy', sl: 'open', card: {opts: [{label: 'small or large', bad: true, art: <div style={{display: 'flex', gap: 10}}><Tier price="$12" /><Tier price="$24" /></div>}, {label: 'add a $22 medium', good: true, art: <div style={{display: 'flex', gap: 8}}><Tier price="$12" /><Tier price="$22" /><Tier price="$24" hi /></div>}], source: 'ARIELY, 2008'}},
  {shot: 'deskSmall', big: true, text: '4. The Scarcity Effect', sub: 'Fewer left makes the same thing feel more wanted.', m: 'happy', sl: 'wide', card: {opts: [{label: '"Always in stock"', bad: true, art: <Jar n={10} />}, {label: '"Last few from this batch"', good: true, art: <Jar n={2} />}], source: 'WORCHEL ET AL., 1975'}},
  {shot: 'small', big: true, text: '5. The Charm Price', sub: 'A price ending in 9 can outsell a lower one.', m: 'happy', sl: 'happy', card: {opts: [{label: '$25', bad: true, art: X('$25')}, {label: '$29', good: true, art: X('$29', '#FFD60A')}], source: 'ANDERSON & SIMESTER, 2003'}},
  {shot: 'mentorSit', text: 'And let them make it theirs.', big: true, m: 'happy'},
  {shot: 'deskSmall', big: true, text: '6. The IKEA Effect', sub: 'People value what they helped make.', m: 'happy', sl: 'open', card: {opts: [{label: '"Lavender candle"', bad: true, art: X('READY\nMADE')}, {label: '"Pick your two scents"', good: true, art: X('PICK\nYOURS', '#FFD60A')}], source: 'NORTON ET AL., 2012'}},
  {shot: 'small', big: true, text: '7. Reciprocity', sub: 'A small gift makes people want to give back.', m: 'happy', sl: 'happy', card: {opts: [{label: 'just the candle', bad: true, art: X('CANDLE')}, {label: 'candle + free matches', good: true, art: X('+ FREE\nMATCHES', '#FFD60A')}], source: 'STROHMETZ ET AL., 2002'}},
  {shot: 'small', big: true, text: '8. Social Proof', sub: 'People copy what other people pick.', m: 'happy', sl: 'wide', card: {opts: [{label: '"Hand-poured soy wax"', bad: true, art: X('SOY\nWAX')}, {label: '"Our most-picked scent"', good: true, art: X('MOST\nPICKED', '#FFD60A')}], source: 'GOLDSTEIN ET AL., 2008'}},
  {shot: 'two', text: "So I don't need a better candle. I need a better offer.", m: 'happy', sl: 'happy'},
  {shot: 'small', text: 'Fix your offer before you fix your ads.', cta: 'fix', m: 'happy', sl: 'happy'},
];
