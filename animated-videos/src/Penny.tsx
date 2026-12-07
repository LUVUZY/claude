import React from 'react';
import {interpolate} from 'remotion';
import {Bubble, C, Caption, Cross, Dust, FONT, GLOW, Pawn, Pill, Stat, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "$1 million now or a penny doubled?" 34 s. Script: public/vo36. Plain arithmetic: a penny doubled daily is worth
// 2^(d-1) cents on day d — day 20 $5,242.88, day 27 $671,088.64, day 28 $1,342,177.28, day 30 $5,368,709.12.
// (5,368,709.12 − 671,088.64) / 5,368,709.12 = 87.5% of the final value arrives in the last 3 days.
export const PENNY_FRAMES = fr(34.0);

const value = (d: number) => 2 ** (d - 1) / 100;
const usd = (v: number) => `$${v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

const Coin: React.FC<{x: number; y: number; r: number; s: number; at: number}> = ({x, y, r, s, at}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `7px solid ${C.line}`, boxSizing: 'border-box', filter: GLOW, opacity: fade(s, at, 0.2), scale: `${s - at < 1.05 ? Math.max(0.05, Math.abs(Math.cos(Math.max(0, s - at) * 6))) : 1} 1`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: r * 0.8, color: '#F4F4F4'}}>1¢</div>
);

// 30 bars, height ∝ 2^(day-1); shows days 1..day, highlights `hi` (inclusive range).
const Days: React.FC<{x: number; y: number; day: number; s: number; at: number; hiFrom?: number; marker?: number; h?: number}> = ({x, y, day, s, at, hiFrom = 99, marker, h = 520}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: fade(s, at, 0.3)}}>
    {Array.from({length: 30}, (_, i) => {
      const d = i + 1;
      const on = d <= day;
      const bh = Math.max(4, (value(d) / value(30)) * h);
      const cur = d === Math.floor(day) || d >= hiFrom;
      return <div key={i} style={{position: 'absolute', left: x - 450 + i * 30, top: y - bh, width: 22, height: on ? bh : 4, background: cur && on ? '#FFFFFF' : on ? '#8C8C8C' : '#2A2A2A', boxShadow: cur && on ? '0 0 16px rgba(255,255,255,0.7)' : undefined, borderRadius: 3}} />;
    })}
    <div style={{position: 'absolute', left: x - 460, top: y + 6, width: 920, height: 3, background: '#5A5A5A'}} />
    {marker && <div style={{position: 'absolute', left: x - 450 + (marker - 1) * 30 + 9, top: y - 300, width: 4, height: 300, background: '#F4F4F4', opacity: fade(s, at + 0.5, 0.3)}} />}
  </div>
);

const DAY_T = [7.0, 7.4, 11.2, 11.5, 14.9, 15.1, 17.6, 17.8];
const DAY_V = [1, 20, 20, 27, 27, 28, 28, 30];

const World: React.FC<{s: number}> = ({s}) => {
  const day = Math.floor(interpolate(s, DAY_T, DAY_V, clamp));
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={8500} n={180} />

      {/* A — the choice (0,700) */}
      <Stat x={-230} y={600} value="$1,000,000" caption="RIGHT NOW" size={78} s={s} at={-1} dim={s > 6.2} />
      <Cross x={-230} y={600} size={220} s={s} at={6.2} />
      <Coin x={250} y={590} r={110} s={s} at={1.7} />
      <Pill x={250} y={760} text="×2 DAILY · 30 DAYS" size={24} s={s} at={2.3} />
      <Bubble x={-230} y={380} text="THE MILLION." size={40} s={s} at={4.8} />
      <WordBox x={0} y={950} w={420} h={110} text="BAD MOVE." size={50} solid s={s} at={6.1} />

      {/* B — the doubling (0,2400) */}
      <Caption x={0} y={1990} text={`DAY ${day}`} size={34} s={s} at={7.0} />
      <Stat x={0} y={2140} value={usd(value(day))} size={day >= 28 ? 120 : 104} s={s} at={7.0} />
      <Days x={0} y={2720} day={day} s={s} at={7.0} hiFrom={s > 19.5 ? 28 : 99} />
      <Pill x={0} y={2800} text="YOU'D FEEL STUPID" size={28} look="ghost" s={s} at={10.4} out={11.1} />
      <Pill x={0} y={2800} text="STILL UNDER $700K" size={28} look="ghost" s={s} at={12.5} out={14.8} />
      <Pill x={0} y={2800} text="87% CAME IN THE LAST 3 DAYS" size={28} look="solid" s={s} at={19.6} />

      {/* C — your business (0,4800) */}
      <Pill x={0} y={4360} text="YOUR BUSINESS" size={34} s={s} at={22.4} />
      {[1, 2, 4, 8].map((n, r) => (
        <React.Fragment key={n}>
          {Array.from({length: n}, (_, i) => (
            <Pawn key={i} x={(i - (n - 1) / 2) * 100} y={4560 + r * 150} h={100} look={r === 0 ? 'hero' : 'line'} op={fade(s, [24.6, 25.8, 26.2, 26.6][r] + i * 0.03, 0.2)} />
          ))}
        </React.Fragment>
      ))}
      <Pill x={0} y={5110} text="EVERY REFERRAL = A DOUBLING" size={30} look="solid" s={s} at={26.7} />

      {/* D — most people quit on day 20 (0,7200) */}
      <Days x={0} y={7380} day={s > 29.4 ? 30 : 20} s={s} at={27.0} marker={20} hiFrom={s > 29.4 ? 21 : 99} h={460} />
      <Pill x={-150} y={6830} text="MOST PEOPLE QUIT HERE" size={26} s={s} at={28.0} />
      <Pill x={0} y={7470} text="RIGHT BEFORE IT PAYS" size={30} look="solid" s={s} at={29.5} />
      <Bubble x={0} y={6700} text="THE MILLION… OR THE PENNY?" size={40} s={s} at={30.8} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 700, z: 1.0},
  {t: 2.0, x: 0, y: 700, z: 1.05},
  {t: 4.0, x: 0, y: 690, z: 1.02},
  {t: 4.5, x: 0, y: 690, z: 1.0},
  {t: 6.8, x: 0, y: 700, z: 1.04},
  {t: 7.0, x: 0, y: 2400, z: 1.0},
  {t: 21.8, x: 0, y: 2410, z: 1.05},
  {t: 22.2, x: 0, y: 4780, z: 1.0},
  {t: 26.9, x: 0, y: 4790, z: 1.05},
  {t: 27.2, x: 0, y: 7120, z: 1.0},
  {t: 34.0, x: 0, y: 7130, z: 1.05},
];
const MOVES = [7.0, 22.2, 27.2];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.1, src: SFX('riser'), vol: 0.3},
  {t: 1.7, src: SFX('coins'), vol: 0.35},
  {t: 6.1, src: SFX('thud'), vol: 0.45},
  {t: 7.4, src: SFX('tick'), vol: 0.3},
  {t: 11.5, src: SFX('tick'), vol: 0.3},
  {t: 15.1, src: SFX('thud'), vol: 0.45},
  {t: 17.8, src: SFX('coins'), vol: 0.45},
  {t: 26.7, src: SFX('pop'), vol: 0.3},
  {t: 29.5, src: SFX('chime'), vol: 0.35},
];

export const Penny: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={36} frames={PENNY_FRAMES} music={music} wide={wide} hook={{line1: '$1 MILLION NOW', line2: 'OR A PENNY DOUBLED?', until: 4.1}} />
);
