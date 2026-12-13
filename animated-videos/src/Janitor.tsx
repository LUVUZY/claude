import React from 'react';
import {Bubble, C, Caption, Dust, Icon, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "This janitor died with $8 million." 31.5 s. Script: public/vo47.
// Sources (widely reported, e.g. Boston Globe Feb 4 2015, NBC News, CNBC): Ronald Read of Brattleboro, Vermont, worked
// about 25 years at a gas station and then as a janitor at a department store, lived frugally (used car), invested in
// stocks of companies he understood and held them for decades; died 2014 aged 92 with an estate of about $8 million;
// left $4.8 million to Brattleboro Memorial Hospital and $1.2 million to Brooks Memorial Library — the largest
// bequests either had received.
export const JANITOR_FRAMES = fr(31.5);

// A plain mop leaning beside the figure.
const Mop: React.FC<{x: number; y: number; h?: number; op?: number}> = ({x, y, h = 210, op = 1}) => (
  <div style={{position: 'absolute', left: x, top: y - h, width: 0, height: h, opacity: op, rotate: '8deg', transformOrigin: 'bottom'}}>
    <div style={{position: 'absolute', left: -3, top: 0, width: 6, height: h - 26, background: C.line, borderRadius: 3}} />
    <div style={{position: 'absolute', left: -34, top: h - 30, width: 68, height: 30, border: `4px solid ${C.line}`, borderRadius: '8px 8px 14px 14px', boxSizing: 'border-box', boxShadow: '0 0 10px rgba(255,255,255,0.3)'}} />
  </div>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={15000} n={220} />

    {/* A — the janitor (0,860) */}
    <Spot x={0} y={960} w={260} />
    <Pawn x={0} y={960} h={200} look="hero" op={fade(s, 0.05, 0.2)} />
    <Mop x={110} y={960} op={fade(s, 0.1, 0.2)} />
    <Caption x={0} y={1010} text="NOBODY KNEW" size={26} s={s} at={2.9} />

    {/* B — his life (0,2400) */}
    <Pill x={0} y={2030} text="RONALD READ · VERMONT" size={30} look="solid" s={s} at={3.9} />
    <Stat x={0} y={2220} value="25 YEARS" caption="PUMPING GAS" size={110} s={s} at={6.4} />
    <Icon name="building" x={-200} y={2460} size={120} s={s} at={7.7} label="CLEANING FLOORS" />
    <Icon name="car" x={200} y={2460} size={120} s={s} at={10.1} label="A USED CAR" />
    <Caption x={0} y={2650} text="PEOPLE FELT SORRY FOR HIM" size={24} s={s} at={11.0} />

    {/* C — what he was doing (0,4800) */}
    <Icon name="chart" x={0} y={4520} size={160} s={s} at={13.7} label="STOCKS" />
    <Caption x={0} y={4700} text="IN COMPANIES HE UNDERSTOOD" size={24} s={s} at={15.0} />
    <WordBox x={0} y={4850} w={420} h={110} text="HELD ON" size={56} solid s={s} at={16.5} />

    {/* D1 — the reveal (0,7200) */}
    <Stat x={0} y={7080} value="92" caption="DIED AT" size={170} s={s} at={17.7} />
    <Pill x={0} y={7300} text="THEN HIS TOWN FOUND OUT" size={30} s={s} at={18.8} />

    {/* D2 — the gifts (0,9600) */}
    <Stat x={-210} y={9420} value="$4.8M" caption="TO THE HOSPITAL" size={120} s={s} at={20.5} />
    <Stat x={210} y={9420} value="$1.2M" caption="TO THE LIBRARY" size={120} s={s} at={23.0} />
    <WordBox x={0} y={9650} w={640} h={100} text="BIGGEST GIFTS EVER" size={44} solid s={s} at={25.2} />
    <Caption x={0} y={9730} text="FOR BOTH OF THEM" size={22} s={s} at={26.3} />

    {/* E — the loop (0,12000) */}
    <Bubble x={0} y={11800} text="WHO'S ACTUALLY RICH IN YOUR TOWN?" size={34} s={s} at={27.5} />
    <Spot x={0} y={12120} w={260} />
    <Pawn x={0} y={12120} h={200} look="hero" op={fade(s, 27.4, 0.2)} />
    <Mop x={110} y={12120} op={fade(s, 27.5, 0.2)} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 860, z: 1.0},
  {t: 3.4, x: 0, y: 870, z: 1.05},
  {t: 3.7, x: 0, y: 2370, z: 1.0},
  {t: 12.1, x: 0, y: 2380, z: 1.05},
  {t: 12.4, x: 0, y: 4730, z: 1.0},
  {t: 16.9, x: 0, y: 4740, z: 1.05},
  {t: 17.2, x: 0, y: 7170, z: 1.0},
  {t: 19.8, x: 0, y: 7180, z: 1.05},
  {t: 20.1, x: 0, y: 9560, z: 1.0},
  {t: 27.0, x: 0, y: 9570, z: 1.05},
  {t: 27.3, x: 0, y: 11980, z: 1.0},
  {t: 31.5, x: 0, y: 11990, z: 1.05},
];
const MOVES = [3.7, 12.4, 17.2, 20.1, 27.3];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 6.4, src: SFX('tick'), vol: 0.3},
  {t: 16.5, src: SFX('chime'), vol: 0.35},
  {t: 17.7, src: SFX('thud'), vol: 0.4},
  {t: 20.5, src: SFX('coins'), vol: 0.45},
  {t: 23.0, src: SFX('coins'), vol: 0.45},
  {t: 25.2, src: SFX('chime'), vol: 0.35},
];

export const Janitor: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={47} frames={JANITOR_FRAMES} music={music} wide={wide} hook={{line1: 'THIS JANITOR DIED', line2: 'WITH $8 MILLION', until: 3.5}} />
);
