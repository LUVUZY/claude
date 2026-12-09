import React from 'react';
import {Bubble, C, Caption, Cross, Dust, Icon, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "The kid selling water at the soccer game." 34 s. Script: public/vo42. Plain arithmetic on a stated example ("say"):
// $5 per 24-pack, $1 per bottle → $24 back for $5; 3 packs → $72 in, $15 spent, $57 profit. No outside statistics.
export const WATER_FRAMES = fr(34.0);

const Bottle: React.FC<{x: number; y: number; h?: number; op?: number; dim?: boolean}> = ({x, y, h = 90, op = 1, dim}) => (
  <div style={{position: 'absolute', left: x - h * 0.22, top: y - h, width: h * 0.44, height: h, opacity: op * (dim ? 0.35 : 1)}}>
    <div style={{position: 'absolute', left: '32%', right: '32%', top: 0, height: '12%', background: C.line, borderRadius: 3}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: '16%', bottom: 0, border: `4px solid ${C.line}`, borderRadius: h * 0.12, boxSizing: 'border-box', boxShadow: dim ? undefined : '0 0 12px rgba(255,255,255,0.35)'}} />
    <div style={{position: 'absolute', left: '12%', right: '12%', top: '48%', height: '16%', background: dim ? '#555' : C.line, borderRadius: 3}} />
  </div>
);

// A 24-pack: 6 × 4 bottles.
const Pack: React.FC<{x: number; y: number; s: number; at: number; dim?: boolean; h?: number}> = ({x, y, s, at, dim, h = 56}) => (
  <>
    {Array.from({length: 24}, (_, i) => (
      <Bottle key={i} x={x + ((i % 6) - 2.5) * h * 0.55} y={y + Math.floor(i / 6) * h * 1.08} h={h} op={fade(s, at + i * 0.015, 0.2)} dim={dim} />
    ))}
  </>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={15000} n={220} />

    {/* A — the kid at the game (0,760) */}
    <Spot x={-120} y={960} w={260} />
    <Pawn x={-120} y={960} h={200} look="hero" op={fade(s, 0.2, 0.2)} />
    {[0, 1, 2].map((i) => <Bottle key={i} x={110 + i * 60} y={960} h={100} op={fade(s, 0.3 + i * 0.05, 0.2)} />)}
    <Pill x={0} y={1060} text="SOCCER GAME" size={28} s={s} at={1.3} />

    {/* B — the math (0,2400) */}
    <Pill x={0} y={2010} text="THE MATH" size={30} look="solid" s={s} at={4.0} />
    <Pack x={-200} y={2190} s={s} at={5.4} />
    <Stat x={230} y={2260} value="$5" caption="A 24-PACK" size={120} s={s} at={7.4} />
    <Stat x={-200} y={2560} value="$1" caption="EACH BOTTLE" size={100} s={s} at={9.6} />
    <WordBox x={200} y={2540} w={420} h={110} text="$24 FOR $5" size={50} solid s={s} at={10.6} />

    {/* C — one hot Saturday (0,4800) */}
    <Pill x={0} y={4430} text="HOT SATURDAY · 3 PACKS" size={30} s={s} at={12.7} />
    <Stat x={-210} y={4620} value="$72" caption="IN" size={120} s={s} at={15.1} />
    <Stat x={210} y={4620} value="$15" caption="SPENT" size={120} s={s} at={16.7} dim={s > 18.2} />
    <Stat x={0} y={4900} value="$57" caption="PROFIT BEFORE LUNCH" size={170} s={s} at={18.2} />

    {/* D — same water, different place (0,7200) */}
    <Icon name="cart" x={-220} y={6930} size={130} s={s} at={20.8} label="STORE" />
    <Pack x={-220} y={7120} h={36} s={s} at={21.0} dim />
    <Caption x={-220} y={7300} text="JUST SITS THERE" size={22} s={s} at={22.1} />
    <Spot x={220} y={7150} w={240} />
    <Pawn x={220} y={7150} h={160} look="hero" op={fade(s, 23.1, 0.2)} />
    <Caption x={220} y={6950} text="AT THE GAME, IN THE SUN" size={22} s={s} at={23.1} />
    <Pill x={220} y={7250} text="SELLS OUT" size={30} look="solid" s={s} at={25.1} />

    {/* E — what he changed (0,9700) */}
    <WordBox x={0} y={9470} w={520} h={110} text="THE PRODUCT" size={48} s={s} at={26.4} />
    <Cross x={0} y={9470} size={200} s={s} at={27.0} />
    <WordBox x={0} y={9650} w={540} h={130} text="WHERE + WHEN" size={58} solid s={s} at={28.3} />

    {/* F — the loop (0,12200) */}
    <Bubble x={0} y={11950} text="WHERE ARE YOUR CUSTOMERS THIRSTY?" size={36} s={s} at={30.5} />
    <Spot x={-120} y={12320} w={260} />
    <Pawn x={-120} y={12320} h={200} look="hero" op={fade(s, 30.8, 0.2)} />
    {[0, 1, 2].map((i) => <Bottle key={i} x={110 + i * 60} y={12320} h={100} op={fade(s, 31.0 + i * 0.05, 0.2)} />)}
  </>
);

const CAM = [
  {t: 0, x: 0, y: 860, z: 1.0},
  {t: 3.6, x: 0, y: 870, z: 1.05},
  {t: 3.9, x: 0, y: 2360, z: 1.0},
  {t: 12.1, x: 0, y: 2370, z: 1.05},
  {t: 12.4, x: 0, y: 4730, z: 1.0},
  {t: 20.3, x: 0, y: 4740, z: 1.05},
  {t: 20.6, x: 0, y: 7170, z: 1.0},
  {t: 25.6, x: 0, y: 7180, z: 1.05},
  {t: 25.9, x: 0, y: 9620, z: 1.0},
  {t: 30.1, x: 0, y: 9630, z: 1.05},
  {t: 30.4, x: 0, y: 12170, z: 1.0},
  {t: 34.0, x: 0, y: 12180, z: 1.05},
];
const MOVES = [3.9, 12.4, 20.6, 25.9, 30.4];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 7.4, src: SFX('tick'), vol: 0.3},
  {t: 10.6, src: SFX('coins'), vol: 0.35},
  {t: 15.1, src: SFX('coins'), vol: 0.35},
  {t: 18.2, src: SFX('coins'), vol: 0.45},
  {t: 25.1, src: SFX('chime'), vol: 0.35},
  {t: 27.0, src: SFX('thud'), vol: 0.4},
  {t: 28.3, src: SFX('chime'), vol: 0.35},
];

export const Water: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={42} frames={WATER_FRAMES} music={music} wide={wide} hook={{line1: 'THE KID SELLING WATER', line2: 'IS SMARTER THAN YOU', until: 3.8}} />
);
