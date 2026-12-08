import React from 'react';
import {Pack, Slide} from '../Slideshow';

// Deck 05 — "Imagine you're selling a $29 template… and people keep leaving at checkout." (Fix Your Product)
// Sources:
//  - Shampanier, Mazar & Ariely (2007), Marketing Science, "Zero as a Special Price": truffle 15¢ vs chocolate 1¢ → 73% took
//    the truffle; truffle 14¢ vs chocolate free → 69% took the free chocolate.
//  - Nunes & Drèze (2006), J. Consumer Research, "The Endowed Progress Effect": car-wash cards needing 8 stamps — 8-slot card
//    with none stamped: 19% completed; 10-slot card with 2 already stamped: 34% completed.
//  - Johnson & Goldstein (2003), Science, "Do Defaults Save Lives?": organ-donor consent, opt-in Germany 12% vs
//    opt-out Austria 99.98%.

export const Stamps: React.FC<{slots: number; done: number; hi?: boolean}> = ({slots, done, hi}) => (
  <div style={{width: 270, padding: 14, borderRadius: 18, background: hi ? '#FFD60A' : '#FFFFFF', border: '6px solid #121212', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, boxSizing: 'border-box'}}>
    {Array.from({length: slots}, (_, i) => (
      <div key={i} style={{width: 38, height: 38, borderRadius: 19, border: '4px solid #121212', background: i < done ? '#121212' : '#FFFFFF', boxSizing: 'border-box'}} />
    ))}
  </div>
);
const Truffle = (p: string) => <Pack text={`TRUFFLE\n${p}`} color="#C98A4B" />;
const Choc = (p: string) => <Pack text={`CHOC\n${p}`} color="#F3D9B1" />;

export const DECK05: Slide[] = [
  {text: "Imagine you're selling a $29 template… and people keep leaving at checkout.", m: 'open', sl: 'flat'},
  {text: 'Okay…', big: true, shot: 'seller', sl: 'flat'},
  {text: 'A fancy truffle for 15¢, or a basic chocolate for 1¢. Which do you take?', card: {opts: [{label: 'truffle', art: Truffle('15¢')}, {label: 'chocolate', art: Choc('1¢')}]}},
  {text: 'The truffle. Way better deal.', big: true, shot: 'seller', sl: 'happy'},
  {text: 'Most people agreed. 73% took the truffle.', m: 'happy', sl: 'happy', card: {opts: [{label: 'truffle', sub: '73% chose it', good: true, art: Truffle('15¢')}, {label: 'chocolate', sub: '27%', art: Choc('1¢')}], source: 'SHAMPANIER ET AL., 2007'}},
  {text: 'Then both prices dropped by 1¢.', big: true, shot: 'mentor', m: 'happy'},
  {text: 'Truffle for 14¢, or the chocolate for free?', card: {opts: [{label: 'truffle', art: Truffle('14¢')}, {label: 'chocolate', art: Choc('FREE')}]}},
  {text: 'Still the truffle. The gap is the same.', big: true, shot: 'seller', sl: 'open'},
  {text: 'Nope.', big: true, shot: 'mentor', m: 'happy'},
  {text: '69% grabbed the free one.', m: 'happy', sl: 'wide', card: {opts: [{label: 'truffle', sub: '31%', bad: true, art: Truffle('14¢')}, {label: 'chocolate', sub: '69% chose it', good: true, art: Choc('FREE')}], source: 'SHAMPANIER ET AL., 2007'}},
  {text: "Free isn't a low price. It feels like zero risk.", m: 'happy', sl: 'wide'},
  {text: 'So give them something free at checkout?', big: true, shot: 'seller', sl: 'open'},
  {text: 'A free bonus. Yes.', big: true, shot: 'mentor', m: 'happy'},
  {text: 'What else?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Two car wash cards. A: 8 stamps to go. B: 10 stamps, 2 already filled. Which one gets finished?', card: {opts: [{label: 'card A', art: <Stamps slots={8} done={0} />}, {label: 'card B', art: <Stamps slots={10} done={2} />}]}},
  {text: "Same thing. Both need 8.", big: true, shot: 'seller', sl: 'flat'},
  {text: 'Card B: 34% finished. Card A: 19%.', m: 'happy', sl: 'wide', card: {opts: [{label: 'card A', sub: '19% finished', bad: true, art: <Stamps slots={8} done={0} />}, {label: 'card B', sub: '34% finished', good: true, art: <Stamps slots={10} done={2} hi />}], source: 'NUNES & DRÈZE, 2006'}},
  {text: 'People finish what already feels started. Show buyers they\'re 20% done.', m: 'happy', sl: 'open'},
  {text: 'And the last one?', big: true, shot: 'seller', sl: 'open'},
  {text: 'Country A: tick a box to become an organ donor. Country B: tick a box to say no.', card: {opts: [{label: 'tick to join', art: <Pack text={"TICK TO\nJOIN"} color="#FFFFFF" />}, {label: 'tick to leave', art: <Pack text={"TICK TO\nLEAVE"} color="#FFFFFF" />}]}},
  {text: 'Germany: 12% donors. Austria: 99.98%.', m: 'happy', sl: 'wide', card: {opts: [{label: 'Germany', sub: 'tick to join · 12%', bad: true, art: <Pack text={"TICK TO\nJOIN"} color="#FFFFFF" />}, {label: 'Austria', sub: 'tick to leave · 99.98%', good: true, art: <Pack text={"TICK TO\nLEAVE"} color="#FFD60A" />}], source: 'JOHNSON & GOLDSTEIN, 2003'}},
  {text: 'Most people keep whatever is already picked.', big: true, m: 'happy', sl: 'open'},
  {text: 'So my checkout needs a free bonus, a head start and the best option already picked.', m: 'happy', sl: 'happy'},
  {text: 'Fix what the buyer sees at checkout.', cta: 'fix', m: 'happy', sl: 'happy'},
];
