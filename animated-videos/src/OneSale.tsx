import React from 'react';
import {Bubble, Caption, Cross, DotField, Dust, FONT, Pawn, Pill, Spot, Stat, WordBox, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "1 sale of $1,000 or 1,000 sales of $1?" 33 s. Script: public/vo37. No outside statistics: same revenue
// (1 × $1,000 = 1,000 × $1), the rest is the argument (sell a bigger problem, not to more people).
export const ONESALE_FRAMES = fr(33.0);

const Big: React.FC<{y: number; s: number; at: number; size: number; children: React.ReactNode}> = ({y, s, at, size, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, translate: '-50% -50%', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: size, color: '#F6F6F6', opacity: pop(s, at), scale: `${0.85 + 0.15 * pop(s, at)}`, filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.45))'}}>{children}</div>
);

// The A-vs-B picture: one buyer for $1,000 vs a field of 1,000 dots.
const Choice: React.FC<{y: number; s: number; at: number}> = ({y, s, at}) => (
  <>
    <Stat x={-250} y={y} value="$1,000" caption="× 1 SALE" size={88} s={s} at={at} />
    <Spot x={-250} y={y + 330} w={240} />
    <Pawn x={-250} y={y + 330} h={150} look="hero" op={fade(s, at, 0.3)} />
    <Stat x={250} y={y} value="$1" caption="× 1,000 SALES" size={88} s={s} at={at + 1.3} />
    <DotField x={70} y={y + 140} cols={40} rows={25} gap={9.4} s={s} at={at + 1.4} />
  </>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={13500} n={200} />

    {/* A — the choice (0,700) */}
    <Choice y={560} s={s} at={0.6} />
    <Pill x={0} y={1060} text="SAME MONEY" size={34} look="solid" s={s} at={4.4} />

    {/* B — beginners pick volume (0,2400) */}
    <Pill x={0} y={2160} text="MOST BEGINNERS PICK" size={30} s={s} at={5.3} />
    <WordBox x={0} y={2350} w={560} h={130} text="1,000 SALES" size={58} s={s} at={6.2} />
    <Bubble x={120} y={2560} text="FEELS SAFER" size={40} s={s} at={7.6} />

    {/* C — what 1,000 sales really means (0,4800) */}
    <Stat x={0} y={4440} value="1,000" caption="STRANGERS WHO HAVE TO…" size={130} s={s} at={9.9} />
    <WordBox x={0} y={4680} w={660} h={110} text="FIND YOU" size={44} s={s} at={11.7} />
    <WordBox x={0} y={4820} w={540} h={110} text="TRUST YOU" size={44} s={s} at={12.2} />
    <WordBox x={0} y={4960} w={480} h={110} text="CHECK OUT" size={44} solid s={s} at={13.1} />

    {/* D — one person, one expensive problem (0,7200) */}
    <WordBox x={0} y={6900} w={560} h={110} text="THEIR PROBLEM" size={46} s={s} at={16.0} />
    <Stat x={0} y={7060} value="> $1,000" caption="WHAT IT COSTS THEM" size={96} s={s} at={17.6} />
    <Spot x={0} y={7360} w={280} />
    <Pawn x={0} y={7360} h={160} look="hero" op={fade(s, 14.5, 0.3)} />
    <Pill x={0} y={7480} text="ONE PERSON" size={30} s={s} at={15.1} />

    {/* E — bigger problem, not more people (0,9700) */}
    <WordBox x={0} y={9400} w={560} h={120} text="MORE PEOPLE" size={50} s={s} at={19.7} />
    <Cross x={0} y={9400} size={230} s={s} at={20.0} />
    <WordBox x={0} y={9580} w={700} h={130} text="A BIGGER PROBLEM" size={52} solid s={s} at={21.2} />
    <Big y={9790} s={s} at={22.6} size={92}>CHEAP ≠ EASIER</Big>
    <Caption x={0} y={9880} text="IT JUST NEEDS MORE BUYERS" size={24} s={s} at={24.5} />

    {/* F — the loop (0,12200) */}
    <Pill x={0} y={11930} text="FIND THE PROBLEM WORTH $1,000" size={30} look="solid" s={s} at={26.0} />
    <Choice y={12100} s={s} at={27.9} />
    <Bubble x={0} y={12570} text="1 SALE OR 1,000?" size={42} s={s} at={29.6} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 700, z: 1.0},
  {t: 2.0, x: 0, y: 700, z: 1.05},
  {t: 4.0, x: 0, y: 720, z: 1.02},
  {t: 4.6, x: 0, y: 740, z: 1.0},
  {t: 5.0, x: 0, y: 2360, z: 1.0},
  {t: 8.0, x: 0, y: 2370, z: 1.05},
  {t: 8.4, x: 0, y: 4700, z: 1.0},
  {t: 13.9, x: 0, y: 4710, z: 1.05},
  {t: 14.2, x: 0, y: 7180, z: 1.0},
  {t: 18.6, x: 0, y: 7190, z: 1.05},
  {t: 18.9, x: 0, y: 9640, z: 1.0},
  {t: 25.4, x: 0, y: 9650, z: 1.05},
  {t: 25.7, x: 0, y: 12230, z: 1.0},
  {t: 33.0, x: 0, y: 12240, z: 1.05},
];
const MOVES = [5.0, 8.4, 14.2, 18.9, 25.7];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.1, src: SFX('riser'), vol: 0.3},
  {t: 0.7, src: SFX('coins'), vol: 0.35},
  {t: 2.0, src: SFX('pop'), vol: 0.3},
  {t: 4.4, src: SFX('thud'), vol: 0.4},
  {t: 11.7, src: SFX('tick'), vol: 0.25},
  {t: 12.2, src: SFX('tick'), vol: 0.25},
  {t: 13.1, src: SFX('tick'), vol: 0.3},
  {t: 17.6, src: SFX('thud'), vol: 0.45},
  {t: 20.0, src: SFX('tick'), vol: 0.3},
  {t: 22.6, src: SFX('thud'), vol: 0.45},
  {t: 29.6, src: SFX('chime'), vol: 0.35},
];

export const OneSale: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={37} frames={ONESALE_FRAMES} music={music} wide={wide} hook={{line1: '1 SALE OF $1,000', line2: 'OR 1,000 SALES OF $1?', until: 4.3}} />
);
