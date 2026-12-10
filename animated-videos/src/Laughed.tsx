import React from 'react';
import {Bubble, C, Caption, Cross, Dust, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "They laughed at the kid selling candy." 32 s. Script: public/vo44. Plain arithmetic on a stated example ("say"):
// 48 bars for $24, $1 each → $24 profit a box; 2 boxes a week → $48; × 36-week school year → $1,728. No outside statistics.
export const LAUGHED_FRAMES = fr(32.0);

const Bar: React.FC<{x: number; y: number; w?: number; op?: number; dim?: boolean}> = ({x, y, w = 70, op = 1, dim}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.18, width: w, height: w * 0.36, opacity: op * (dim ? 0.35 : 1)}}>
    <div style={{position: 'absolute', left: '12%', right: '12%', top: 0, bottom: 0, border: `3px solid ${C.line}`, borderRadius: 4, boxSizing: 'border-box', boxShadow: dim ? undefined : '0 0 10px rgba(255,255,255,0.3)'}} />
    <div style={{position: 'absolute', left: 0, width: '12%', top: '15%', bottom: '15%', background: C.line, clipPath: 'polygon(0 0,100% 20%,100% 80%,0 100%)'}} />
    <div style={{position: 'absolute', right: 0, width: '12%', top: '15%', bottom: '15%', background: C.line, clipPath: 'polygon(0 20%,100% 0,100% 100%,0 80%)'}} />
  </div>
);

// A box of 48: 6 × 8 bars.
const Box: React.FC<{x: number; y: number; s: number; at: number; w?: number}> = ({x, y, s, at, w = 46}) => (
  <>
    {Array.from({length: 48}, (_, i) => (
      <Bar key={i} x={x + ((i % 6) - 2.5) * w * 1.1} y={y + Math.floor(i / 6) * w * 0.5} w={w} op={fade(s, at + i * 0.01, 0.2)} />
    ))}
  </>
);

// Laughing kids around the hero.
const Laughers: React.FC<{y: number; s: number; at: number; dim?: boolean}> = ({y, s, at, dim}) => (
  <>
    {[-300, 300].map((x, i) => (
      <React.Fragment key={x}>
        <Pawn x={x} y={y} h={150} look={dim ? 'ghost' : 'line'} op={fade(s, at + i * 0.1, 0.2)} />
        <Caption x={x} y={y - 230} text="HA HA" size={26} s={s} at={at + 0.2 + i * 0.15} dim={dim} />
      </React.Fragment>
    ))}
  </>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={15000} n={220} />

    {/* A — the kid with candy (0,860) */}
    <Laughers y={960} s={s} at={0.3} />
    <Spot x={0} y={960} w={240} />
    <Pawn x={0} y={960} h={190} look="hero" op={fade(s, 0.1, 0.2)} />
    {[0, 1, 2].map((i) => <Bar key={i} x={-60 + i * 60} y={1010} w={56} op={fade(s, 0.3 + i * 0.05, 0.2)} />)}
    <Pill x={0} y={1080} text="SCHOOL" size={28} s={s} at={1.6} />

    {/* B — the box math (0,2400) */}
    <Pill x={0} y={2010} text="THE MATH" size={30} look="solid" s={s} at={2.7} />
    <Box x={-190} y={2150} s={s} at={3.4} />
    <Caption x={-190} y={2370} text="48 BARS" size={24} s={s} at={3.9} />
    <Stat x={220} y={2250} value="$24" caption="THE BOX" size={120} s={s} at={4.8} />
    <Stat x={220} y={2500} value="$1" caption="EACH BAR" size={100} s={s} at={7.3} />
    <WordBox x={0} y={2700} w={560} h={110} text="$24 PROFIT A BOX" size={48} solid s={s} at={9.4} />

    {/* C — the school year (0,4800) */}
    <Pill x={0} y={4430} text="2 BOXES A WEEK" size={30} s={s} at={11.3} />
    <Stat x={-200} y={4620} value="$48" caption="A WEEK" size={120} s={s} at={12.7} />
    <Stat x={200} y={4620} value="× 36" caption="SCHOOL WEEKS" size={120} s={s} at={14.3} />
    <Stat x={0} y={4920} value="$1,728" caption="ONE SCHOOL YEAR" size={170} s={s} at={16.8} />

    {/* D — still laughing / what they missed (0,7200) */}
    <Laughers y={6900} s={s} at={18.8} dim={s > 20.2} />
    <Spot x={0} y={6900} w={220} />
    <Pawn x={0} y={6900} h={160} look="hero" op={fade(s, 18.8, 0.2)} />
    <Pill x={0} y={7010} text="WHAT THEY MISSED" size={28} look="solid" s={s} at={20.4} />
    <WordBox x={0} y={7180} w={460} h={100} text="PRICING" size={46} s={s} at={22.1} />
    <WordBox x={0} y={7310} w={460} h={100} text="SELLING" size={46} s={s} at={23.6} />
    <WordBox x={0} y={7440} w={460} h={100} text="NO → YES" size={46} solid s={s} at={25.3} />

    {/* E — the laughers learned nothing; loop (0,9700) */}
    <Pawn x={-170} y={9560} h={150} look="ghost" op={fade(s, 26.5, 0.2)} />
    <Pawn x={170} y={9560} h={150} look="ghost" op={fade(s, 26.6, 0.2)} />
    <WordBox x={0} y={9650} w={520} h={100} text="LEARNED" size={46} s={s} at={27.6} />
    <Cross x={0} y={9650} size={170} s={s} at={28.2} />
    <Bubble x={0} y={9790} text="WHO'S THE JOKE NOW?" size={38} s={s} at={29.0} />
    <Spot x={0} y={10030} w={220} />
    <Pawn x={0} y={10030} h={170} look="hero" op={fade(s, 29.3, 0.2)} />
    {[0, 1, 2].map((i) => <Bar key={i} x={-60 + i * 60} y={10080} w={56} op={fade(s, 29.5 + i * 0.05, 0.2)} />)}
  </>
);

const CAM = [
  {t: 0, x: 0, y: 860, z: 1.0},
  {t: 2.3, x: 0, y: 870, z: 1.05},
  {t: 2.6, x: 0, y: 2390, z: 1.0},
  {t: 10.9, x: 0, y: 2400, z: 1.05},
  {t: 11.2, x: 0, y: 4730, z: 1.0},
  {t: 18.4, x: 0, y: 4740, z: 1.05},
  {t: 18.7, x: 0, y: 7120, z: 1.0},
  {t: 26.1, x: 0, y: 7130, z: 1.05},
  {t: 26.4, x: 0, y: 9680, z: 1.0},
  {t: 32.0, x: 0, y: 9690, z: 1.05},
];
const MOVES = [2.6, 11.2, 18.7, 26.4];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 4.8, src: SFX('tick'), vol: 0.3},
  {t: 9.4, src: SFX('coins'), vol: 0.35},
  {t: 12.7, src: SFX('coins'), vol: 0.35},
  {t: 16.8, src: SFX('coins'), vol: 0.45},
  {t: 25.3, src: SFX('chime'), vol: 0.35},
  {t: 28.2, src: SFX('thud'), vol: 0.4},
  {t: 29.0, src: SFX('chime'), vol: 0.35},
];

export const Laughed: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={44} frames={LAUGHED_FRAMES} music={music} wide={wide} hook={{line1: 'THEY LAUGHED AT THE', line2: 'KID SELLING CANDY', until: 2.4}} />
);
