import React from 'react';
import {Bubble, Caption, Dust, Icon, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Tall people get paid more." 36 s. Script: public/vo41.
// Source: Judge & Cable (2004), J. Applied Psychology 89(3), "The effect of physical height on workplace success and
// income": about $789 more per year for each inch of height (average of three samples, $728–$897), controlling for
// gender, weight and age; total N 8,590; the link was strongest in jobs with social interaction (sales, management).
// Arithmetic: 6'0" − 5'5" = 7 inches; 7 × $789 = $5,523 ≈ $5,500 a year.
export const TALL_FRAMES = fr(36.2);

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
    <Pair y={880} s={s} at={0.2} tags={[0.6, 2.3]} />

    {/* B — 6 ft vs 5 ft 5 (0,2400) */}
    <Pair y={2420} s={s} at={3.3} tall tags={[4.0, 5.7]} />
    <Caption x={0} y={2600} text="7 INCHES APART" size={26} s={s} at={6.2} />

    {/* C — the study (0,4800) */}
    <Pill x={0} y={4470} text="A STUDY OF 8,000+ PEOPLE" size={30} s={s} at={7.0} />
    <Pill x={0} y={4580} text="EVERY EXTRA INCH OF HEIGHT" size={26} look="ghost" s={s} at={9.2} />
    <Stat x={0} y={4790} value="+$789" caption="MORE PAY" size={150} s={s} at={12.0} />
    <WordBox x={0} y={5010} w={420} h={110} text="EVERY YEAR" size={46} solid s={s} at={14.0} />
    <Caption x={0} y={5120} text="JUDGE & CABLE, 2004" size={20} s={s} at={14.3} />

    {/* D — seven inches (0,7200) */}
    <Pill x={0} y={6930} text="× 7 INCHES" size={32} s={s} at={15.1} />
    <Stat x={0} y={7140} value="$5,500" caption="A YEAR" size={160} s={s} at={16.5} />
    <WordBox x={0} y={7380} w={560} h={110} text="FOR BEING TALLER" size={44} s={s} at={18.6} />

    {/* E — where it matters most (0,9700) */}
    <Pill x={0} y={9380} text="THE GAP WAS BIGGEST IN" size={28} s={s} at={19.9} />
    <WordBox x={-200} y={9520} w={330} h={110} text="SALES" size={46} s={s} at={21.0} />
    <WordBox x={200} y={9520} w={400} h={110} text="MANAGEMENT" size={42} s={s} at={21.4} />
    <Bubble x={0} y={9700} text="WHY?" size={44} s={s} at={22.3} />
    <WordBox x={0} y={9890} w={960} h={120} text="PEOPLE JUDGE BEFORE THEY LISTEN" size={42} solid s={s} at={23.4} />

    {/* F — your product too (0,12200) */}
    <Pill x={0} y={11930} text="YOUR PRODUCT TOO" size={32} look="solid" s={s} at={25.3} />
    <Icon name="box" x={0} y={12140} size={190} s={s} at={25.6} />
    <Caption x={0} y={12300} text="BEFORE ANYONE READS WHAT IT DOES" size={24} s={s} at={27.7} />
    <WordBox x={0} y={12440} w={760} h={120} text="ITS WORTH IS DECIDED" size={46} solid s={s} at={29.9} />

    {/* G — the loop (0,14700) */}
    <Bubble x={0} y={14430} text="WHAT DOES IT LOOK LIKE BEFORE THEY READ?" size={32} s={s} at={31.6} />
    <Pair y={14820} s={s} at={32.4} tall />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 820, z: 1.0},
  {t: 2.9, x: 0, y: 830, z: 1.05},
  {t: 3.2, x: 0, y: 2420, z: 1.0},
  {t: 6.5, x: 0, y: 2430, z: 1.05},
  {t: 6.8, x: 0, y: 4790, z: 1.0},
  {t: 14.5, x: 0, y: 4800, z: 1.05},
  {t: 14.8, x: 0, y: 7170, z: 1.0},
  {t: 19.4, x: 0, y: 7180, z: 1.05},
  {t: 19.7, x: 0, y: 9640, z: 1.0},
  {t: 25.0, x: 0, y: 9650, z: 1.05},
  {t: 25.3, x: 0, y: 12190, z: 1.0},
  {t: 31.2, x: 0, y: 12200, z: 1.05},
  {t: 31.5, x: 0, y: 14650, z: 1.0},
  {t: 36.2, x: 0, y: 14660, z: 1.05},
];
const MOVES = [3.2, 6.8, 14.8, 19.7, 25.3, 31.5];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 4.0, src: SFX('pop'), vol: 0.3},
  {t: 5.7, src: SFX('pop'), vol: 0.3},
  {t: 12.0, src: SFX('coins'), vol: 0.4},
  {t: 16.5, src: SFX('coins'), vol: 0.45},
  {t: 22.3, src: SFX('tick'), vol: 0.3},
  {t: 23.4, src: SFX('thud'), vol: 0.4},
  {t: 29.9, src: SFX('chime'), vol: 0.35},
];

export const Tall: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={41} frames={TALL_FRAMES} music={music} wide={wide} hook={{line1: 'TALL PEOPLE GET', line2: 'PAID MORE. HERE\'S WHY', until: 3.0}} />
);
