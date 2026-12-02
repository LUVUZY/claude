import React from 'react';
import {interpolate} from 'remotion';
import {C, Caption, Cross, Crowd, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Rich people steal candy from kids". Script: public/vo20.
// Source: Piff, Stancato, Côté, Mendoza-Denton & Keltner (2012), "Higher social class predicts increased unethical
// behavior", PNAS: participants induced to feel higher-status took more candy from a jar for children; at a crosswalk,
// drivers of the least expensive cars always yielded to pedestrians while ~45% of drivers of the most expensive cars
// did not.
export const RICH_CANDY_FRAMES = fr(51.5);

const Jar: React.FC<{x: number; y: number; n: number; s: number; at: number; label?: string; scale?: number}> = ({x, y, n, s, at, label, scale = 1}) => {
  const spots: [number, number][] = [[-40, -30], [10, -34], [52, -28], [-28, -78], [30, -80], [-50, -126], [6, -130], [50, -124]];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: fade(s, at), scale: `${scale}`, transformOrigin: '0 0', filter: GLOW}}>
      <svg width={1} height={1} style={{overflow: 'visible'}}>
        <path d="M -78 -200 H 78 M -66 -200 V -216 H 66 V -200 M -78 -200 C -100 -186 -100 -170 -98 -154 V -12 Q -98 0 -86 0 H 86 Q 98 0 98 -12 V -154 C 100 -170 100 -186 78 -200" fill="none" stroke={C.line} strokeWidth={4.5} strokeLinejoin="round" />
        {spots.slice(0, n).map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={18} fill="none" stroke={C.line} strokeWidth={3.5} />)}
      </svg>
      {label && <div style={{position: 'absolute', left: -90, width: 180, top: 14, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 20, letterSpacing: '0.24em', color: '#C9C9C9'}}>{label}</div>}
    </div>
  );
};
// candies flying from a jar to a hand, looping
const Grab: React.FC<{x0: number; y0: number; x1: number; y1: number; s: number; from: number; to?: number}> = ({x0, y0, x1, y1, s, from, to = 999}) => (
  <>
    {s > from && s < to && Array.from({length: 4}, (_, i) => {
      const life = ((s - from) * 0.9 + i / 4) % 1;
      const x = x0 + (x1 - x0) * life;
      const y = y0 + (y1 - y0) * life - Math.sin(life * Math.PI) * 90;
      return <div key={i} style={{position: 'absolute', left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 16, border: `4px solid ${C.line}`, opacity: Math.sin(life * Math.PI), filter: GLOW}} />;
    })}
  </>
);

const World: React.FC<{s: number}> = ({s}) => {
  const walk = interpolate(s, [21.6, 24.6], [0, 1], clamp);
  const cheapStop = interpolate(s, [22.4, 23.9], [0, 1], {...clamp, easing: (t: number) => 1 - (1 - t) ** 2});
  const richDrive = interpolate(s, [27.6, 29.4], [0, 1], {...clamp, easing: (t: number) => t * t});
  const apart = interpolate(s, [31.4, 33.2], [0, 1], {...clamp, easing: (t: number) => 1 - (1 - t) ** 3});
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={18500} n={280} />

      {/* A — hook: a rich guy taking the kids' candy */}
      <Ground y={480} x0={-600} x1={600} s={s} at={-1} />
      <Spot x={-200} y={480} op={1} w={300} />
      <Pawn x={-220} y={480} h={230} look="hero" tie op={1} />
      <Jar x={70} y={480} n={8} s={s} at={-1} label="FOR KIDS" />
      <Grab x0={70} y0={380} x1={-150} y1={320} s={s} from={1.5} />
      {[230, 330, 420].map((x, i) => <Pawn key={x} x={x} y={480} h={120} look="line" op={1} bob={s > 1.6 ? 0 : Math.abs(Math.sin(s * 4 + i)) * 4} />)}
      <Caption x={330} y={505} text="KIDS" s={s} at={0.2} size={22} />

      {/* B — money makes you generous? (0,2400) */}
      <Pill x={0} y={1980} text="MORE MONEY = MORE GENEROUS?" size={30} s={s} at={4.8} />
      <Ground y={2700} x0={-600} x1={600} s={s} at={4.6} />
      <Pawn x={-200} y={2700} h={200} look="hero" tie op={fade(s, 4.7)} />
      <Icon name="coin" x={-200} y={2380} size={110} s={s} at={7.4} label="GOT MORE" />
      <Icon name="arrow" x={20} y={2400} size={110} s={s} at={7.9} />
      <Icon name="gift" x={220} y={2400} size={130} s={s} at={8.2} label="GIVE MORE?" />

      {/* C — Piff's candy study (0,4800) */}
      <Pill x={0} y={4300} text="PAUL PIFF · BERKELEY" size={30} s={s} at={9.2} />
      <Ground y={4900} x0={-600} x1={600} s={s} at={11.8} />
      <Jar x={200} y={4900} n={8} s={s} at={13.0} label="FOR KIDS IN ANOTHER LAB" scale={0.9} />
      <Pawn x={-220} y={4900} h={200} look={s > 16.5 ? 'hero' : 'line'} tie={s > 16.5} op={fade(s, 12.0)} />
      <Pill x={-220} y={4600} text="MADE TO FEEL RICH" size={22} look="solid" s={s} at={16.6} />
      <Grab x0={200} y0={4800} x1={-150} y1={4760} s={s} from={17.3} to={19.5} />
      <Pill x={0} y={5010} text="TOOK MORE CANDY FROM KIDS" size={22} s={s} at={18.4} />

      {/* D — the crosswalk (0,7300) */}
      <Pill x={0} y={6820} text="THE CROSSWALK TEST" size={30} s={s} at={19.9} />
      {Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', left: -60, top: 7060 + i * 60, width: 120, height: 30, background: '#2A2A2A', opacity: fade(s, 20.6 + i * 0.05)}} />)}
      <Pawn x={0} y={7060 + walk * 340} h={110} look="hero" op={fade(s, 21.0)} />
      <div style={{position: 'absolute', left: -420 + cheapStop * 250, top: 7160}}>
        <Icon name="car" x={0} y={0} size={140} s={s} at={22.3} dim />
      </div>
      <Pill x={-260} y={7060} text="CHEAPEST CARS: ALWAYS STOPPED" size={18} s={s} at={23.9} />
      <div style={{position: 'absolute', left: -420 + richDrive * 840, top: 7330}}>
        <Icon name="car" x={0} y={0} size={170} s={s} at={25.9} />
        <div style={{position: 'absolute', left: -20, top: -95, scale: '0.7'}}>
          <Icon name="star" x={0} y={0} size={60} s={s} at={26.4} />
        </div>
      </div>
      <Pill x={0} y={7520} text="NEARLY HALF DROVE THROUGH" size={24} look="solid" s={s} at={28.6} />
      <Caption x={0} y={7580} text="MOST EXPENSIVE CARS" s={s} at={27.4} size={20} />

      {/* E — money buys distance (0,9800) */}
      <Pill x={0} y={9350} text="MONEY BUYS DISTANCE" size={34} look="solid" s={s} at={31.5} />
      <Ground y={10000} x0={-600} x1={600} s={s} at={30.0} />
      <Pawn x={-60 - apart * 240} y={10000} h={190} look="hero" tie op={fade(s, 30.1)} />
      <Pawn x={60 + apart * 240} y={10000} h={170} look="line" op={fade(s, 30.2)} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: fade(s, 32.4)}}>
        <line x1={-260} y1={9760} x2={260} y2={9760} stroke="#8A8A8A" strokeWidth={4} strokeDasharray="12 10" />
      </svg>
      <Icon name="eye" x={0} y={9640} size={110} s={s} at={34.6} dim={s > 35.0} />
      <Cross x={0} y={9640} size={120} s={s} at={35.0} />

      {/* F — not everyone (0,12300) */}
      <Ground y={12500} x0={-600} x1={600} s={s} at={35.6} />
      {[-330, -165, 0, 165, 330].map((x, i) => (
        <React.Fragment key={x}>
          <Pawn x={x} y={12500} h={170} look="hero" tie op={fade(s, 35.7 + i * 0.06)} />
          {i % 2 === 0 && <Icon name="gift" x={x} y={12220} size={80} s={s} at={36.9 + i * 0.1} />}
        </React.Fragment>
      ))}
      <Caption x={0} y={12525} text="PLENTY ARE GENEROUS" s={s} at={37.3} size={22} />
      <Pill x={0} y={12000} text="AVERAGES, NOT EVERYONE" size={28} s={s} at={38.9} />

      {/* G — closing (0,14900) */}
      <div style={{position: 'absolute', left: 0, top: 14560, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.12, letterSpacing: '0.02em', color: '#F6F6F6', opacity: pop(s, 44.9), scale: `${0.92 + 0.08 * pop(s, 44.9)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        NOTICING PEOPLE IS
        <br />
        HOW YOU GOT RICH.
      </div>
      <Ground y={15130} x0={-600} x1={600} s={s} at={40.6} />
      <Spot x={-200} y={15130} op={fade(s, 41.0)} w={280} />
      <Pawn x={-200} y={15130} h={200} look="hero" op={fade(s, 40.7)} />
      <Icon name="eye" x={-200} y={14830} size={90} s={s} at={43.6} />
      <Crowd x={20} y={15130} n={3} gap={130} h={150} s={s} at={41.4} ghost={false} idle={3} />
      <Pill x={150} y={14880} text="STOP NOTICING?" size={22} look="ghost" s={s} at={43.5} />
    </>
  );
};

const CAM = [
  {t: 0, x: -60, y: 300, z: 1.04},
  {t: 1.4, x: -40, y: 300, z: 1.06},
  {t: 2.0, x: 80, y: 300, z: 1.04}, // the kids
  {t: 3.8, x: 60, y: 300, z: 1.06},
  {t: 4.5, x: 0, y: 2360, z: 1.0}, // generous?
  {t: 8.8, x: 0, y: 2370, z: 1.04},
  {t: 9.5, x: 0, y: 4640, z: 1.0}, // Piff candy study
  {t: 19.2, x: 0, y: 4660, z: 1.05},
  {t: 19.9, x: 0, y: 7230, z: 1.0}, // crosswalk
  {t: 29.4, x: 0, y: 7250, z: 1.03},
  {t: 30.0, x: 0, y: 9700, z: 1.0}, // distance
  {t: 35.3, x: 0, y: 9720, z: 1.05},
  {t: 35.9, x: 0, y: 12260, z: 1.0}, // not everyone
  {t: 40.3, x: 0, y: 12270, z: 1.04},
  {t: 40.9, x: 0, y: 14830, z: 1.0},
  {t: 51.5, x: 0, y: 14820, z: 1.05},
];
const MOVES = [4.5, 9.5, 19.9, 30.0, 35.9, 40.9];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 1.6, src: SFX('pop'), vol: 0.3},
  {t: 17.4, src: SFX('pop'), vol: 0.28},
  {t: 23.9, src: SFX('tick'), vol: 0.3},
  {t: 28.6, src: SFX('thud'), vol: 0.45},
  {t: 35.0, src: SFX('tick'), vol: 0.3},
  {t: 44.9, src: SFX('thud'), vol: 0.55},
];

export const RichCandy: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={20} frames={RICH_CANDY_FRAMES} music={music} wide={wide} hook={{line1: 'RICH PEOPLE STEAL', line2: 'CANDY FROM KIDS', until: 4.4}} />
);
