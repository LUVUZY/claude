import React from 'react';
import {interpolate} from 'remotion';
import {Caption, Cross, Dust, FONT, Pawn, Pill, Spot, Stat, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "$20,000 is easier than you think" (owner's hook, after a viral video with that line). 37 s. Script: public/vo34.
// No outside statistics: the video is plain arithmetic (200 × $100 = 400 × $50 = 40 × $500 = $20,000).
export const TWENTYK_FRAMES = fr(37.4);

const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
const Counter: React.FC<{x: number; y: number; s: number; a: number; b: number; size?: number; at?: number}> = ({x, y, s, a, b, size = 170, at = -1}) => (
  <Stat x={x} y={y} value={money(interpolate(s, [a, b], [0, 20000], {...clamp, easing: (t) => 1 - (1 - t) ** 2}))} size={size} s={s} at={at} />
);

// 40 small pawns in a 10x4 grid; `lit` of them turn into glowing heroes.
const Forty: React.FC<{x: number; y: number; s: number; at: number; lit: number; gap?: number; h?: number}> = ({x, y, s, at, lit, gap = 92, h = 70}) => (
  <>
    {Array.from({length: 40}, (_, i) => (
      <Pawn key={i} x={x + ((i % 10) - 4.5) * gap} y={y + Math.floor(i / 10) * (h + 34)} h={h} look={i < lit ? 'hero' : 'ghost'} op={fade(s, at + i * 0.02, 0.2)} />
    ))}
  </>
);

const EQ = [
  {at: 10.2, text: '200 × $100'},
  {at: 13.0, text: '400 × $50'},
  {at: 15.4, text: '40 × $500'},
];

const World: React.FC<{s: number}> = ({s}) => {
  const yeses = Math.floor(interpolate(s, [34.6, 36.4], [0, 40], clamp));
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={12000} n={200} />

      {/* A — the counter climbs, then "one giant number" (0,480) */}
      <Counter x={0} y={520} s={s} a={0} b={2.6} />
      <Spot x={0} y={900} op={1} w={280} />
      <Pawn x={0} y={900} h={170} look="hero" op={1} bob={s > 4 && s < 7.6 ? 0 : Math.abs(Math.sin(s * 4)) * 8} />
      <Pill x={0} y={680} text="ONE GIANT NUMBER" size={32} s={s} at={5.2} />
      <Pill x={0} y={1000} text="SO THEY NEVER START" size={30} look="ghost" s={s} at={6.5} />

      {/* B — break it down (0,2400) */}
      <Pill x={0} y={2030} text="BREAK IT DOWN" size={36} look="solid" s={s} at={8.0} />
      {EQ.map((e, i) => {
        const active = s >= e.at && (i === EQ.length - 1 || s < EQ[i + 1].at);
        const last = i === EQ.length - 1;
        return (
          <div key={e.text} style={{position: 'absolute', left: 0, top: 2220 + i * 170, translate: '-50% -50%', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: last ? 92 : 78, letterSpacing: '-0.01em', color: active || last ? '#F6F6F6' : '#5A5A5A', opacity: pop(s, e.at), scale: `${0.8 + 0.2 * pop(s, e.at)}`, filter: active ? 'drop-shadow(0 0 22px rgba(255,255,255,0.45))' : undefined}}>
            {e.text} <span style={{color: active ? '#BDBDBD' : '#444', fontSize: '0.6em'}}>= $20K</span>
          </div>
        );
      })}

      {/* C — not a million followers: forty people (0,4800) */}
      <Stat x={0} y={4430} value="1,000,000" caption="FOLLOWERS" size={120} s={s} at={17.9} dim={s > 19.2} />
      <Cross x={0} y={4440} size={300} s={s} at={18.6} />
      <Forty x={0} y={4720} s={s} at={19.6} lit={s > 20.7 ? 40 : 0} />
      <Pill x={0} y={5130} text="40 PEOPLE · 1 PROBLEM YOU FIX" size={30} look="solid" s={s} at={20.7} />

      {/* D — the part nobody tells you (0,7200) */}
      <Pill x={0} y={6830} text="THE PART NOBODY TELLS YOU" size={32} s={s} at={22.3} />
      <div style={{position: 'absolute', left: 0, top: 7080, translate: '-50% -50%', fontFamily: FONT, fontWeight: 900, fontSize: 210, color: '#F6F6F6', opacity: pop(s, 23.0) * (1 - fade(s, 25.9, 0.3)), scale: `${0.7 + 0.3 * pop(s, 23.0)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>?</div>
      <div style={{opacity: 1 - fade(s, 25.9, 0.3)}}><Caption x={0} y={7260} text="WHY DO THOSE 40 BUY?" s={s} at={24.3} size={26} /></div>
      <WordBox x={0} y={7030} w={520} h={120} text="GOOD PRODUCT" size={46} s={s} at={26.2} />
      <Cross x={0} y={7030} size={230} s={s} at={26.9} />
      <WordBox x={0} y={7230} w={680} h={130} text="UNDERSTOOD INSTANTLY" size={46} solid s={s} at={28.2} />
      <div style={{position: 'absolute', left: 0, top: 7470, translate: '-50% -50%', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 96, color: '#F6F6F6', opacity: pop(s, 29.8), filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.45))'}}>
        CLEAR <span style={{color: '#8A8A8A'}}>&gt;</span> <span style={{color: '#8A8A8A'}}>CLEVER</span>
      </div>
      <Caption x={0} y={7560} text="EVERY TIME" s={s} at={31.2} size={24} />

      {/* E — forty small yeses (0,9700) */}
      <div style={{position: 'absolute', left: 0, top: 9320, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 64, lineHeight: 1.16, color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        <span style={{opacity: pop(s, 32.3)}}>NOT ONE BIG WIN.</span>
        <br />
        <span style={{display: 'inline-block', marginTop: 10, background: '#F4F4F4', color: '#000', padding: '2px 22px', borderRadius: 12, opacity: pop(s, 34.7)}}>40 SMALL YESES.</span>
      </div>
      <Forty x={0} y={9600} s={s} at={32.4} lit={yeses} />
      <Counter x={0} y={10090} s={s} a={34.6} b={36.4} size={110} at={33.0} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 700, z: 1.0},
  {t: 1.5, x: 0, y: 700, z: 1.05},
  {t: 3.0, x: 0, y: 720, z: 1.02},
  {t: 4.6, x: 0, y: 760, z: 1.0},
  {t: 7.9, x: 0, y: 2380, z: 1.0}, // break it down
  {t: 16.8, x: 0, y: 2400, z: 1.06},
  {t: 17.3, x: 0, y: 4720, z: 1.0}, // followers / forty
  {t: 21.8, x: 0, y: 4730, z: 1.05},
  {t: 22.2, x: 0, y: 7160, z: 1.0}, // nobody tells you
  {t: 31.8, x: 0, y: 7170, z: 1.06},
  {t: 32.2, x: 0, y: 9680, z: 1.0},
  {t: 37.4, x: 0, y: 9690, z: 1.05},
];
const MOVES = [7.9, 17.3, 22.2, 32.2];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.1, src: SFX('riser'), vol: 0.3},
  {t: 2.6, src: SFX('coins'), vol: 0.4},
  {t: 10.2, src: SFX('pop'), vol: 0.3},
  {t: 13.0, src: SFX('pop'), vol: 0.3},
  {t: 15.4, src: SFX('thud'), vol: 0.45},
  {t: 18.6, src: SFX('thud'), vol: 0.4},
  {t: 26.9, src: SFX('tick'), vol: 0.3},
  {t: 29.8, src: SFX('thud'), vol: 0.45},
  {t: 36.4, src: SFX('chime'), vol: 0.35},
];

export const TwentyK: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={34} frames={TWENTYK_FRAMES} music={music} wide={wide} hook={{line1: '$20,000 IS EASIER', line2: 'THAN YOU THINK', until: 4.4}} />
);
