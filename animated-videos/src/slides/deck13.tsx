import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 13 — "Imagine you're selling sneakers… and nobody's buying." First deck on the Dec 13 pose library, written for
// skimmers: one short spoken line per slide, one idea per slide, plain words, a different pose on almost every slide.
// Sources:
//  - Wolf, Arkes & Muhanna (2008), Judgment and Decision Making, "The power of touch": people who held a mug longer bid
//    more for it ($3.91 vs $2.44 in the open auction).
//  - Ariely, Loewenstein & Prelec (2003), Quarterly Journal of Economics, "Coherent arbitrariness": after writing down the
//    last two digits of their social security number, people with high numbers valued the same items far more — top
//    quintile valuations typically about three times the bottom quintile's.
//  - Gourville (1998), Journal of Consumer Research, "Pennies-a-Day": reframing a cost as a small daily amount makes people
//    more willing to pay. ($120 ÷ 365 ≈ 33¢ is plain arithmetic.)

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK13: Slide[] = [
  {shot: 'counter', text: "Imagine you're selling sneakers… and nobody's buying.", sl: 'flat'},
  {shot: 'stress', text: "I don't get it. They're good shoes.", big: true, sl: 'flat'},
  {shot: 'walk', text: 'Let me ask you something.', big: true, m: 'open', sl: 'open'},
  {shot: 'point', text: 'Do people get to hold them?', big: true, m: 'open'},
  {shot: 'shrug', text: 'Not really. They just look.', big: true, sl: 'flat'},
  {shot: 'whisper', text: 'Put the shoe in their hands.', big: true, m: 'happy', sl: 'wide'},
  {shot: 'deskSmall', text: 'People who held a mug longer paid more for it.', m: 'happy', sl: 'wide', card: {opts: [{label: 'held it briefly', sub: '$2.44', bad: true, art: X('MUG')}, {label: 'held it longer', sub: '$3.91', good: true, art: X('MUG', '#FFD60A')}], source: 'WOLF, ARKES & MUHANNA, 2008'}},
  {shot: 'present', text: 'So once it’s in their hands…', big: true, sl: 'open'},
  {shot: 'mentorSit', text: 'It starts to feel like theirs.', big: true, m: 'happy'},
  {shot: 'phone', text: 'Okay. But $120 scares people.', big: true, sl: 'flat'},
  {shot: 'point', text: "Then don't say $120.", big: true, m: 'happy'},
  {shot: 'shrug', text: 'What do I say?', big: true, sl: 'wide'},
  {shot: 'walkSmall', text: 'Say "33¢ a day for a year." Same money. Feels tiny.', m: 'happy', sl: 'happy', card: {opts: [{label: 'one big number', bad: true, art: X('$120')}, {label: 'per day', sub: 'feels cheaper', good: true, art: X('33¢\n/ DAY', '#FFD60A')}], source: 'GOURVILLE, 1998'}},
  {shot: 'argue', text: "Isn't that a trick?", big: true, m: 'flat', sl: 'open'},
  {shot: 'mentorSit', text: "It's just math. 120 ÷ 365.", big: true, m: 'happy'},
  {shot: 'think', text: 'Anything else?', big: true, sl: 'open'},
  {shot: 'point', text: 'Show the expensive pair first.', big: true, m: 'open'},
  {shot: 'counterSmall', text: 'People who saw a big number first paid up to 3x more for the same things.', m: 'happy', sl: 'wide', card: {opts: [{label: 'saw a small number', bad: true, art: X('12')}, {label: 'saw a big number', sub: 'up to 3x more', good: true, art: X('89', '#FFD60A')}], source: 'ARIELY ET AL., 2003'}},
  {shot: 'present', text: 'So next to a $250 pair, $120 looks normal.', big: true, sl: 'happy'},
  {shot: 'two', text: 'Let them hold it. Price it per day. Show the big one first.', m: 'happy', sl: 'happy'},
  {shot: 'deal', text: 'Exactly.', big: true, m: 'happy', sl: 'happy'},
  {shot: 'small', text: 'Know what makes buyers say yes.', cta: 'mind', m: 'happy', sl: 'happy'},
];
