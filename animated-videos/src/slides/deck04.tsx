import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 04 — "Imagine you're selling a $200 coaching call… and nobody's booking." (Inside the Buyers Mind)
// Sources:
//  - Iyengar & Lepper (2000), J. Personality & Social Psychology: 24 jams → 60% stopped, 3% bought;
//    6 jams → 40% stopped, 30% bought.
//  - Tversky & Kahneman (1974), Science: after a wheel landed on 10 or 65, median estimates of African UN members were 25% vs 45%.
//  - Langer, Blank & Chanowitz (1978), J. Personality & Social Psychology: asking to cut the copier line: no reason 60%,
//    "because I have to make copies" 93%, a real reason 94%.
export const DECK04: Slide[] = [
  {text: "Imagine you're selling a $200 coaching call… and nobody's booking.", m: 'open', sl: 'flat'},
  {text: 'Okay…', big: true, shot: 'seller', sl: 'flat'},
  {text: 'A shop shows 24 jams. Another shows 6. Where do more people buy?', card: {opts: [{label: '24 jams', art: <Pack text={"24\nJAMS"} color="#F7B7A3" />}, {label: '6 jams', art: <Pack text={"6\nJAMS"} color="#F7B7A3" />}]}},
  {text: '24. More choice.', big: true, shot: 'seller', sl: 'happy'},
  {text: 'Nope.', big: true, shot: 'mentor', m: 'happy'},
  {text: '24 jams: 3% bought. 6 jams: 30% bought.', m: 'happy', sl: 'wide', card: {opts: [{label: '24 jams', sub: '3% bought', bad: true, art: <Pack text={"24\nJAMS"} color="#F7B7A3" />}, {label: '6 jams', sub: '30% bought', good: true, art: <Pack text={"6\nJAMS"} color="#F7B7A3" />}], source: 'IYENGAR & LEPPER, 2000'}},
  {text: 'Too many options and people buy nothing.', big: true, m: 'happy', sl: 'open'},
  {text: 'So I should sell fewer packages?', big: true, shot: 'seller', sl: 'flat'},
  {text: 'Fewer, clearer. What else?', big: true, shot: 'mentor', m: 'happy'},
  {text: 'A random wheel lands on 10 for one group, 65 for another. Then both guess the same answer.', card: {opts: [{label: 'wheel says 10', art: <Pack text="10" color="#FFFFFF" />}, {label: 'wheel says 65', art: <Pack text="65" color="#FFFFFF" />}]}},
  {text: 'The wheel is random. It shouldn\'t matter.', big: true, shot: 'seller', sl: 'open'},
  {text: 'It did. Guesses were 25 vs 45.', m: 'happy', sl: 'wide', card: {opts: [{label: 'after 10', sub: 'guessed 25', art: <Pack text="10 → 25" color="#FFFFFF" />}, {label: 'after 65', sub: 'guessed 45', good: true, art: <Pack text="65 → 45" color="#FFD60A" />}], source: 'TVERSKY & KAHNEMAN, 1974'}},
  {text: 'The first number they see sticks. Show the $1,000 result before the $200 price.', m: 'happy', sl: 'open'},
  {text: 'And the last one?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Someone asks to skip the copier line. Which line works?', card: {opts: [{label: '"Can I go first?"', art: <Pack text={"COPY\nLINE"} color="#FFFFFF" />}, {label: '"Can I go first, because I have to make copies?"', art: <Pack text={"COPY\nLINE"} color="#FFFFFF" />}]}},
  {text: 'The second one is a terrible reason.', big: true, shot: 'seller', sl: 'flat'},
  {text: "Didn't matter. 60% said yes without a reason. 93% said yes with \"because\".", m: 'happy', sl: 'wide', card: {opts: [{label: 'no reason', sub: '60% yes', bad: true, art: <Pack text={"COPY\nLINE"} color="#FFFFFF" />}, {label: '"because…"', sub: '93% yes', good: true, art: <Pack text={"COPY\nLINE"} color="#FFD60A" />}], source: 'LANGER ET AL., 1978'}},
  {text: 'Give buyers a reason. Any reason.', big: true, m: 'happy', sl: 'open'},
  {text: 'So my call was fine. I gave them too much to pick from, no anchor and no reason.', m: 'happy', sl: 'happy'},
  {text: 'Know what your buyer is thinking.', cta: 'mind', m: 'happy', sl: 'happy'},
];
