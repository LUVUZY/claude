import React from 'react';
import {interpolate} from 'remotion';
import {Bars, Bubble, C, Caption, Cross, Crowd, Dust, FONT, GLOW, Icon, Pill, Spot, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Would you flip?" — v2 of Fear of Losing (owner: v1 too slow, weak hook). 33 s, opens on the bet, ends on the same
// question so it loops. Script: public/vo33.
// Sources: Kahneman, Thinking, Fast and Slow (2011), ch. 26 — the win $150 / lose $100 coin flip; most people refuse it.
// Kahneman & Tversky, prospect theory (1979; λ ≈ 2.25 in Tversky & Kahneman 1992): losses weigh about twice as much as gains.
export const FLIP_FRAMES = fr(33.6);

const Coin: React.FC<{x: number; y: number; r: number; s: number; at: number; stop?: number}> = ({x, y, r, s, at, stop = 999}) => {
  const spinning = s < stop;
  const sp = spinning ? Math.cos((s - at) * 9) : 1;
  const bob = spinning ? Math.abs(Math.sin((s - at) * 4.5)) * 26 : 0;
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r - bob, width: r * 2, height: r * 2, borderRadius: '50%', border: `7px solid ${C.line}`, boxSizing: 'border-box', filter: GLOW, opacity: fade(s, at, 0.2), scale: `${Math.max(0.05, Math.abs(sp))} 1`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: r * 0.9, color: '#F4F4F4'}}>
      <div style={{width: r * 1.6, height: r * 1.6, borderRadius: '50%', border: `3px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>$</div>
    </div>
  );
};

const NOS = [6.4, 6.6, 6.75, 6.9, 7.05];

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={16000} n={240} />

    {/* A — the bet (0,430) */}
    <Spot x={0} y={720} op={1} w={360} />
    <Coin x={0} y={500} r={190} s={s} at={-1} />
    <Pill x={-230} y={800} text="HEADS: +$150" size={38} look="solid" s={s} at={0.9} />
    <Pill x={230} y={800} text="TAILS: −$100" size={38} s={s} at={3.3} />
    <Bubble x={0} y={230} text="WOULD YOU FLIP?" size={40} s={s} at={4.45} />

    {/* B — most people say no (0,2400) */}
    <Crowd x={-400} y={2520} n={5} gap={200} h={170} s={s} at={5.4} ghost walk={-600} />
    {NOS.map((t, i) => (
      <Bubble key={i} x={-400 + i * 200} y={2270} text="NO" size={34} s={s} at={t} />
    ))}
    <Pill x={0} y={2650} text="THAT'S WHY THEY STAY BROKE" size={36} look="solid" s={s} at={8.9} />

    {/* C — losses hurt twice as much (0,4800) */}
    <Pill x={0} y={4360} text="KAHNEMAN & TVERSKY" size={36} s={s} at={9.9} />
    <Bars x={-215} y={5060} max={2} h={480} w={190} gap={50} s={s} at={12.0}
      items={[{label: 'A LOSS', value: 2, text: (v) => `${v.toFixed(1)}×`}, {label: 'A WIN', value: 1, text: (v) => `${v.toFixed(1)}×`}]} />
    <Caption x={0} y={5150} text="HOW HARD YOUR BRAIN FEELS IT" s={s} at={12.6} size={24} />

    {/* D — so you skip the bets that pay (0,7200) */}
    <Pill x={0} y={6840} text="SO YOU SKIP THE BETS THAT PAY" size={34} s={s} at={14.2} />
    {[
      {n: 'chart' as const, x: -320, at: 16.3, l: 'THE RAISE'},
      {n: 'building' as const, x: 0, at: 17.6, l: 'THE BUSINESS'},
      {n: 'doc' as const, x: 320, at: 18.9, l: 'THE OFFER'},
    ].map((it) => (
      <React.Fragment key={it.l}>
        <Icon name={it.n} x={it.x} y={7180} size={190} s={s} at={it.at - 0.2} label={it.l} />
        <Cross x={it.x} y={7180} size={210} s={s} at={it.at + 0.45} />
      </React.Fragment>
    ))}

    {/* E — buyers do the same (0,9700) */}
    <Icon name="cart" x={0} y={9420} size={200} s={s} at={20.5} label="YOUR BUYERS" />
    <Pill x={0} y={9700} text="SCARED OF PAYING" size={38} look={s > 23.9 ? 'ghost' : 'outline'} s={s} at={23.0} />
    <Cross x={0} y={9700} size={190} s={s} at={23.6} />
    <Pill x={0} y={9850} text="SCARED OF LOSING" size={44} look="solid" s={s} at={24.3} />

    {/* F — remove the loss (0,12200) */}
    <WordBox x={0} y={11980} w={520} h={130} text="SELL THE WIN" size={46} s={s} at={25.4} />
    <Cross x={0} y={11980} size={240} s={s} at={26.1} />
    <WordBox x={0} y={12230} w={600} h={140} text="REMOVE THE LOSS" size={50} solid s={s} at={26.7} />
    <Icon name="shield" x={0} y={12460} size={150} s={s} at={27.1} />

    {/* G — closing + loop back to the bet (0,14700) */}
    <div style={{position: 'absolute', left: 0, top: 14330, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 70, lineHeight: 1.14, color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
      <span style={{opacity: pop(s, 28.1)}}>BUILT TO SURVIVE.</span>
      <br />
      <span style={{display: 'inline-block', marginTop: 10, background: '#F4F4F4', color: '#000', padding: '2px 22px', borderRadius: 12, opacity: pop(s, 30.2)}}>NOT TO GET RICH.</span>
    </div>
    <Coin x={0} y={14750} r={150} s={s} at={31.3} />
    <Pill x={0} y={15000} text="SO... WOULD YOU FLIP?" size={40} look="solid" s={s} at={31.7} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 560, z: 1.0},
  {t: 1.0, x: -60, y: 600, z: 1.06},
  {t: 3.3, x: 60, y: 600, z: 1.06},
  {t: 4.4, x: 0, y: 520, z: 1.0},
  {t: 5.4, x: 0, y: 2440, z: 1.0}, // most say no
  {t: 9.0, x: 0, y: 2460, z: 1.07},
  {t: 9.8, x: 0, y: 4760, z: 1.0}, // K&T
  {t: 13.5, x: 0, y: 4770, z: 1.07},
  {t: 14.1, x: 0, y: 7080, z: 1.0}, // skip the bets
  {t: 19.6, x: 0, y: 7090, z: 1.06},
  {t: 20.2, x: 0, y: 9640, z: 1.0}, // buyers
  {t: 24.8, x: 0, y: 9650, z: 1.07},
  {t: 25.2, x: 0, y: 12160, z: 1.0}, // remove the loss
  {t: 27.6, x: 0, y: 12170, z: 1.06},
  {t: 28.0, x: 0, y: 14620, z: 1.0},
  {t: 33.6, x: 0, y: 14640, z: 1.06},
];
const MOVES = [5.4, 9.8, 14.1, 20.2, 25.2, 28.0];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.9, src: SFX('coins'), vol: 0.35},
  {t: 3.3, src: SFX('thud'), vol: 0.4},
  {t: 6.4, src: SFX('pop'), vol: 0.28},
  {t: 12.0, src: SFX('thud'), vol: 0.4},
  {t: 16.75, src: SFX('tick'), vol: 0.3},
  {t: 18.05, src: SFX('tick'), vol: 0.3},
  {t: 19.35, src: SFX('tick'), vol: 0.3},
  {t: 24.3, src: SFX('pop'), vol: 0.3},
  {t: 26.7, src: SFX('thud'), vol: 0.45},
  {t: 30.2, src: SFX('thud'), vol: 0.55},
];

export const WouldYouFlip: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={33} frames={FLIP_FRAMES} music={music} wide={wide} hook={{line1: 'WIN $150 OR LOSE $100?', line2: "YOUR ANSWER = YOUR MONEY", until: 4.3}} />
);
