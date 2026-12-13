import React from 'react';
import {Bubble, Caption, Cross, Dust, Icon, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "The broke doctor vs the millionaire teacher." 33 s. Script: public/vo46.
// Source: Ramsey Solutions, The National Study of Millionaires (~10,000 U.S. millionaires): top five careers were
// engineer, accountant, teacher, management, attorney (teacher #3); one-third never made six figures in any single
// working year. Doctor and teacher numbers are plain arithmetic on stated examples ("say"):
// $500/month from 25 to 60 (420 months) at 10%/yr compounded monthly ≈ $1,898,319; put in $210,000.
export const TEACHER_FRAMES = fr(33.0);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={15000} n={220} />

    {/* A — the two of them (0,860) */}
    <Spot x={-220} y={960} w={220} />
    <Pawn x={-220} y={960} h={180} look="line" tie op={fade(s, 0.05, 0.2)} />
    <Pill x={-220} y={1060} text="DOCTOR" size={28} s={s} at={0.5} />
    <Icon name="school" x={220} y={690} size={110} s={s} at={1.4} />
    <Spot x={220} y={960} w={220} />
    <Pawn x={220} y={960} h={180} look="hero" op={fade(s, 0.05, 0.2)} />
    <Pill x={220} y={1060} text="TEACHER" size={28} look="solid" s={s} at={1.5} />

    {/* B — the doctor (0,2400) */}
    <Stat x={0} y={2080} value="$300K" caption="A YEAR" size={140} s={s} at={3.7} />
    <Icon name="house" x={-230} y={2380} size={120} s={s} at={5.2} />
    <Icon name="car" x={30} y={2380} size={110} s={s} at={6.0} />
    <Icon name="car" x={230} y={2380} size={110} s={s} at={6.2} />
    <WordBox x={0} y={2560} w={520} h={100} text="SPENDS IT ALL" size={46} s={s} at={6.9} />
    <Stat x={0} y={2790} value="≈ $0" caption="NET WORTH" size={130} s={s} at={8.9} />

    {/* C — the teacher (0,4800) */}
    <Stat x={0} y={4470} value="$500" caption="A MONTH" size={130} s={s} at={11.4} />
    <Pill x={-170} y={4660} text="FROM AGE 25" size={28} s={s} at={13.8} />
    <Pill x={170} y={4660} text="10% A YEAR" size={28} s={s} at={14.9} />
    <Stat x={0} y={4900} value="$1.9M" caption="BY AGE 60" size={190} s={s} at={17.1} />
    <Caption x={0} y={5080} text="SHE PUT IN $210,000" size={22} s={s} at={17.8} />

    {/* D1 — the study (0,7200) */}
    <Pill x={0} y={6890} text="RAMSEY · 10,000 MILLIONAIRES" size={28} look="solid" s={s} at={20.3} />
    <Caption x={0} y={6980} text="TOP JOBS" size={22} s={s} at={21.0} />
    <WordBox x={0} y={7110} w={480} h={96} text="1. ENGINEER" size={42} s={s} at={21.6} />
    <WordBox x={0} y={7230} w={480} h={96} text="2. ACCOUNTANT" size={42} s={s} at={22.1} />
    <WordBox x={0} y={7350} w={480} h={96} text="3. TEACHER" size={42} solid s={s} at={22.8} />

    {/* D2 — six figures (0,9600) */}
    <Stat x={0} y={9480} value="1 IN 3" caption="NEVER MADE SIX FIGURES" size={170} s={s} at={24.8} />
    <Caption x={0} y={9680} text="NOT EVEN ONCE" size={26} s={s} at={27.0} />

    {/* E — the loop (0,12000) */}
    <WordBox x={0} y={11700} w={520} h={100} text="WHAT YOU MAKE" size={46} s={s} at={28.4} />
    <Cross x={0} y={11700} size={170} s={s} at={28.9} />
    <WordBox x={0} y={11830} w={520} h={100} text="WHAT YOU KEEP" size={46} solid s={s} at={29.4} />
    <Bubble x={0} y={11980} text="WHICH ONE ARE YOU?" size={38} s={s} at={30.2} />
    <Spot x={-200} y={12230} w={200} />
    <Pawn x={-200} y={12230} h={160} look="line" tie op={fade(s, 30.1, 0.2)} />
    <Spot x={200} y={12230} w={200} />
    <Pawn x={200} y={12230} h={160} look="hero" op={fade(s, 30.1, 0.2)} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 860, z: 1.0},
  {t: 2.3, x: 0, y: 870, z: 1.05},
  {t: 2.6, x: 0, y: 2430, z: 1.0},
  {t: 9.5, x: 0, y: 2440, z: 1.05},
  {t: 9.8, x: 0, y: 4740, z: 1.0},
  {t: 18.0, x: 0, y: 4750, z: 1.05},
  {t: 18.3, x: 0, y: 7130, z: 1.0},
  {t: 24.2, x: 0, y: 7140, z: 1.05},
  {t: 24.5, x: 0, y: 9560, z: 1.0},
  {t: 27.8, x: 0, y: 9570, z: 1.05},
  {t: 28.1, x: 0, y: 11950, z: 1.0},
  {t: 33.0, x: 0, y: 11960, z: 1.05},
];
const MOVES = [2.6, 9.8, 18.3, 24.5, 28.1];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 3.7, src: SFX('coins'), vol: 0.35},
  {t: 6.9, src: SFX('tick'), vol: 0.3},
  {t: 8.9, src: SFX('thud'), vol: 0.45},
  {t: 11.4, src: SFX('tick'), vol: 0.3},
  {t: 17.1, src: SFX('coins'), vol: 0.45},
  {t: 22.8, src: SFX('chime'), vol: 0.35},
  {t: 24.8, src: SFX('thud'), vol: 0.4},
  {t: 28.9, src: SFX('thud'), vol: 0.35},
  {t: 29.4, src: SFX('chime'), vol: 0.35},
];

export const Teacher: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={46} frames={TEACHER_FRAMES} music={music} wide={wide} hook={{line1: 'THE BROKE DOCTOR VS', line2: 'THE MILLIONAIRE TEACHER', until: 2.4}} />
);
