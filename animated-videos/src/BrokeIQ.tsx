import React from 'react';
import {interpolate} from 'remotion';
import {Bars, Bubble, C, Caption, Cross, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, Stat, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Being broke makes you dumber". Script: public/vo21.
// Source: Mani, Mullainathan, Shafir & Zhao (2013), "Poverty Impedes Cognitive Function", Science: at a New Jersey
// mall, thinking about a large hypothetical car-repair bill lowered poorer participants' scores on Raven's matrices,
// an effect the authors compare to ~13 IQ points or a night without sleep; Indian sugarcane farmers scored worse
// before harvest (poor) than after (paid).
export const BROKE_IQ_FRAMES = fr(62);

const iq = (s: number) => Math.round(interpolate(s, [2.7, 4.1], [100, 87], clamp));

const Puzzle: React.FC<{x: number; y: number; s: number; at: number}> = ({x, y, s, at}) => (
  <div style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, opacity: fade(s, at), filter: GLOW}}>
    {Array.from({length: 9}, (_, i) => (
      <div key={i} style={{border: `3.5px solid ${i === 8 ? '#6A6A6A' : C.line}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: '#EDEDED'}}>
        {i === 8 ? '?' : ['●', '■', '▲'][(i + Math.floor(i / 3)) % 3]}
      </div>
    ))}
  </div>
);

const World: React.FC<{s: number}> = ({s}) => {
  const recover = Math.round(interpolate(s, [50.0, 52.4], [87, 100], clamp));
  const appProg = ((s - 44.6) * 0.5) % 1;
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={21000} n={300} />

      {/* A — hook: broke -> IQ drops */}
      <Ground y={480} x0={-600} x1={600} s={s} at={-1} />
      <Spot x={-200} y={480} op={1} w={300} />
      <Pawn x={-200} y={480} h={230} look="hero" op={1} />
      <Icon name="coin" x={-330} y={300} size={90} s={s} at={-1} dim={s > 0.4} />
      <Cross x={-330} y={300} size={100} s={s} at={0.4} />
      <Caption x={-200} y={505} text="BROKE" s={s} at={0.4} size={24} />
      <Stat x={210} y={250} value={`IQ ${iq(s)}`} size={96} s={s} at={-1} />
      <Pill x={210} y={390} text="−13 POINTS" size={30} look="solid" s={s} at={4.0} />

      {/* B — "bad at decisions?" (0,2400) */}
      <Pill x={0} y={2000} text="BAD AT DECISIONS?" size={36} s={s} at={7.9} />
      <Ground y={2720} x0={-600} x1={600} s={s} at={7.4} />
      <Pawn x={0} y={2720} h={210} look="line" op={fade(s, 7.5)} />
      <Icon name="arrow" x={-230} y={2420} size={110} s={s} at={9.3} />
      <Icon name="question" x={0} y={2340} size={110} s={s} at={9.5} />
      <div style={{position: 'absolute', left: 230, top: 2420, rotate: '180deg'}}><Icon name="arrow" x={0} y={0} size={110} s={s} at={9.7} /></div>

      {/* C — the mall experiment (0,4800) */}
      <Pill x={0} y={4280} text="HARVARD · PRINCETON · 2013" size={28} s={s} at={12.3} />
      <Icon name="building" x={-250} y={4560} size={170} s={s} at={15.9} label="NEW JERSEY MALL" />
      <Icon name="car" x={50} y={4560} size={170} s={s} at={19.6} />
      <Bubble x={60} y={4420} text="SURPRISE REPAIR BILL" size={22} s={s} at={19.8} />
      <Puzzle x={300} y={4560} s={s} at={21.5} />
      <Caption x={300} y={4675} text="PUZZLE TEST" s={s} at={21.7} size={20} />
      <Bars x={-260} y={5560} max={110} h={300} w={170} gap={180} s={s} at={22.4} items={[
        {label: 'RICHER', value: 100, text: () => 'FINE'},
        {label: 'POORER', value: 72, text: () => 'DROPPED'},
      ]} />

      {/* D — like 13 IQ points, or an all-nighter (0,7300) */}
      <Stat x={-180} y={7200} value="−13" caption="IQ POINTS" size={150} s={s} at={28.7} />
      <Pill x={200} y={7060} text="OR" size={26} s={s} at={30.0} />
      <Icon name="clock" x={200} y={7250} size={150} s={s} at={30.4} label="AN ALL-NIGHTER" />

      {/* E — the sugarcane farmers (0,9800) */}
      <Pill x={0} y={9280} text="SUGARCANE FARMERS · INDIA" size={28} s={s} at={32.2} />
      <Pill x={0} y={9360} text="SAME FARMERS · SAME BRAINS" size={20} look="ghost" s={s} at={34.6} />
      <Bars x={-260} y={10050} max={110} h={420} w={170} gap={180} s={s} at={37.0} items={[
        {label: 'BEFORE HARVEST', value: 80, text: () => 'WORSE'},
        {label: 'AFTER HARVEST', value: 100, text: () => 'BETTER'},
      ]} />

      {/* F — a background app called rent (0,12300) */}
      <Pill x={0} y={11800} text="MONEY WORRIES EAT ATTENTION" size={26} s={s} at={42.2} />
      <Ground y={12520} x0={-600} x1={600} s={s} at={43.6} />
      <Pawn x={-200} y={12520} h={210} look="hero" op={fade(s, 43.7)} />
      <div style={{position: 'absolute', left: 30, top: 12020, width: 300, height: 380, borderRadius: 30, border: `5px solid ${C.line}`, background: '#050505', opacity: fade(s, 44.6), filter: GLOW}}>
        <div style={{position: 'absolute', left: 30, right: 30, top: 50, fontFamily: FONT, fontWeight: 800, fontSize: 22, letterSpacing: '0.2em', color: '#BDBDBD'}}>RUNNING</div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 100, height: 90, borderRadius: 14, border: '3px solid #DADADA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#F4F4F4', opacity: fade(s, 46.9)}}>RENT</div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 230, height: 14, borderRadius: 7, background: '#2E2E2E'}}>
          <div style={{width: `${Math.max(0, appProg) * 100}%`, height: '100%', borderRadius: 7, background: '#EDEDED'}} />
        </div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 280, fontFamily: FONT, fontWeight: 700, fontSize: 18, letterSpacing: '0.2em', color: '#8A8A8A', opacity: fade(s, 47.3)}}>ALL DAY LONG</div>
      </div>

      {/* G — it comes back (0,14800) */}
      <Stat x={0} y={14600} value={`IQ ${s < 50 ? 87 : recover}`} size={110} s={s} at={48.2} />
      <Pill x={0} y={14790} text="NOT PERMANENT" size={28} look="solid" s={s} at={49.2} />
      <Caption x={0} y={14870} text="TAKE THE PRESSURE OFF" s={s} at={50.1} size={22} />

      {/* H — closing (0,17200) */}
      <div style={{position: 'absolute', left: 0, top: 16880, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.12, letterSpacing: '0.02em', color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        <span style={{opacity: pop(s, 53.0)}}>YOU&apos;RE NOT STUPID.</span>
        <br />
        <span style={{opacity: pop(s, 54.3)}}>YOU&apos;RE JUST BROKE.</span>
      </div>
      <Ground y={17400} x0={-600} x1={600} s={s} at={52.8} />
      <Pawn x={-120} y={17400} h={200} look="hero" op={fade(s, 52.9)} />
      <Icon name="coin" x={150} y={17280} size={110} s={s} at={55.9} label="FIX THIS ONE FIRST" />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 300, z: 1.04},
  {t: 2.5, x: 60, y: 280, z: 1.06},
  {t: 3.2, x: 120, y: 260, z: 1.1}, // the IQ drop
  {t: 6.8, x: 110, y: 260, z: 1.12},
  {t: 7.5, x: 0, y: 2380, z: 1.0}, // bad at decisions?
  {t: 11.6, x: 0, y: 2390, z: 1.04},
  {t: 12.3, x: 0, y: 4560, z: 1.0}, // the mall
  {t: 22.0, x: 0, y: 4580, z: 1.02},
  {t: 22.7, x: 0, y: 5330, z: 1.0}, // scores
  {t: 26.5, x: 0, y: 5340, z: 1.03},
  {t: 27.2, x: 0, y: 7190, z: 1.04}, // -13 IQ / all-nighter
  {t: 31.2, x: 0, y: 7200, z: 1.07},
  {t: 31.9, x: 0, y: 9700, z: 1.0}, // farmers
  {t: 40.5, x: 0, y: 9720, z: 1.04},
  {t: 41.2, x: 0, y: 12200, z: 1.0}, // background app called rent
  {t: 47.9, x: 0, y: 12210, z: 1.04},
  {t: 48.5, x: 0, y: 14720, z: 1.06}, // comes back
  {t: 52.6, x: 0, y: 14730, z: 1.09},
  {t: 53.2, x: 0, y: 17140, z: 1.0},
  {t: 62, x: 0, y: 17130, z: 1.05},
];
const MOVES = [3.2, 7.5, 12.3, 22.7, 27.2, 31.9, 41.2, 48.5, 53.2];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 2.9, src: SFX('tick'), vol: 0.3},
  {t: 4.0, src: SFX('thud'), vol: 0.45},
  {t: 25.8, src: SFX('thud'), vol: 0.4},
  {t: 28.8, src: SFX('thud'), vol: 0.42},
  {t: 47.0, src: SFX('pop'), vol: 0.3},
  {t: 52.2, src: SFX('chime'), vol: 0.25},
  {t: 54.3, src: SFX('thud'), vol: 0.55},
];

export const BrokeIQ: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={21} frames={BROKE_IQ_FRAMES} music={music} wide={wide} hook={{line1: 'BEING BROKE MAKES YOU', line2: '13 IQ POINTS DUMBER', until: 6.9}} />
);
