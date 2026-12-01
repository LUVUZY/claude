import React from 'react';
import {interpolate} from 'remotion';
import {Bubble, C, Caption, Cross, Crowd, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, Stat, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Straight-A kid works for the C student". Script: public/vo18.
// Sources: Thomas J. Stanley, The Millionaire Mind (2000): survey of 733 US millionaires, average college GPA 2.92.
// Karen Arnold, Lives of Promise (1995): followed 81 Illinois valedictorians; most succeeded professionally but few
// became field-changing "visionaries".
export const GRADES_FRAMES = fr(52.5);

const Paper: React.FC<{x: number; y: number; grade: string; s: number; at: number; good?: boolean; w?: number}> = ({x, y, grade, s, at, good, w = 120}) => {
  const p = pop(s, at);
  const h = w * 1.3;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 10, border: `4px solid ${good ? C.line : '#7A7A7A'}`, background: '#050505', opacity: Math.min(1, p * 1.4), scale: `${0.85 + 0.15 * p}`, rotate: good ? '4deg' : '-5deg', filter: good ? GLOW : undefined}}>
      {[0.18, 0.3, 0.42].map((t) => <div key={t} style={{position: 'absolute', left: w * 0.14, right: w * 0.14, top: h * t, height: 4, borderRadius: 2, background: good ? '#9A9A9A' : '#4A4A4A'}} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.5, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: w * 0.5, color: good ? '#F4F4F4' : '#9A9A9A'}}>{grade}</div>
    </div>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  const climb = interpolate(s, [7.0, 9.9], [0, 1], clamp);
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={21000} n={300} />

      {/* A — hook: the C student is the boss, the straight-A kid works for him */}
      <Spot x={-150} y={170} op={0.5 + 0.5 * fade(s, 1.8)} w={280} />
      <div style={{position: 'absolute', left: -330, top: 170, width: 360, height: 6, background: '#BDBDBD', borderRadius: 3, opacity: fade(s, 1.9)}} />
      <Pawn x={-150} y={170} h={200} look="hero" tie op={1} bob={Math.sin(s * 2.4) * 3} />
      <Paper x={-300} y={70} grade="C" s={s} at={2.8} w={100} />
      <Caption x={-150} y={190} text="THE BOSS" s={s} at={2.2} size={22} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: fade(s, 2.2)}}>
        <path d="M -150 230 V 280 H 160 V 300" fill="none" stroke="#8A8A8A" strokeWidth={4} strokeDasharray="10 8" />
      </svg>
      <Ground y={480} x0={-600} x1={600} s={s} at={-1} />
      <Pawn x={160} y={480} h={170} look="line" cap op={1} />
      <Paper x={310} y={400} grade="A+" good s={s} at={0.3} w={100} />
      <Icon name="briefcase" x={40} y={440} size={70} s={s} at={2.1} />
      <Caption x={160} y={505} text="STRAIGHT-A KID" s={s} at={0.5} size={22} />

      {/* B — "good grades = good life" (0,2400) */}
      <Pill x={0} y={2000} text="GOOD GRADES = GOOD LIFE?" size={32} s={s} at={4.6} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: GLOW, opacity: fade(s, 4.4)}}>
        <path d="M -380 2750 H -220 V 2600 H -20 V 2450 H 180 V 2300 H 380" fill="none" stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <Pawn x={-300 + climb * 560} y={2750 - Math.min(3, Math.floor(climb * 3.999)) * 150} h={140} look="hero" cap op={fade(s, 4.5)} />
      <Icon name="doc" x={-120} y={2470} size={90} s={s} at={7.1} label="STUDY" />
      <Paper x={80} y={2320} grade="A" good s={s} at={8.4} w={80} />
      <Icon name="coin" x={300} y={2190} size={100} s={s} at={9.4} label="MONEY?" />

      {/* C — Stanley's millionaires (0,4800) */}
      <Pill x={0} y={4280} text="RESEARCHER THOMAS STANLEY" size={28} s={s} at={10.8} />
      <Crowd x={-360} y={4620} n={7} gap={120} h={140} s={s} at={12.8} ghost={false} walk={-500} />
      {[-360, -240, -120, 0, 120, 240, 360].map((x, i) => <Icon key={x} name="coin" x={x} y={4420} size={50} s={s} at={13.9 + i * 0.05} />)}
      <Caption x={0} y={4645} text="HUNDREDS OF MILLIONAIRES" s={s} at={13.6} size={22} />
      <Stat x={0} y={4900} value={(Math.round(interpolate(s, [16.4, 17.4], [4.0, 2.9], clamp) * 10) / 10).toFixed(1)} caption="AVERAGE COLLEGE GPA" size={120} s={s} at={15.0} />
      <Pill x={250} y={4880} text="≈ B−" size={34} look="solid" s={s} at={19.0} />

      {/* D — Arnold's valedictorians (0,7300) */}
      <Pill x={0} y={6800} text="KAREN ARNOLD · 81 VALEDICTORIANS" size={26} s={s} at={20.4} />
      <Ground y={7450} x0={-600} x1={600} s={s} at={21.5} />
      {[-360, -240, -120, 0, 120, 240, 360].map((x, i) => (
        <React.Fragment key={x}>
          <Pawn x={x} y={7450} h={140} cap look={s > 26.2 && i !== 3 ? 'ghost' : 'line'} op={fade(s, 21.6 + i * 0.06)} />
          <Icon name="briefcase" x={x} y={7250} size={56} s={s} at={24.2 + i * 0.06} dim={s > 26.2} />
        </React.Fragment>
      ))}
      <Caption x={0} y={7475} text="GOOD JOBS · STABLE LIVES" s={s} at={24.7} size={22} />
      <Icon name="bulb" x={0} y={7060} size={100} s={s} at={27.4} />
      <Pill x={0} y={6930} text="CHANGED THEIR FIELD: ALMOST NONE" size={22} look="ghost" s={s} at={28.6} />

      {/* E — rules vs problems (0,9800) */}
      <Icon name="school" x={-220} y={9700} size={190} s={s} at={31.6} label="FOLLOWING RULES" dim={s > 33.7} />
      <Icon name="arrow" x={0} y={9700} size={90} s={s} at={33.6} />
      <Icon name="coin" x={220} y={9700} size={190} s={s} at={33.8} label="SOLVING PROBLEMS" />
      <Caption x={220} y={9850} text="PEOPLE PAY FOR" s={s} at={35.9} size={22} />

      {/* F — the C student's real skills (0,12300) */}
      <Ground y={12550} x0={-600} x1={600} s={s} at={36.6} />
      <Pawn x={-260} y={12550} h={220} look="hero" op={fade(s, 36.7)} />
      <Paper x={-120} y={12450} grade="C" s={s} at={36.8} w={80} />
      <Icon name="tag" x={-40} y={12160} size={110} s={s} at={37.9} label="SELL" />
      <Icon name="star" x={170} y={12160} size={110} s={s} at={38.3} label="TAKE RISKS" />
      <Icon name="chat" x={375} y={12160} size={110} s={s} at={39.0} label="CUSTOMERS" />
      <Icon name="doc" x={170} y={12440} size={100} s={s} at={40.6} dim label="REPORT CARD" />
      <Cross x={170} y={12440} size={120} s={s} at={41.6} />

      {/* G — grades still matter (0,14800) */}
      <Icon name="door" x={-200} y={14750} size={190} s={s} at={42.9} label="GRADES OPEN DOORS" />
      <Icon name="bulb" x={200} y={14750} size={170} s={s} at={44.6} label="BEING SMART" />
      <Pill x={200} y={14560} text="NOT THE PROBLEM" size={24} look="solid" s={s} at={45.8} />

      {/* H — closing (0,17200) */}
      <div style={{position: 'absolute', left: 0, top: 16980, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.12, letterSpacing: '0.02em', color: '#F6F6F6', opacity: pop(s, 46.8), scale: `${0.92 + 0.08 * pop(s, 46.8)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        NO CUSTOMER EVER
        <br />
        ASKED FOR YOUR GPA.
      </div>
      <Ground y={17470} x0={-600} x1={600} s={s} at={46.8} />
      <Pawn x={-160} y={17470} h={180} look="line" op={fade(s, 47.0)} />
      <Pawn x={160} y={17470} h={190} look="hero" op={fade(s, 47.1)} />
      <Bubble x={-80} y={17230} text="WHAT'S YOUR GPA?" size={26} s={s} at={47.6} dim />
      <Cross x={-80} y={17230} size={110} s={s} at={48.9} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 260, z: 1.0},
  {t: 2.0, x: 40, y: 260, z: 1.04},
  {t: 2.6, x: -60, y: 200, z: 1.08}, // the boss
  {t: 3.8, x: -40, y: 210, z: 1.1},
  {t: 4.5, x: 0, y: 2400, z: 1.0}, // good grades = good life?
  {t: 10.2, x: 0, y: 2420, z: 1.05},
  {t: 10.9, x: 0, y: 4600, z: 1.0}, // Stanley
  {t: 19.6, x: 0, y: 4620, z: 1.05},
  {t: 20.3, x: 0, y: 7150, z: 1.0}, // Arnold
  {t: 30.3, x: 0, y: 7170, z: 1.05},
  {t: 31.0, x: 0, y: 9720, z: 1.06}, // rules vs problems
  {t: 36.4, x: 0, y: 9740, z: 1.1},
  {t: 37.0, x: 0, y: 12360, z: 1.0}, // the C student's skills
  {t: 42.2, x: 0, y: 12380, z: 1.05},
  {t: 42.9, x: 0, y: 14700, z: 1.06}, // grades open doors
  {t: 46.3, x: 0, y: 14710, z: 1.1},
  {t: 46.9, x: 0, y: 17200, z: 1.0},
  {t: 52.5, x: 0, y: 17190, z: 1.05},
];
const MOVES = [4.5, 10.9, 20.3, 31.0, 37.0, 42.9, 46.9];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 2.8, src: SFX('thud'), vol: 0.4},
  {t: 17.3, src: SFX('tick'), vol: 0.3},
  {t: 19.0, src: SFX('pop'), vol: 0.3},
  {t: 28.6, src: SFX('thud'), vol: 0.38},
  {t: 41.6, src: SFX('tick'), vol: 0.3},
  {t: 46.8, src: SFX('thud'), vol: 0.55},
];

export const Grades: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={18} frames={GRADES_FRAMES} music={music} wide={wide} hook={{line1: 'THE STRAIGHT-A KID', line2: 'WORKS FOR THE C STUDENT', until: 3.9}} />
);
