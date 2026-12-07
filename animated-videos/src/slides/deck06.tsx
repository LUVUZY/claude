import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 06 — "Imagine you own a store… and nobody stays long enough to buy." (Inside the Buyers Mind)
// Sources:
//  - Milliman (1982), Journal of Marketing, "Using Background Music to Affect the Behavior of Supermarket Shoppers":
//    slow-tempo music → slower in-store traffic and 38.2% higher sales volume than fast-tempo music.
//  - Milliman (1986), Journal of Consumer Research, "The Influence of Background Music on the Behavior of Restaurant
//    Patrons": slow music → diners stayed ~56 min vs ~45 min with fast music, and bar spending rose.
//  - North, Hargreaves & McKendrick (1997), Nature, "In-store music affects product choice": French music → 40 French vs
//    8 German bottles sold; German music → 22 German vs 12 French.

const Fast = <Pack text={"FAST\nMUSIC"} color="#FFFFFF" />;
const Slow = (hi?: boolean) => <Pack text={"SLOW\nMUSIC"} color={hi ? '#FFD60A' : '#FFFFFF'} />;
const French = (hi?: boolean) => <Pack text={"FRENCH\nWINE"} color={hi ? '#FFD60A' : '#E9C6D0'} />;
const German = (hi?: boolean) => <Pack text={"GERMAN\nWINE"} color={hi ? '#FFD60A' : '#F3D9B1'} />;

export const DECK06: Slide[] = [
  {text: "Imagine you own a store… and nobody stays long enough to buy.", m: 'open', sl: 'flat'},
  {text: 'Okay…', big: true, shot: 'seller', sl: 'flat'},
  {text: 'A supermarket plays fast music one week and slow music the next. When do people buy more?', card: {opts: [{label: 'fast music', art: Fast}, {label: 'slow music', art: Slow()}]}},
  {text: 'Fast. It gives people energy.', big: true, shot: 'seller', sl: 'happy'},
  {text: 'Nope.', big: true, shot: 'mentor', m: 'happy'},
  {text: 'With slow music, people walked slower and sales were 38% higher.', m: 'happy', sl: 'wide', card: {opts: [{label: 'fast music', bad: true, art: Fast}, {label: 'slow music', sub: '+38% sales', good: true, art: Slow(true)}], source: 'MILLIMAN, 1982'}},
  {text: 'Why would that work?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Slow music slows their feet. Slow feet see more shelves.', big: true, shot: 'mentor', m: 'happy'},
  {text: 'Does it work in a restaurant too?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Same test. Slow music: diners stayed 56 minutes. Fast music: 45.', m: 'happy', sl: 'wide', card: {opts: [{label: 'fast music', sub: '45 min', bad: true, art: Fast}, {label: 'slow music', sub: '56 min', good: true, art: Slow(true)}], source: 'MILLIMAN, 1986'}},
  {text: 'And they spent more at the bar.', big: true, m: 'happy', sl: 'wide'},
  {text: 'So the music decides how long they stay?', big: true, shot: 'seller', sl: 'wide'},
  {text: 'It can even decide what they buy.', big: true, shot: 'mentor', m: 'happy'},
  {text: 'A wine shop plays French music on some days and German music on others. What happens?', card: {opts: [{label: 'French wine', art: French()}, {label: 'German wine', art: German()}]}},
  {text: 'Nothing. People buy the wine they like.', big: true, shot: 'seller', sl: 'flat'},
  {text: 'French music: 40 French bottles sold. Only 8 German.', m: 'happy', sl: 'wide', card: {opts: [{label: 'French wine', sub: '40 bottles', good: true, art: French(true)}, {label: 'German wine', sub: '8 bottles', bad: true, art: German()}], source: 'NORTH ET AL., 1997'}},
  {text: 'German music flipped it: 22 German bottles, 12 French.', m: 'happy', sl: 'wide', card: {opts: [{label: 'French wine', sub: '12 bottles', bad: true, art: French()}, {label: 'German wine', sub: '22 bottles', good: true, art: German(true)}], source: 'NORTH ET AL., 1997'}},
  {text: "People don't stay for your products. They stay for how the room feels.", m: 'happy', sl: 'open'},
  {text: 'So I need a slower room, not more stock.', big: true, shot: 'seller', sl: 'happy'},
  {text: 'Exactly.', big: true, m: 'happy', sl: 'happy'},
  {text: 'Know what your buyer feels before they buy.', cta: 'mind', m: 'happy', sl: 'happy'},
];
