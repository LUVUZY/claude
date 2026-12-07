import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 03 — "Imagine your product is actually good… and nobody's buying." (Inside the Buyers Mind)
// Sources:
//  - Plassmann, O'Doherty, Shiv & Rangel (2008), PNAS: the same wine tasted better when labelled $90 than $10, and brain
//    areas linked to pleasure were more active.
//  - Norton, Mochon & Ariely (2012), J. Consumer Psychology: people bid 63% more for IKEA boxes they built themselves.
//  - Kahneman, Knetsch & Thaler (1990), J. Political Economy: mug owners asked about twice what buyers would pay
//    (median ~$7.12 vs ~$2.87).
export const DECK03: Slide[] = [
  {text: 'Imagine your product is actually good… and nobody\'s buying.', m: 'open', sl: 'flat'},
  {text: 'Okay…', big: true, shot: 'seller', sl: 'flat'},
  {text: 'Two glasses of wine. One costs $10. One costs $90. Which tastes better?', card: {opts: [{label: '$10 wine', art: <Pack text="$10" color="#E9C6D0" />}, {label: '$90 wine', art: <Pack text="$90" color="#B5456A" />}]}},
  {text: 'The $90 one.', big: true, shot: 'seller', sl: 'open'},
  {text: "It's the same wine.", big: true, shot: 'mentor', m: 'happy'},
  {text: 'Wait. What?', big: true, shot: 'seller', sl: 'wide'},
  {text: 'People still rated the "$90" wine as better. Their brains lit up more too.', m: 'happy', sl: 'wide', card: {opts: [{label: '"$10"', bad: true, art: <Pack text="$10" color="#E9C6D0" />}, {label: '"$90"', good: true, art: <Pack text="$90" color="#B5456A" />}], source: 'PLASSMANN ET AL., 2008'}},
  {text: 'Price tells the buyer how good it is before they try it.', m: 'happy', sl: 'open'},
  {text: 'So cheap can look worse?', big: true, shot: 'seller', sl: 'flat'},
  {text: 'Exactly. What else?', big: true, shot: 'mentor', m: 'happy'},
  {text: 'Box A comes built. Box B you build yourself. Which one is worth more to you?', card: {opts: [{label: 'already built', art: <Pack text={"BOX"} color="#FFFFFF" />}, {label: 'built it yourself', art: <Pack text={"DIY\nBOX"} color="#FFFFFF" />}]}},
  {text: 'The one I built.', big: true, shot: 'seller', sl: 'happy'},
  {text: 'Why?', big: true, shot: 'mentor', m: 'flat'},
  {text: 'I put work into it.', big: true, shot: 'seller', sl: 'open'},
  {text: 'People paid 63% more for the box they built themselves.', m: 'happy', sl: 'wide', card: {opts: [{label: 'already built', bad: true, art: <Pack text={"BOX"} color="#FFFFFF" />}, {label: 'built it yourself', sub: '+63% value', good: true, art: <Pack text={"DIY\nBOX"} color="#FFD60A" />}], source: 'NORTON ET AL., 2012'}},
  {text: "That's the IKEA effect. Let buyers customise, choose, build.", m: 'happy', sl: 'open'},
  {text: 'And the last one?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Give someone a mug. Then ask them to sell it.', card: {opts: [{label: 'owner sells', art: <Pack text={"MUG"} color="#FFFFFF" />}, {label: 'buyer pays', art: <Pack text={"$"} color="#FFFFFF" />}]}},
  {text: 'They asked about twice what buyers would pay. Same mug.', m: 'happy', sl: 'wide', card: {opts: [{label: 'owner asks', sub: '≈ $7', good: true, art: <Pack text={"MUG"} color="#FFD60A" />}, {label: 'buyer pays', sub: '≈ $3', art: <Pack text={"$"} color="#FFFFFF" />}], source: 'KAHNEMAN ET AL., 1990'}},
  {text: 'Once it feels like theirs, they don\'t want to give it back.', m: 'happy', sl: 'open'},
  {text: "That's why free trials work.", big: true, m: 'happy', sl: 'happy'},
  {text: "So good isn't enough. The buyer has to feel it's good.", m: 'happy', sl: 'happy'},
  {text: 'See your product through their eyes.', cta: 'mind', m: 'happy', sl: 'happy'},
];
