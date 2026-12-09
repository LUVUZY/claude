import React from 'react';
import {Bubble, Caption, Dust, Icon, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Tall people get paid more." 36 s. Script: public/vo41.
// Source: Judge & Cable (2004), J. Applied Psychology 89(3), "The effect of physical height on workplace success and
// income": about $789 more per year for each inch of height (average of three samples, $728–$897), controlling for
// gender, weight and age; total N 8,590; the link was strongest in jobs with social interaction (sales, management).
// Arithmetic: 6'0" − 5'5" = 7 inches; 7 × $789 = $5,523 ≈ $5,500 a year.
export const TALL_FRAMES = fr(37.5);

const Pair: React.FC<{y: number; s: number; at: number; tall?: boolean; tags?: [number, number]}> = ({y, s, at, tall, tags}) => (
  <>
    <Spot x={-200} y={y} w={230} />
    <Spot x={200} y={y} w={230} />
    <Pawn x={-200} y={y} h={tall ? 240 : 190} look={tall ? 'hero' : 'line'} op={fade(s, at, 0.2)} />
    <Pawn x={200} y={y} h={190} look="line" op={fade(s, at + 0.1, 0.2)} />
    {tags && <Pill x={-200} y={y + 100} text={tall ? '6 FT' : 'SAME JOB'} size={28} s={s} at={tags[0]} />}
    {tags && <Pill x={200} y={y + 100} text={tall ? '5 FT 5' : 'SAME AGE'} size={28} s={s} at={tags[1]} />}
  </>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={16000} n={240} />

    {/* A — same job, same age (0,760) */}
    <Pair y={880} s={s} at={0.2} tags={[0.6, 2.0]} />

    {/* B — 6 ft vs 5 ft 5 (0,2400) */}
    <Pair y={2420} s={s} at={3.0} tall tags={[3.5, 5.1]} />
    <Caption x={0} y={2600} text="7 INCHES APART" size={26} s={s} at={5.6} />

    {/* C — the study (0,4800) */}
    <Pill x={0} y={4470} text="A STUDY OF 8,000+ PEOPLE" size={30} s={s} at={6.3} />
    <Pill x={0} y={4580} text="EVERY EXTRA INCH OF HEIGHT" size={26} look="ghost" s={s} at={8.9} />
    <Stat x={0} y={4790} value="+$789" caption="MORE PAY" size={150} s={s} at={11.4} />
    <WordBox x={0} y={5010} w={420} h={110} text="EVERY YEAR" size={46} solid s={s} at={13.0} />
    <Caption x={0} y={5120} text="JUDGE & CABLE, 2004" size={20} s={s} at={13.3} />

    {/* D — seven inches (0,7200) */}
    <Pill x={0} y={6930} text="× 7 INCHES" size={32} s={s} at={14.8} />
    <Stat x={0} y={7140} value="$5,500" caption="A YEAR" size={160} s={s} at={17.0} />
    <WordBox x={0} y={7380} w={560} h={110} text="FOR BEING TALLER" size={44} s={s} at={18.8} />

    {/* E — where it matters most (0,9700) */}
    <Pill x={0} y={9380} text="THE GAP WAS BIGGEST IN" size={28} s={s} at={20.4} />
    <WordBox x={-200} y={9520} w={330} h={110} text="SALES" size={46} s={s} at={21.6} />
    <WordBox x={200} y={9520} w={400} h={110} text="MANAGEMENT" size={42} s={s} at={22.0} />
    <Bubble x={0} y={9700} text="WHY?" size={44} s={s} at={23.0} />
    <WordBox x={0} y={9890} w={960} h={120} text="PEOPLE JUDGE BEFORE THEY LISTEN" size={42} solid s={s} at={24.0} />

    {/* F — your product too (0,12200) */}
    <Pill x={0} y={11930} text="YOUR PRODUCT TOO" size={32} look="solid" s={s} at={26.1} />
    <Icon name="box" x={0} y={12140} size={190} s={s} at={26.4} />
    <Caption x={0} y={12300} text="BEFORE ANYONE READS WHAT IT DOES" size={24} s={s} at={29.0} />
    <WordBox x={0} y={12440} w={760} h={120} text="ITS WORTH IS DECIDED" size={46} solid s={s} at={32.3} />

    {/* G — the loop (0,14700) */}
    <Bubble x={0} y={14430} text="WHAT DOES IT LOOK LIKE BEFORE THEY READ?" size={32} s={s} at={33.1} />
    <Pair y={14820} s={s} at={33.6} tall />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 820, z: 1.0},
  {t: 2.6, x: 0, y: 830, z: 1.05},
  {t: 2.9, x: 0, y: 2420, z: 1.0},
  {t: 5.8, x: 0, y: 2430, z: 1.05},
  {t: 6.1, x: 0, y: 4790, z: 1.0},
  {t: 14.2, x: 0, y: 4800, z: 1.05},
  {t: 14.5, x: 0, y: 7170, z: 1.0},
  {t: 19.8, x: 0, y: 7180, z: 1.05},
  {t: 20.1, x: 0, y: 9640, z: 1.0},
  {t: 25.7, x: 0, y: 9650, z: 1.05},
  {t: 26.0, x: 0, y: 12190, z: 1.0},
  {t: 32.6, x: 0, y: 12200, z: 1.05},
  {t: 32.9, x: 0, y: 14650, z: 1.0},
  {t: 37.5, x: 0, y: 14660, z: 1.05},
];
const MOVES = [2.9, 6.1, 14.5, 20.1, 26.0, 32.9];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 3.5, src: SFX('pop'), vol: 0.3},
  {t: 5.1, src: SFX('pop'), vol: 0.3},
  {t: 11.4, src: SFX('coins'), vol: 0.4},
  {t: 17.0, src: SFX('coins'), vol: 0.45},
  {t: 23.0, src: SFX('tick'), vol: 0.3},
  {t: 24.0, src: SFX('thud'), vol: 0.4},
  {t: 32.3, src: SFX('chime'), vol: 0.35},
];

export const Tall: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={41} frames={TALL_FRAMES} music={music} wide={wide} hook={{line1: 'TALL PEOPLE GET', line2: 'PAID MORE. HERE\'S WHY', until: 2.7}} />
);
