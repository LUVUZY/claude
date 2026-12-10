import React from 'react';
import {Bubble, Caption, Cross, Dust, FONT, Pawn, Pill, Spot, Stat, WordBox, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "This kid will mog you to death. Not in looks. In money." 32.7 s. Script: public/vo43. Harsh, punchy delivery.
// Arithmetic (future value of $100/month at 10%/yr compounded monthly, to age 65): from 15 → $1,732,439 ($60,000 put
// in); from 25 → $632,408 ($48,000 put in). 10% a year is the assumption, stated as roughly the US stock market's
// long-run average (S&P 500 ≈ 10% nominal a year since 1926); framed with "say".
export const MOG_FRAMES = fr(32.7);

const Big: React.FC<{y: number; s: number; at: number; size: number; children: React.ReactNode}> = ({y, s, at, size, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, translate: '-50% -50%', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: size, color: '#F6F6F6', opacity: pop(s, at), scale: `${1.25 - 0.25 * pop(s, at, 18)}`, filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.45))'}}>{children}</div>
);

const Kid: React.FC<{x?: number; y: number; s: number; at: number; h?: number}> = ({x = 0, y, s, at, h = 210}) => (
  <>
    <Spot x={x} y={y} w={260} />
    <Pawn x={x} y={y} h={h} look="hero" op={fade(s, at, 0.2)} />
  </>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={14000} n={220} />

    {/* A — the threat (0,760) */}
    <Kid y={880} s={s} at={0.2} />
    <WordBox x={0} y={1040} w={560} h={120} text="NOT IN LOOKS" size={54} s={s} at={2.0} />
    <Cross x={0} y={1040} size={210} s={s} at={2.6} />
    <Big y={1210} s={s} at={3.15} size={110}>IN MONEY.</Big>

    {/* B — what he does (0,2400) */}
    <Pill x={0} y={2010} text="AGE 15" size={34} look="solid" s={s} at={4.3} />
    <Kid y={2300} s={s} at={4.15} h={180} />
    <Caption x={0} y={2340} text="MOWS LAWNS" size={24} s={s} at={5.0} />
    <Stat x={0} y={2510} value="$100" caption="A MONTH INTO AN INDEX FUND" size={120} s={s} at={6.2} />
    <Bubble x={0} y={2720} text="THAT'S IT." size={42} s={s} at={8.8} />

    {/* C — the growth (0,4800) */}
    <Pill x={0} y={4450} text="SAY 10% A YEAR" size={32} s={s} at={10.0} />
    <Caption x={0} y={4545} text="≈ THE US STOCK MARKET'S LONG-RUN AVERAGE" size={22} s={s} at={11.9} />
    <Pill x={0} y={4680} text="BY 65" size={32} s={s} at={15.4} />
    <Stat x={0} y={4880} value="$1.7M" caption="FROM $60K PUT IN" size={190} s={s} at={17.2} />

    {/* D — you, ten years late (0,7200) */}
    <Pill x={0} y={6900} text="YOU START AT 25" size={32} look="solid" s={s} at={19.2} />
    <Stat x={-230} y={7130} value="$1.7M" caption="STARTED AT 15" size={110} s={s} at={19.4} />
    <Stat x={230} y={7130} value="$630K" caption="STARTED AT 25" size={110} s={s} at={22.8} dim={s < 22.8} />
    <Caption x={0} y={7300} text="SAME $100 A MONTH" size={24} s={s} at={20.7} />

    {/* E — the point (0,9700) */}
    <Caption x={0} y={9420} text="SAME MONEY EVERY MONTH" size={26} s={s} at={24.3} />
    <WordBox x={0} y={9550} w={600} h={120} text="10 YEARS EARLIER" size={52} solid s={s} at={26.7} />
    <Big y={9760} s={s} at={28.2} size={78}>TIME IS THE CHEAT CODE</Big>

    {/* F — the loop (0,12200) */}
    <Bubble x={0} y={11960} text="HOW OLD ARE YOU?" size={50} s={s} at={29.8} />
    <Kid y={12330} s={s} at={30.0} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 830, z: 1.0},
  {t: 1.8, x: 0, y: 850, z: 1.04},
  {t: 3.85, x: 0, y: 860, z: 1.05},
  {t: 4.15, x: 0, y: 2390, z: 1.0},
  {t: 9.4, x: 0, y: 2400, z: 1.05},
  {t: 9.7, x: 0, y: 4700, z: 1.0},
  {t: 18.7, x: 0, y: 4710, z: 1.05},
  {t: 19.0, x: 0, y: 7120, z: 1.0},
  {t: 23.9, x: 0, y: 7130, z: 1.05},
  {t: 24.2, x: 0, y: 9620, z: 1.0},
  {t: 29.4, x: 0, y: 9630, z: 1.05},
  {t: 29.7, x: 0, y: 12160, z: 1.0},
  {t: 32.7, x: 0, y: 12170, z: 1.05},
];
const MOVES = [4.15, 9.7, 19.0, 24.2, 29.7];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.45},
  {t: 2.6, src: SFX('thud'), vol: 0.4},
  {t: 3.15, src: SFX('thud'), vol: 0.5},
  {t: 6.2, src: SFX('coins'), vol: 0.3},
  {t: 17.2, src: SFX('coins'), vol: 0.45},
  {t: 22.8, src: SFX('thud'), vol: 0.4},
  {t: 28.2, src: SFX('thud'), vol: 0.5},
];

export const Mog: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={43} frames={MOG_FRAMES} music={music} wide={wide} hook={{line1: 'THIS KID WILL', line2: 'MOG YOU TO DEATH', until: 1.9}} />
);
