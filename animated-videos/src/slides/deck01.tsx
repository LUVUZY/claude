import React from 'react';
import {Jar, Pack, Slide, Tier} from '../Slideshow';

// Deck 01 — "Imagine you're selling a $49 course… and nobody's buying." (Inside the Buyers Mind Toolkit)
// Sources (all real, checked):
//  - Levin & Gaeth (1988), J. Consumer Research: ground beef labelled "75% lean" rated better tasting, less greasy and
//    higher quality than the same beef labelled "25% fat".
//  - Simonson (1989), J. Consumer Research: adding options so one becomes the middle choice raises its share (compromise effect).
//  - Worchel, Lee & Adewole (1975), J. Personality & Social Psychology: cookies from a jar with 2 were rated more
//    desirable than identical cookies from a jar with 10.
export const DECK01: Slide[] = [
  {text: "Imagine you're selling a $49 course… and nobody's buying.", m: 'open', sl: 'flat'},
  {text: 'Okay…', big: true, shot: 'seller', sl: 'flat'},
  {text: 'One label says "75% lean." One says "25% fat." Which do you buy?', m: 'open', sl: 'open', card: {opts: [{label: '75% lean', art: <Pack text={'75%\nLEAN'} />}, {label: '25% fat', art: <Pack text={'25%\nFAT'} />}]}},
  {text: '75% lean.', big: true, shot: 'seller', sl: 'open'},
  {text: 'Why?', big: true, shot: 'mentor', m: 'flat'},
  {text: 'It sounds healthier.', big: true, shot: 'seller', sl: 'open'},
  {text: "It's the exact same beef. People still rated it better tasting and less greasy.", m: 'happy', sl: 'wide', card: {opts: [{label: '"75% lean"', good: true, art: <Pack text={'75%\nLEAN'} />}, {label: '"25% fat"', bad: true, art: <Pack text={'25%\nFAT'} />}], source: 'LEVIN & GAETH, 1988'}},
  {text: "That's the framing effect. People buy how it's said.", m: 'happy', sl: 'open'},
  {text: 'What else?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Three plans: $19, $49 and $99. Which one do you pick?', m: 'open', sl: 'open', card: {opts: [{label: 'pick one', art: <div style={{display: 'flex', gap: 14}}><Tier price="$19" /><Tier price="$49" /><Tier price="$99" /></div>}]}},
  {text: 'The middle one.', big: true, shot: 'seller', sl: 'open'},
  {text: 'Why?', big: true, shot: 'mentor', m: 'flat'},
  {text: 'Not cheap. Not crazy. Feels safe.', big: true, shot: 'seller', sl: 'happy'},
  {text: "That's the compromise effect. The middle option wins more often.", m: 'happy', sl: 'open', card: {opts: [{label: 'add a top tier', sub: 'your real offer becomes the middle', art: <div style={{display: 'flex', gap: 14}}><Tier price="$19" /><Tier price="$49" hi /><Tier price="$99" /></div>}], source: 'SIMONSON, 1989'}},
  {text: 'And the last one?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Same cookies. One jar has ten. One jar has two. Which tastes better?', m: 'open', sl: 'open', card: {opts: [{label: 'jar of 10', art: <Jar n={10} />}, {label: 'jar of 2', art: <Jar n={2} />}]}},
  {text: 'The one with two left.', big: true, shot: 'seller', sl: 'wide'},
  {text: 'Why?', big: true, shot: 'mentor', m: 'flat'},
  {text: "Because it's almost gone.", big: true, shot: 'seller', sl: 'open'},
  {text: 'People rated the scarce cookies as more desirable. Same cookies.', m: 'happy', sl: 'wide', card: {opts: [{label: 'jar of 10', bad: true, art: <Jar n={10} />}, {label: 'jar of 2', good: true, art: <Jar n={2} />}], source: 'WORCHEL ET AL., 1975'}},
  {text: "That's scarcity.", big: true, m: 'happy', sl: 'open'},
  {text: "So I don't need a new product. I need to see it through the buyer's eyes.", m: 'happy', sl: 'happy'},
  {text: 'See your product the way your buyer does.', cta: 'mind', m: 'happy', sl: 'happy'},
];
