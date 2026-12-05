import React from 'react';
import {interpolate} from 'remotion';
import {Bars, Bubble, C, Caption, Cross, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Your fear of losing money might be the exact reason you're still broke". Script: public/vo32.
// Sources: Kahneman & Tversky (1979), Prospect Theory, Econometrica — losses loom larger than gains.
// Tversky & Kahneman (1992), "Advances in prospect theory", J. Risk & Uncertainty — loss-aversion coefficient λ ≈ 2.25.
// Coin-flip example (win $150 / lose $100, most people refuse): Kahneman, Thinking, Fast and Slow (2011), ch. 26.
export const FEAR_FRAMES = fr(64.2);

// A coin that spins in place, landing on its face at `land`.
const Coin: React.FC<{x: number; y: number; r: number; s: number; at: number; land: number; face: string}> = ({x, y, r, s, at, land, face}) => {
  const spin = s < land ? Math.cos((s - at) * 14) : 1;
  const up = s < land ? Math.sin(Math.min(1, Math.max(0, (s - at) / (land - at))) * Math.PI) * 50 : 0;
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r - up, width: r * 2, height: r * 2, borderRadius: '50%', border: `5px solid ${C.line}`, boxSizing: 'border-box', filter: GLOW, opacity: fade(s, at), scale: `${Math.max(0.06, Math.abs(spin))} 1`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: r * 0.62, color: '#F4F4F4'}}>
      {s >= land ? face : '$'}
    </div>
  );
};

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={24000} n={320} />

    {/* A — hook: you, frozen, money locked away (0,330) */}
    <Spot x={0} y={520} op={1} w={300} />
    <Ground y={520} x0={-600} x1={600} s={s} at={-1} />
    <Pawn x={-170} y={520} h={190} look="hero" op={1} bob={Math.sin(s * 22) * 2} />
    <Icon name="coin" x={190} y={420} size={170} s={s} at={-1} />
    <Icon name="lock" x={190} y={420} size={110} s={s} at={1.0} />
    <Pill x={0} y={660} text="STILL BROKE" size={30} look="solid" s={s} at={2.9} />

    {/* B — being careful (0,2400) */}
    <Pill x={0} y={2060} text="MOST PEOPLE THINK: “I'M CAREFUL”" size={28} s={s} at={4.2} />
    <Icon name="briefcase" x={-300} y={2350} size={140} s={s} at={5.7} label="SAFE JOB" />
    <Icon name="bank" x={0} y={2350} size={140} s={s} at={6.9} label="SAVINGS" />
    <Icon name="shield" x={300} y={2350} size={140} s={s} at={8.8} label="NO RISKS" />
    <Pill x={0} y={2640} text="SOUNDS SMART" size={28} look={s > 10.9 ? 'ghost' : 'outline'} s={s} at={9.9} />

    {/* C — Kahneman & Tversky: losses hurt ~2x (0,4800) */}
    <Pill x={0} y={4330} text="KAHNEMAN & TVERSKY" size={30} s={s} at={11.9} />
    <Pawn x={0} y={4880} h={200} look="hero" op={fade(s, 12.2) * (1 - fade(s, 16.2, 0.3))} bob={Math.sin(s * 3) * 4} />
    <div style={{position: 'absolute', left: 0, top: 4600, translate: '-50% -50%', fontFamily: FONT, fontWeight: 800, fontSize: 150, color: '#F4F4F4', filter: GLOW, opacity: pop(s, 14.6) * (1 - fade(s, 16.2, 0.3))}}>?</div>
    <Caption x={0} y={4430} text="SOMETHING STRANGE ABOUT YOUR BRAIN" s={s} at={14.6} size={22} />
    <Bars x={-205} y={5000} max={2.25} h={430} w={170} gap={70} s={s} at={16.5}
      items={[{label: 'LOSE $100', value: 2.25, text: (v) => `PAIN ${v.toFixed(2)}×`}, {label: 'WIN $100', value: 1, text: () => 'JOY 1×'}]} />
    <Pill x={0} y={5130} text="1992 STUDY: ABOUT 2.25×" size={26} look="solid" s={s} at={21.8} />

    {/* D — the coin flip (0,7200) */}
    <Pill x={0} y={6800} text="A COIN FLIP" size={32} s={s} at={26.0} />
    <Coin x={0} y={7080} r={120} s={s} at={27.3} land={30.3} face="$" />
    <Pill x={-250} y={7310} text="HEADS: WIN $150" size={24} s={s} at={28.7} />
    <Pill x={250} y={7310} text="TAILS: LOSE $100" size={24} s={s} at={30.9} />
    <Caption x={0} y={7400} text="ON PAPER: A GOOD BET" s={s} at={32.7} size={22} />
    <Bubble x={0} y={7490} text="NO." size={44} s={s} at={35.6} />

    {/* E — the same fear across a whole life (0,9700) */}
    <Pill x={0} y={9280} text="ACROSS A WHOLE LIFE" size={30} s={s} at={37.6} />
    <Icon name="chart" x={-310} y={9620} size={130} s={s} at={39.3} label="THE RAISE" />
    <Icon name="building" x={0} y={9620} size={130} s={s} at={40.9} label="THE BUSINESS" />
    <Icon name="doc" x={310} y={9620} size={130} s={s} at={42.6} label="THE OFFER" />
    <Caption x={0} y={9850} text="NEVER ASKED · NEVER STARTED · NEVER SENT" s={s} at={43.5} size={20} />

    {/* F — built to survive, not to get rich (0,12200) */}
    <WordBox x={0} y={11930} w={460} h={120} text="BUILT TO SURVIVE" size={40} solid s={s} at={45.8} />
    <WordBox x={0} y={12130} w={460} h={110} text="BUILT TO GET RICH" size={36} s={s} at={46.9} />
    <Cross x={0} y={12130} size={230} s={s} at={47.5} />
    <Pawn x={0} y={12470} h={150} look="line" op={fade(s, 44.4)} />

    {/* G — buyers have the same brain (0,14700) */}
    <Pill x={0} y={14260} text="YOUR BUYERS: SAME BRAIN" size={30} s={s} at={48.2} />
    <Icon name="cart" x={0} y={14500} size={140} s={s} at={48.4} />
    <Pill x={-230} y={14700} text="FEAR PAYING" size={26} look={s > 51.0 ? 'ghost' : 'outline'} s={s} at={50.2} />
    <Pill x={230} y={14700} text="FEAR LOSING" size={26} look="solid" s={s} at={51.2} />
    <WordBox x={-200} y={14920} w={340} h={110} text="GUARANTEE" size={40} solid s={s} at={52.7} />
    <div style={{position: 'absolute', left: 0, top: 14920, translate: '-50% -50%', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: '#BDBDBD', opacity: fade(s, 53.9)}}>&gt;</div>
    <WordBox x={200} y={14920} w={300} h={110} text="DISCOUNT" size={36} s={s} at={54.4} />

    {/* H — caveat (0,17200) */}
    <Pill x={0} y={16820} text="SOME RISKS ARE STUPID" size={30} s={s} at={56.4} />
    <Icon name="ticket" x={-200} y={17140} size={130} s={s} at={56.6} dim={s > 58.3} label="DUMB BETS" />
    <Icon name="briefcase" x={200} y={17140} size={130} s={s} at={58.6} label="SMART RISKS" />
    <Pill x={0} y={17380} text="NOT EVERY RISK IS" size={26} look="solid" s={s} at={58.7} />

    {/* I — closing (0,19700) */}
    <div style={{position: 'absolute', left: 0, top: 19480, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.16, letterSpacing: '0.02em', color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
      <span style={{opacity: pop(s, 59.9)}}>PLAYING IT SAFE ISN&apos;T FREE.</span>
      <br />
      <span style={{opacity: pop(s, 61.6)}}>YOU JUST PAY LATER.</span>
    </div>
    <Ground y={19850} x0={-600} x1={600} s={s} at={59.9} />
    <Pawn x={0} y={19850} h={170} look="hero" op={fade(s, 60.0)} />
    <Spot x={0} y={19850} op={fade(s, 60.0)} w={260} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 420, z: 1.0},
  {t: 1.4, x: 0, y: 430, z: 1.06},
  {t: 2.8, x: 0, y: 430, z: 1.03},
  {t: 3.7, x: 0, y: 420, z: 1.0},
  {t: 4.1, x: 0, y: 2370, z: 1.0}, // careful
  {t: 10.6, x: 0, y: 2380, z: 1.05},
  {t: 11.1, x: 0, y: 4720, z: 1.0}, // K&T
  {t: 25.4, x: 0, y: 4730, z: 1.05},
  {t: 25.9, x: 0, y: 7130, z: 1.0}, // coin
  {t: 36.0, x: 0, y: 7140, z: 1.05},
  {t: 36.5, x: 0, y: 9580, z: 1.0}, // whole life
  {t: 44.0, x: 0, y: 9590, z: 1.04},
  {t: 44.4, x: 0, y: 12160, z: 1.0}, // survive
  {t: 47.7, x: 0, y: 12170, z: 1.04},
  {t: 48.1, x: 0, y: 14590, z: 1.0}, // buyers
  {t: 55.2, x: 0, y: 14600, z: 1.04},
  {t: 55.6, x: 0, y: 17110, z: 1.0}, // caveat
  {t: 59.4, x: 0, y: 17120, z: 1.04},
  {t: 59.8, x: 0, y: 19620, z: 1.0},
  {t: 64.2, x: 0, y: 19610, z: 1.05},
];
const MOVES = [4.1, 11.1, 25.9, 36.5, 44.4, 48.1, 55.6, 59.8];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.5, src: SFX('whoosh'), vol: 0.2})),
  {t: 1.0, src: SFX('tick'), vol: 0.3},
  {t: 2.9, src: SFX('thud'), vol: 0.45},
  {t: 16.5, src: SFX('pop'), vol: 0.3},
  {t: 21.8, src: SFX('thud'), vol: 0.4},
  {t: 30.3, src: SFX('coins'), vol: 0.35},
  {t: 35.6, src: SFX('thud'), vol: 0.42},
  {t: 47.5, src: SFX('pop'), vol: 0.3},
  {t: 52.7, src: SFX('pop'), vol: 0.28},
  {t: 61.6, src: SFX('thud'), vol: 0.55},
];

export const FearOfLosing: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={32} frames={FEAR_FRAMES} music={music} wide={wide} hook={{line1: 'FEAR OF LOSING MONEY', line2: 'IS KEEPING YOU BROKE', until: 3.8}} />
);
