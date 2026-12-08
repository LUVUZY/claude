import React from 'react';
import {Bubble, C, Caption, Cross, Dust, Icon, Pill, Stat, WordBox, fade, fr } from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "The richest business in your town is the most boring one." 38 s. Script: public/vo39.
// Plain arithmetic on a stated example ("say"): $150 × 5 calls = $750 a day; × 250 work days = $187,500 a year in revenue.
// Fact: US Bureau of Labor Statistics, Occupational Outlook Handbook (plumbers, pipefitters and steamfitters):
// about 44,000 openings projected each year, on average, over 2024–34.
export const BORING_FRAMES = fr(38.0);

// A row of town buildings; `hi` is lit.
const Town: React.FC<{y: number; s: number; at: number; hi?: number}> = ({y, s, at, hi = -1}) => (
  <>
    {(['house', 'building', 'house', 'bank', 'house'] as const).map((n, i) => (
      <Icon key={i} name={n} x={(i - 2) * 170} y={y} size={130} s={s} at={at + i * 0.08} dim={hi >= 0 && i !== hi} />
    ))}
  </>
);

// Water dripping from a ceiling line.
const Drips: React.FC<{y: number; s: number; at: number}> = ({y, s, at}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: fade(s, at, 0.3)}}>
    <div style={{position: 'absolute', left: -300, top: y, width: 600, height: 4, background: C.line, borderRadius: 2}} />
    {[-200, -80, 40, 160].map((x, i) => {
      const p = ((s - at) * 0.9 + i * 0.27) % 1;
      return <div key={i} style={{position: 'absolute', left: x - 9, top: y + 10 + p * 230, width: 22, height: 32, borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%', background: C.line, boxShadow: '0 0 12px rgba(255,255,255,0.6)', opacity: s < at ? 0 : 1 - p}} />;
    })}
  </div>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={16000} n={240} />

    {/* A — your town (0,760) */}
    <Town y={720} s={s} at={0.3} hi={s > 1.9 ? 1 : -1} />
    <Pill x={0} y={900} text="YOUR TOWN" size={30} s={s} at={0.6} />
    <Caption x={0} y={1000} text="THE RICHEST ONE?" size={26} s={s} at={1.9} />

    {/* B — not an app, a plumber (0,2400) */}
    <WordBox x={0} y={2060} w={420} h={110} text="AN APP" size={46} s={s} at={3.4} />
    <Cross x={0} y={2060} size={190} s={s} at={4.2} />
    <WordBox x={0} y={2210} w={640} h={110} text="A CLOTHING BRAND" size={46} s={s} at={4.4} />
    <Cross x={0} y={2210} size={190} s={s} at={5.2} />
    <WordBox x={0} y={2380} w={520} h={130} text="A PLUMBER" size={60} solid s={s} at={5.9} />
    <Drips y={2490} s={s} at={8.5} />
    <Bubble x={0} y={2790} text="NOBODY COMPARES PRICES" size={38} s={s} at={6.9} />

    {/* C — one day (0,4800) */}
    <Stat x={0} y={4520} value="$150" caption="PER CALL" size={120} s={s} at={12.0} />
    <Pill x={0} y={4740} text="× 5 CALLS A DAY" size={32} s={s} at={13.4} />
    <Stat x={0} y={4960} value="$750" caption="A DAY" size={140} s={s} at={15.0} />

    {/* D — one year, one van (0,7200) */}
    <Pill x={0} y={6880} text="× 250 WORK DAYS" size={32} s={s} at={16.5} />
    <Stat x={0} y={7110} value="$187,500" caption="A YEAR COMING IN" size={140} s={s} at={19.4} />
    <Icon name="car" x={0} y={7420} size={170} s={s} at={23.3} />
    <Pill x={0} y={7560} text="FROM ONE VAN" size={30} look="solid" s={s} at={23.5} />

    {/* E — demand (0,9700) */}
    <Stat x={0} y={9560} value="44,000" caption="PLUMBER JOBS OPENING EVERY YEAR" size={150} s={s} at={26.0} />
    <Caption x={0} y={9800} text="SOURCE: US BUREAU OF LABOR STATISTICS" size={20} s={s} at={26.8} />

    {/* F — the lesson (0,12200) */}
    <Pill x={0} y={11930} text="BORING BUSINESSES DON'T SELL" size={28} s={s} at={29.3} />
    <WordBox x={0} y={12090} w={560} h={120} text="EXCITEMENT" size={54} s={s} at={30.5} />
    <Cross x={0} y={12090} size={210} s={s} at={31.0} />
    <Pill x={0} y={12240} text="THEY SELL" size={28} s={s} at={31.4} />
    <WordBox x={0} y={12390} w={920} h={130} text="PROBLEMS THAT CAN'T WAIT" size={48} solid s={s} at={32.0} />

    {/* G — the loop (0,14700) */}
    <Bubble x={0} y={14600} text="THE MOST BORING BUSINESS IN YOUR TOWN?" size={34} s={s} at={34.3} />
    <Town y={14880} s={s} at={35.2} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 820, z: 1.0},
  {t: 3.0, x: 0, y: 830, z: 1.05},
  {t: 3.3, x: 0, y: 2530, z: 1.0},
  {t: 10.0, x: 0, y: 2545, z: 1.05},
  {t: 10.3, x: 0, y: 4760, z: 1.0},
  {t: 16.0, x: 0, y: 4770, z: 1.05},
  {t: 16.3, x: 0, y: 7230, z: 1.0},
  {t: 24.5, x: 0, y: 7240, z: 1.05},
  {t: 24.8, x: 0, y: 9680, z: 1.0},
  {t: 29.0, x: 0, y: 9690, z: 1.05},
  {t: 29.3, x: 0, y: 12160, z: 1.0},
  {t: 33.5, x: 0, y: 12170, z: 1.05},
  {t: 33.8, x: 0, y: 14670, z: 1.0},
  {t: 38.0, x: 0, y: 14680, z: 1.05},
];
const MOVES = [3.3, 10.3, 16.3, 24.8, 29.3, 33.8];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.1, src: SFX('riser'), vol: 0.3},
  {t: 4.2, src: SFX('thud'), vol: 0.35},
  {t: 5.2, src: SFX('thud'), vol: 0.35},
  {t: 5.9, src: SFX('chime'), vol: 0.35},
  {t: 12.0, src: SFX('coins'), vol: 0.3},
  {t: 15.0, src: SFX('coins'), vol: 0.35},
  {t: 19.4, src: SFX('coins'), vol: 0.45},
  {t: 26.0, src: SFX('thud'), vol: 0.45},
  {t: 31.0, src: SFX('thud'), vol: 0.4},
  {t: 32.0, src: SFX('chime'), vol: 0.35},
];

export const Boring: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={39} frames={BORING_FRAMES} music={music} wide={wide} hook={{line1: 'THE RICHEST BUSINESS', line2: 'IN YOUR TOWN IS BORING', until: 3.0}} />
);
