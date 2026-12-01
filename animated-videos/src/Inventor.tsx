import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Backdrop, Bars, C, Camera, Caption, Cross, Crowd, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, WordBox, clamp, fade, fadeOut, fr, pop, useSec} from './LineKit';
import cleanWarp from './inventor-warp-clean.json';

// V2, vertical-first (1080x1920) with a horizontal cut. Two takes share one layout:
//  edgy  = public/vo14 ("...than the broke-ass genius sitting in the front row.")
//  clean = public/vo15 ("...than the poor kid who's a genius.")  — TikTok-friendly
// Source: Bell, Chetty, Jaravel, Petkova & Van Reenen (2019), "Who Becomes an Inventor in America? The Importance of
// Exposure to Innovation", QJE: high-scoring low-income children (top 5% in 3rd-grade math) are about as likely to
// become inventors as below-average high-income children; children from top-1% families are ~10x as likely to invent
// as those from below-median families; exposure to inventors in childhood predicts inventing, often in the same field.
export const INVENTOR_FRAMES = fr(53.5);

const pairs = (take: 'edgy' | 'clean'): [number, number][] => (take === 'clean' ? (cleanWarp as [number, number][]) : [[0, 0], [60, 60]]);
const warp = (t: number, P: [number, number][], from: 0 | 1) => {
  const to = 1 - from;
  for (let i = 1; i < P.length; i++) {
    if (t <= P[i][from] || i === P.length - 1) return P[i - 1][to] + ((t - P[i - 1][from]) * (P[i][to] - P[i - 1][to])) / (P[i][from] - P[i - 1][from] || 1);
  }
  return t;
};

const Paper: React.FC<{x: number; y: number; grade: string; s: number; at: number; good?: boolean}> = ({x, y, grade, s, at, good}) => {
  const p = pop(s, at);
  return (
    <div style={{position: 'absolute', left: x - 70, top: y - 90, width: 140, height: 180, borderRadius: 10, border: `4px solid ${good ? C.line : '#7A7A7A'}`, background: '#050505', opacity: Math.min(1, p * 1.4), scale: `${0.85 + 0.15 * p}`, rotate: good ? '4deg' : '-6deg', filter: good ? GLOW : undefined}}>
      {[30, 50, 70].map((t) => <div key={t} style={{position: 'absolute', left: 18, right: 18, top: t, height: 5, borderRadius: 3, background: good ? '#9A9A9A' : '#4A4A4A'}} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 72, color: good ? '#F4F4F4' : '#8A8A8A'}}>{grade}</div>
    </div>
  );
};
const Desk: React.FC<{x: number; y: number; s: number; at: number}> = ({x, y, s, at}) => (
  <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: fade(s, at)}}>
    <path d={`M ${x - 110} ${y - 90} H ${x + 110} M ${x - 95} ${y - 90} V ${y} M ${x + 95} ${y - 90} V ${y}`} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

const World: React.FC<{s: number}> = ({s}) => {
  const climb = interpolate(s, [7.4, 8.4], [0, 1], clamp);
  const find = interpolate(s, [46.2, 47.6], [0, 1], {...clamp, easing: (t: number) => 1 - (1 - t) ** 3});
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={18500} n={280} />

      {/* A — hook (0,0): rich kid who failed math vs the genius in the front row */}
      <Ground y={420} x0={-600} x1={600} s={s} at={-1} />
      <Spot x={-220} y={420} op={0.4 + 0.6 * fade(s, 2.9, 0.6)} w={330} />
      <Pawn x={-220} y={420} h={230} look="hero" tie op={1} bob={Math.sin(s * 2.4) * 3} />
      <Paper x={-60} y={250} grade="F" s={s} at={0.9} />
      <Desk x={230} y={420} s={s} at={-1} />
      <Pawn x={230} y={420} h={210} look="line" op={1} />
      <Paper x={390} y={250} grade="A+" good s={s} at={4.4} />
      <Icon name="bulb" x={-220} y={-60} size={150} s={s} at={3.0} />
      <Pill x={-220} y={-200} text="INVENTOR" size={34} look="solid" s={s} at={3.1} />
      <Pill x={230} y={40} text="GENIUS" size={32} s={s} at={4.5} />
      <Caption x={-220} y={445} text="RICH KID" s={s} at={0.2} size={26} />
      <Caption x={230} y={445} text="FRONT ROW" s={s} at={5.6} size={26} />

      {/* B — "talent decides who wins" (0,2400) */}
      <Pill x={0} y={1880} text="TALENT DECIDES WHO WINS?" size={34} s={s} at={7.0} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: GLOW, opacity: fade(s, 6.5)}}>
        <path d="M -380 2750 H -180 V 2600 H 20 V 2450 H 220 V 2300 H 400" fill="none" stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <Pawn x={-280 + climb * 430} y={2750 - Math.min(3, Math.floor(climb * 3.999)) * 150} h={150} look="hero" op={fade(s, 6.4)} />
      <Icon name="star" x={350} y={2150} size={120} s={s} at={8.4} label="WIN" />
      <Icon name="eye" x={-260} y={2240} size={120} s={s} at={10.2} label="SOMEONE NOTICES" />
      <Caption x={-280} y={2780} text="BE SMART ENOUGH" s={s} at={9.0} size={24} />

      {/* C — the study (0,4800) */}
      <Pill x={0} y={4230} text="ECONOMIST RAJ CHETTY" size={32} s={s} at={11.6} />
      <Pawn x={0} y={4560} h={210} look="hero" op={fade(s, 12.2)} />
      <Crowd x={-190} y={4560} n={1} gap={0} h={150} s={s} at={13.3} ghost={false} />
      <Crowd x={190} y={4560} n={1} gap={0} h={150} s={s} at={13.4} ghost={false} />
      <Caption x={0} y={4585} text="AND HIS TEAM" s={s} at={13.4} size={24} />
      <Paper x={-250} y={4880} grade="92" good s={s} at={14.2} />
      <Caption x={-250} y={4990} text="CHILDHOOD MATH" s={s} at={14.6} size={22} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={-140} y1={4880} x2={-140 + 260 * fade(s, 15.2, 0.5)} y2={4880} stroke={C.line} strokeWidth={4} strokeDasharray="12 10" />
      </svg>
      <Icon name="bulb" x={250} y={4880} size={150} s={s} at={15.6} label="PATENTS AS ADULTS" />

      {/* D — equal odds (0,7300) */}
      <Pill x={0} y={6700} text="SAME ODDS OF INVENTING" size={32} look="solid" s={s} at={20.8} />
      <Paper x={-250} y={6960} grade="A+" good s={s} at={17.6} />
      <Caption x={-250} y={7070} text="POOR · TOP 5% IN MATH" s={s} at={17.8} size={22} />
      <Paper x={250} y={6960} grade="D" s={s} at={22.5} />
      <Caption x={250} y={7070} text="RICH · BELOW AVERAGE" s={s} at={22.7} size={22} />
      <Bars x={-335} y={7600} max={10} h={300} w={170} gap={330} s={s} at={20.9} items={[
        {label: 'GENIUS', value: 6, text: () => ''},
        {label: 'BELOW AVERAGE', value: 6, text: () => ''},
      ]} />
      <div style={{position: 'absolute', left: 0, top: 7450, translate: '-50% -50%', fontFamily: FONT, fontWeight: 800, fontSize: 110, color: '#EDEDED', opacity: fade(s, 21.2)}}>=</div>

      {/* E — 10x (0,9800) */}
      <Pill x={0} y={9180} text="RICHEST 1% VS BELOW THE MIDDLE" size={28} s={s} at={24.9} />
      <Bars x={-300} y={10150} max={10} h={620} w={190} gap={230} s={s} at={25.6} items={[
        {label: 'BELOW THE MIDDLE', value: 1, text: () => '1×'},
        {label: 'RICHEST 1%', value: 10, text: (v) => `${Math.max(1, Math.round(v))}×`},
      ]} />
      <Caption x={0} y={9260} text="LIKELIHOOD OF INVENTING" s={s} at={27.2} size={22} />

      {/* F — you can't become what you've never seen (0,12300) */}
      <Icon name="eye" x={0} y={11760} size={170} s={s} at={30.8} />
      <Cross x={0} y={11760} size={190} s={s} at={32.2} />
      <Caption x={0} y={11870} text="NEVER SEEN" s={s} at={32.3} size={26} />
      <Ground y={12500} x0={-600} x1={600} s={s} at={32.6} />
      <Crowd x={-400} y={12500} n={2} gap={150} h={170} s={s} at={33.6} walk={-500} ghost={false} />
      <Crowd x={250} y={12500} n={2} gap={150} h={170} s={s} at={33.7} walk={500} ghost={false} />
      {[-400, -250, 250, 400].map((x, i) => <Icon key={x} name="bulb" x={x} y={12240} size={70} s={s} at={34.0 + i * 0.08} />)}
      <Pawn x={0} y={12500} h={210} look="hero" op={fade(s, 32.8)} />
      <Icon name="bulb" x={0} y={12180} size={110} s={s} at={34.7} />
      <Pill x={0} y={12620} text="SAME FIELD" size={30} look="solid" s={s} at={36.5} />

      {/* G — money helps, exposure matters more (0,14800) */}
      <Icon name="coin" x={-250} y={14300} size={140} s={s} at={38.4} dim={s > 40.8} label="MONEY HELPS" />
      <WordBox x={150} y={14330} w={420} h={150} text="EXPOSURE" size={54} solid s={s} at={40.9} />
      <Ground y={15050} x0={-600} x1={600} s={s} at={41.3} />
      <Pawn x={-220} y={15050} h={200} look="hero" op={fade(s, 41.5)} />
      <Pawn x={-30} y={15050} h={150} look="line" op={fade(s, 41.6)} />
      <Icon name="door" x={260} y={14930} size={220} s={s} at={42.3} />
      <Pill x={260} y={14740} text="IT'S POSSIBLE" size={28} s={s} at={42.7} />

      {/* H — go find the builders (0,17200) */}
      <Ground y={17450} x0={-600} x1={600} s={s} at={43.6} />
      <Pawn x={-320 + find * 270} y={17450} h={190} look="hero" op={fade(s, 43.7)} bob={find > 0 && find < 1 ? Math.abs(Math.sin(s * 9)) * 7 : 0} />
      <Caption x={-300} y={17475} text="NOBODY BUILDS" s={s} at={44.2} size={22} dim={s > 46.2} />
      <Crowd x={100} y={17450} n={3} gap={130} h={170} s={s} at={46.4} ghost={false} idle={3} />
      {[100, 230, 360].map((x, i) => <Icon key={x} name={(['briefcase', 'chart', 'bulb'] as const)[i]} x={x} y={17200} size={70} s={s} at={46.7 + i * 0.1} />)}
      <div style={{position: 'absolute', left: 0, top: 16800, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 78, lineHeight: 1.08, letterSpacing: '0.02em', color: '#F6F6F6', opacity: pop(s, 47.9), scale: `${0.92 + 0.08 * pop(s, 47.9)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        TALENT WAS NEVER
        <br />
        THE MISSING PIECE.
      </div>
    </>
  );
};

// layout times follow the edgy take (vo14)
const CAM_LAYOUT = [
  {t: 0, x: 0, y: 160, z: 1.05}, // both kids
  {t: 2.6, x: -60, y: 120, z: 1.1},
  {t: 3.2, x: -150, y: 60, z: 1.15}, // rich kid becomes the inventor
  {t: 4.1, x: -140, y: 70, z: 1.17},
  {t: 4.7, x: 90, y: 200, z: 1.1}, // the genius in the front row
  {t: 5.9, x: 100, y: 210, z: 1.12},
  {t: 6.6, x: 0, y: 2420, z: 1.0}, // talent decides who wins
  {t: 10.9, x: 0, y: 2420, z: 1.05},
  {t: 11.6, x: 0, y: 4560, z: 1.08}, // Chetty
  {t: 13.9, x: 0, y: 4600, z: 1.1},
  {t: 14.5, x: 0, y: 4760, z: 1.0}, // math -> patents
  {t: 17.2, x: 0, y: 4770, z: 1.04},
  {t: 17.9, x: -150, y: 7050, z: 1.1}, // poor genius
  {t: 20.4, x: -140, y: 7100, z: 1.08},
  {t: 21.1, x: 0, y: 7250, z: 0.98}, // equal
  {t: 22.4, x: 0, y: 7250, z: 1.0},
  {t: 23.0, x: 120, y: 7200, z: 1.06}, // rich, below average
  {t: 24.4, x: 110, y: 7230, z: 1.08},
  {t: 25.1, x: 0, y: 9720, z: 1.0}, // 10x
  {t: 29.4, x: 0, y: 9740, z: 1.05},
  {t: 30.1, x: 0, y: 11980, z: 1.1}, // never seen
  {t: 32.9, x: 0, y: 12080, z: 1.1},
  {t: 33.6, x: 0, y: 12250, z: 1.0}, // around inventors
  {t: 37.4, x: 0, y: 12260, z: 1.05},
  {t: 38.1, x: -100, y: 14400, z: 1.1}, // money helps
  {t: 40.5, x: 0, y: 14420, z: 1.1},
  {t: 41.2, x: 0, y: 14680, z: 1.0}, // exposure, it's possible
  {t: 43.4, x: 0, y: 14700, z: 1.04},
  {t: 44.0, x: -120, y: 17280, z: 1.12}, // nobody builds
  {t: 45.8, x: -100, y: 17280, z: 1.14},
  {t: 46.6, x: 0, y: 17150, z: 1.0}, // go find them -> closing line
  {t: 53.5, x: 0, y: 17120, z: 1.06},
];
type Cue = {t: number; src: string; vol?: number};
const SFX = (n: string) => `sfx-soft/${n}.wav`;
const MOVES = [3.2, 4.7, 6.6, 11.6, 14.5, 17.9, 21.1, 25.1, 30.1, 33.6, 38.1, 41.2, 44.0, 46.6];
const CUES_LAYOUT: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 3.0, src: SFX('chime'), vol: 0.3},
  {t: 4.5, src: SFX('pop'), vol: 0.28},
  {t: 21.2, src: SFX('thud'), vol: 0.4},
  {t: 26.4, src: SFX('thud'), vol: 0.42},
  {t: 32.2, src: SFX('tick'), vol: 0.3},
  {t: 40.9, src: SFX('pop'), vol: 0.3},
  {t: 47.9, src: SFX('thud'), vol: 0.55},
];

// TikTok-style hook title: big bold text in the top safe area for the first seconds
const HookTitle: React.FC<{t: number; end: number}> = ({t, end}) => {
  const p = pop(t, 0.05);
  const o = Math.min(1, p * 1.5) * fadeOut(t, end, 0.4);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 150, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 58, lineHeight: 1.08, letterSpacing: '0.01em', color: '#FFFFFF', opacity: o, scale: `${0.94 + 0.06 * p}`, filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.35)) drop-shadow(0 4px 0 rgba(0,0,0,0.9))'}}>
      THE RICH KID WHO FAILED MATH
      <br />
      <span style={{display: 'inline-block', marginTop: 10, background: '#F4F4F4', color: '#000', padding: '4px 18px', borderRadius: 10}}>BEATS THE BROKE GENIUS</span>
    </div>
  );
};

export const Inventor: React.FC<{take?: 'edgy' | 'clean'; music?: 'loud' | 'none'; wide?: boolean; tiktok?: boolean}> = ({take = 'edgy', music = 'loud', wide = false, tiktok = false}) => {
  const P = pairs(take);
  const t = useSec();
  const s = warp(t, P, 1); // layout time
  let cam = CAM_LAYOUT.map((k) => ({...k, t: warp(k.t, P, 0)}));
  if (wide) cam = cam.map((k) => ({...k, y: k.y - 75, z: 1 + (k.z - 1) * 0.35}));
  if (tiktok) cam = cam.map((k, i) => (i < 6 ? {...k, x: k.x * 0.35, y: k.y - 50, z: Math.min(k.z, 1.06)} : {...k, x: k.x * 0.4}));
  const cues = CUES_LAYOUT.map((c) => ({...c, t: warp(c.t, P, 0)}));
  const n = take === 'clean' ? 15 : 14;
  const endAt = warp(52.6, P, 0);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile(`vo${n}/voiceover.wav`)} />
      {music === 'loud' && <Audio src={staticFile(`music/song-bed-${n}-loud.wav`)} volume={0.55} />}
      {cues.map((c, i) => (
        <Sequence key={i} from={fr(c.t)} layout="none">
          <Audio src={staticFile(c.src)} volume={c.vol ?? 1} />
        </Sequence>
      ))}
      <AbsoluteFill style={{opacity: fadeOut(t, endAt, 0.9)}}>
        <Backdrop dots={false} />
        <Camera keys={cam} cy={wide ? 0.5 : tiktok ? 0.375 : 0.38} fit={wide ? 0.78 : tiktok ? 1.08 : 0.92} grid={false}>
          <World s={s} />
        </Camera>
        {tiktok && <HookTitle t={t} end={warp(5.9, P, 0)} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
