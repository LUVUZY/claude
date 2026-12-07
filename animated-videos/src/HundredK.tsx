import React from 'react';
import {interpolate} from 'remotion';
import {Caption, Cross, Dust, FONT, Pawn, Pill, Spot, Stat, WordBox, Bubble, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "$100K a year is just $274 a day". 32.8 s. Script: public/vo35. Plain arithmetic only:
// 100,000 / 365 = 273.97; 6 × $50 = 3 × $100 = 1 × $300 = $300 a day (≥ $274); $274 × 365 = $100,010.
export const HUNDREDK_FRAMES = fr(32.8);

const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
const Big: React.FC<{y: number; s: number; at: number; size: number; children: React.ReactNode}> = ({y, s, at, size, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, translate: '-50% -50%', whiteSpace: 'nowrap', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: '#F6F6F6', opacity: pop(s, at), scale: `${0.85 + 0.15 * pop(s, at)}`, filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.45))'}}>{children}</div>
);

const ROWS = [
  {y: 4560, n: 6, eq: '6 × $50', at: 7.2},
  {y: 4800, n: 3, eq: '3 × $100', at: 9.9},
  {y: 5040, n: 1, eq: '1 × $300', at: 12.7},
];

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={13500} n={200} />

    {/* A — a hundred thousand a year (0,700) */}
    <Stat x={0} y={560} value={money(interpolate(s, [0, 1.9], [0, 100000], {...clamp, easing: (t) => 1 - (1 - t) ** 2}))} caption="A YEAR" size={170} s={s} at={-1} />
    <Spot x={0} y={950} w={260} />
    <Pawn x={0} y={950} h={150} look="ghost" />
    <Pill x={0} y={1080} text="SOUNDS IMPOSSIBLE" size={30} look="ghost" s={s} at={1.6} />

    {/* B — divide by 365 (0,2400) */}
    <Pill x={0} y={2130} text="$100,000 ÷ 365 DAYS" size={34} s={s} at={3.6} />
    <Stat x={0} y={2400} value="$274" size={280} s={s} at={5.0} />
    <Caption x={0} y={2560} text="A DAY" size={30} s={s} at={6.4} />

    {/* C — three ways to $300 a day (0,4800) */}
    {ROWS.map((r) => (
      <React.Fragment key={r.eq}>
        {Array.from({length: r.n}, (_, i) => (
          <Pawn key={i} x={-120 - i * 62} y={r.y + 40} h={100} look={r.n === 1 ? 'hero' : 'line'} op={fade(s, r.at + i * 0.05, 0.2)} />
        ))}
        <div style={{position: 'absolute', left: 20, top: r.y, translate: '0 -50%', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 66, color: '#F6F6F6', opacity: pop(s, r.at), filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.4))'}}>
          {r.eq} <span style={{color: '#9A9A9A', fontSize: '0.6em'}}>= $300</span>
        </div>
      </React.Fragment>
    ))}
    <Pill x={0} y={5230} text="EVERY SINGLE DAY" size={34} look="solid" s={s} at={15.0} />

    {/* D — not an audience: one yes (0,7200) */}
    <WordBox x={0} y={6930} w={560} h={120} text="BIG AUDIENCE" size={48} s={s} at={16.8} />
    <Cross x={0} y={6930} size={230} s={s} at={17.3} />
    <Spot x={0} y={7380} w={300} />
    <Pawn x={0} y={7380} h={170} look="hero" op={fade(s, 18.3, 0.3)} />
    <Bubble x={90} y={7150} text="YES" size={46} s={s} at={19.5} />
    <Pill x={0} y={7500} text="ONE STRANGER · TODAY" size={30} s={s} at={18.6} />

    {/* E — understood at a glance (0,9700) */}
    <WordBox x={0} y={9420} w={560} h={120} text="WHAT YOU MADE" size={46} s={s} at={21.5} />
    <Cross x={0} y={9420} size={230} s={s} at={21.9} />
    <WordBox x={0} y={9610} w={860} h={130} text="WHAT THEY GET AT A GLANCE" size={42} solid s={s} at={22.9} />
    <Pill x={0} y={9790} text="IF THEY THINK, THEY SCROLL" size={30} look="ghost" s={s} at={25.0} />
    <Big y={9950} s={s} at={26.8} size={86}>MAKE IT OBVIOUS</Big>

    {/* F — the loop (0,12200) */}
    <Big y={11990} s={s} at={27.7} size={70}>$100K ISN'T A DREAM.</Big>
    <div style={{position: 'absolute', left: 0, top: 12150, translate: '-50% -50%', whiteSpace: 'nowrap', background: '#F4F4F4', color: '#000', padding: '6px 30px', borderRadius: 14, fontFamily: FONT, fontWeight: 900, fontSize: 96, opacity: pop(s, 29.9), scale: `${0.85 + 0.15 * pop(s, 29.9)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.5))'}}>$274 A DAY.</div>
    <Caption x={0} y={12300} text="$274 × 365 = $100,010" size={26} s={s} at={30.8} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 700, z: 1.0},
  {t: 1.2, x: 0, y: 700, z: 1.05},
  {t: 2.2, x: 0, y: 720, z: 1.02},
  {t: 2.6, x: 0, y: 740, z: 1.0},
  {t: 3.0, x: 0, y: 2380, z: 1.0},
  {t: 6.3, x: 0, y: 2390, z: 1.06},
  {t: 6.7, x: 0, y: 4800, z: 1.0},
  {t: 15.8, x: 0, y: 4810, z: 1.05},
  {t: 16.2, x: 0, y: 7200, z: 1.0},
  {t: 19.6, x: 0, y: 7210, z: 1.05},
  {t: 20.0, x: 0, y: 9690, z: 1.0},
  {t: 27.2, x: 0, y: 9700, z: 1.05},
  {t: 27.5, x: 0, y: 12160, z: 1.0},
  {t: 32.8, x: 0, y: 12170, z: 1.06},
];
const MOVES = [3.0, 6.7, 16.2, 20.0, 27.5];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.1, src: SFX('riser'), vol: 0.3},
  {t: 1.9, src: SFX('coins'), vol: 0.4},
  {t: 5.0, src: SFX('thud'), vol: 0.45},
  {t: 7.2, src: SFX('pop'), vol: 0.3},
  {t: 9.9, src: SFX('pop'), vol: 0.3},
  {t: 12.7, src: SFX('pop'), vol: 0.35},
  {t: 17.3, src: SFX('tick'), vol: 0.3},
  {t: 19.5, src: SFX('chime'), vol: 0.3},
  {t: 21.9, src: SFX('tick'), vol: 0.3},
  {t: 26.8, src: SFX('thud'), vol: 0.45},
  {t: 29.9, src: SFX('coins'), vol: 0.4},
];

export const HundredK: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={35} frames={HUNDREDK_FRAMES} music={music} wide={wide} hook={{line1: '$100K A YEAR', line2: 'IS JUST $274 A DAY', until: 3.0}} />
);
