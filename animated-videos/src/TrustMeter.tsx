import React from 'react';

import {fr} from './LineKit';
import {P} from './MindReel';
import {Cue, Key, ProductReel, SANS, SERIF, SFXP, camAt, gone, lin, shakeAt, snap} from './ProductKit';
import SEG from './vo25-segs.json';

// V3.1 "Trust Meter" — POV: the screen IS your customer's phone. A BUYER TRUST meter drains with every thought.
// Script: public/vo25 (buyer = Ashley, narrator = Grayson). ~19 s. Repeatable: swap the thoughts, the drops and the toolkit.
const END = SEG._end;
export const TRUST_METER_FRAMES = fr(END);

const T = {
  b1: SEG.B1.t, // $49? for this?
  n1: SEG.N1.t, // that's your customer
  b2: SEG.B2.t, // who even makes this?
  b3: SEG.B3.t, // zero reviews. yeah... no.
  swipe: SEG.B3.t + SEG.B3.d + 0.15,
  n2: SEG.N2.t, // gone...
};
const W = {tell: 9.82, unless: 12.24, kit: 13.88, link: 15.84};

// trust drops: [time, value]
const DROPS: [number, number][] = [[0.0, 100], [1.35, 61], [5.75, 34], [6.8, 9], [8.35, 0]];
const trustAt = (s: number) => {
  let v = DROPS[0][1];
  for (let i = 1; i < DROPS.length; i++) {
    const [t, val] = DROPS[i];
    const prev = DROPS[i - 1][1];
    v = s < t ? v : prev + (val - prev) * lin(s, t, t + 0.45);
  }
  return v;
};

// The product page (page coordinates; the camera moves over it).
const PAGE_KEYS: Key[] = [
  {t: 0, x: 300, y: 905, z: 2.05}, // the price
  {t: 2.5, x: 540, y: 760, z: 0.92, glide: 0.5}, // the whole page
  {t: 4.9, x: 330, y: 850, z: 1.9, glide: 0.4}, // "by yourstore"
  {t: 6.45, x: 390, y: 990, z: 1.7, glide: 0.4}, // reviews
];

const Page: React.FC<{s: number}> = ({s}) => {
  const c = camAt(PAGE_KEYS, s);
  const swipe = lin(s, T.swipe, T.swipe + 0.35);
  const priceHot = s > 0.3;
  const revHot = s > T.b3 + 0.1;
  const brandHot = s > T.b2 + 0.2;
  const blur = Math.min(8, c.v / 900);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${540 - c.x * c.z - swipe * 1300}px, ${760 - c.y * c.z}px) scale(${c.z}) rotate(${-swipe * 8}deg)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: P.white}} />
        {/* browser bar */}
        <div style={{position: 'absolute', left: 60, right: 60, top: 160, height: 70, borderRadius: 35, border: `5px solid ${P.ink}`, display: 'flex', alignItems: 'center', paddingLeft: 34, fontFamily: SANS, fontWeight: 700, fontSize: 28, color: P.grey}}>yourstore.com/product</div>
        {/* image */}
        <div style={{position: 'absolute', left: 90, right: 90, top: 290, height: 470, borderRadius: 30, border: `6px solid ${P.ink}`, background: '#EDE8DC', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 210, height: 210, borderRadius: 28, border: `8px solid ${P.ink}`, background: P.yellow, boxShadow: `12px 12px 0 ${P.ink}`, rotate: `${Math.sin(s * 1.4) * 5}deg`}} />
        </div>
        <div style={{position: 'absolute', left: 100, top: 820, fontFamily: SANS, fontWeight: 700, fontSize: 26, color: brandHot ? P.red : P.grey, background: brandHot ? '#FFE3E0' : 'transparent', padding: '2px 8px', borderRadius: 6}}>by yourstore</div>
        <div style={{position: 'absolute', left: 100, top: 856, fontFamily: SANS, fontWeight: 900, fontSize: 46, color: P.ink}}>YOUR PRODUCT</div>
        <div style={{position: 'absolute', left: 100, top: 920, fontFamily: SANS, fontWeight: 900, fontSize: 56, color: priceHot ? P.red : P.ink}}>$49.00</div>
        <div style={{position: 'absolute', left: 100, top: 1000, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: revHot ? P.red : P.grey}}>☆☆☆☆☆ (0 reviews)</div>
        <div style={{position: 'absolute', left: 90, right: 90, top: 1080, height: 110, borderRadius: 55, background: P.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 38, letterSpacing: '0.08em', color: P.white}}>ADD TO CART</div>
      </div>
    </div>
  );
};

// Big inner-thought overlay (screen space)
const Thought: React.FC<{s: number; at: number; out: number; text: string; y?: number; size?: number}> = ({s, at, out, text, y = 330, size = 92}) => {
  const p = snap(s, at, 10);
  if (s < at || s > out + 0.3) return null;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', opacity: Math.min(1, p * 2) * gone(s, out), scale: `${0.6 + 0.4 * p}`, rotate: `${(1 - p) * -6 - 2}deg`}}>
      <span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 800, fontSize: size, lineHeight: 1.05, color: P.ink, background: P.yellow, padding: '6px 22px', borderRadius: 16, border: `6px solid ${P.ink}`, boxShadow: `10px 10px 0 ${P.ink}`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', whiteSpace: 'pre-line'}}>{text}</span>
    </div>
  );
};

const Meter: React.FC<{s: number}> = ({s}) => {
  const v = trustAt(s);
  const show = snap(s, 0.0) * gone(s, T.swipe + 0.4);
  const low = v < 40;
  const flash = low && Math.floor(s * 6) % 2 === 0 && v < 12;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1085, opacity: show, translate: `0 ${(1 - show) * 40}px`, background: P.paper, border: `6px solid ${P.ink}`, borderRadius: 28, boxShadow: `12px 12px 0 ${P.ink}`, padding: '16px 24px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: SANS, fontWeight: 900, color: P.ink, padding: '0 6px 10px'}}>
        <span style={{fontSize: 34, letterSpacing: '0.12em', background: P.white, padding: '2px 12px', borderRadius: 8, border: `4px solid ${P.ink}`}}>BUYER TRUST</span>
        <span style={{fontSize: 64, color: low ? P.red : P.ink, background: P.white, padding: '0 14px', borderRadius: 10, border: `4px solid ${P.ink}`, fontVariantNumeric: 'tabular-nums'}}>{Math.round(v)}%</span>
      </div>
      <div style={{height: 56, borderRadius: 28, border: `6px solid ${P.ink}`, background: P.white, boxShadow: `8px 8px 0 ${P.ink}`, overflow: 'hidden'}}>
        <div style={{width: `${v}%`, height: '100%', background: flash ? P.ink : low ? P.red : v < 70 ? P.yellow : '#3BD16F', transition: 'none'}} />
      </div>
    </div>
  );
};

const Kinetic: React.FC<{s: number; y: number; lines: {at: number; text: string; color?: string; mark?: string; size?: number}[]; out: number}> = ({s, y, lines, out}) => (
  <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', opacity: gone(s, out)}}>
    {lines.map((l, i) => {
      const p = snap(s, l.at);
      return (
        <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: l.size ?? 100, lineHeight: 1.04, letterSpacing: '-0.035em', color: l.color ?? P.ink, opacity: Math.min(1, p * 2), scale: `${0.7 + 0.3 * p}`, textTransform: 'uppercase'}}>
          <span style={{background: l.mark, padding: l.mark ? '0 16px' : 0, borderRadius: 12}}>{l.text}</span>
        </div>
      );
    })}
  </div>
);

const World: React.FC<{s: number}> = ({s}) => {
  const shake = shakeAt(s, [1.35, 6.8, 8.35, T.swipe + 0.3, W.kit], 16);
  const redFlash = [1.35, 6.8, 8.35].reduce((a, h) => a + (s > h && s < h + 0.18 ? 0.22 * (1 - (s - h) / 0.18) : 0), 0);
  const headP = snap(s, W.unless - 0.1, 14);
  return (
    <div style={{position: 'absolute', inset: 0, translate: `${shake}px ${shake * 0.5}px`}}>
      {s < T.swipe + 0.5 && <Page s={s} />}
      {s < T.swipe + 0.5 && <Meter s={s} />}
      <div style={{position: 'absolute', inset: 0, background: P.red, opacity: redFlash, pointerEvents: 'none'}} />

      {/* POV label */}
      {s > 2.2 && s < T.b2 && (
        <div style={{position: 'absolute', left: 540, top: 330, translate: '-50% -50%', scale: `${snap(s, 2.2)}`, rotate: '-3deg', background: P.ink, color: P.paper, border: `5px solid ${P.ink}`, borderRadius: 14, padding: '12px 26px', fontFamily: SANS, fontWeight: 900, fontSize: 40, whiteSpace: 'nowrap'}}>
          YOUR CUSTOMER · 0:03
        </div>
      )}

      <Thought s={s} at={0.0} out={2.15} text={'$49??\nFOR THIS??'} y={300} size={104} />
      <Thought s={s} at={T.b2} out={T.b3 - 0.05} text="Who even makes this?" y={330} size={80} />
      <Thought s={s} at={T.b3} out={T.swipe} text={'Zero reviews.'} y={330} size={84} />
      <Thought s={s} at={7.7} out={T.swipe} text={'yeah… no.'} y={480} size={84} />

      {/* GONE */}
      {s > T.swipe && (
        <>
          <div style={{position: 'absolute', inset: 0, background: P.paper}} />
          <Kinetic s={s} y={420} lines={[{at: T.swipe + 0.15, text: 'GONE.', color: P.white, mark: P.red, size: 220}]} out={W.unless - 0.2} />
          <Kinetic s={s} y={760} lines={[{at: W.tell, text: "They'll never", size: 84}, {at: 10.6, text: 'tell you why.', size: 84}]} out={W.unless - 0.2} />
        </>
      )}

      {/* Unless you know what they're thinking: a head full of their thoughts */}
      {s > W.unless - 0.2 && s < W.kit + 0.4 && (
        <div style={{position: 'absolute', left: 540, top: 760, translate: '-50% -50%', scale: `${0.5 + 0.5 * headP}`, opacity: Math.min(1, headP * 2) * gone(s, W.kit + 0.1)}}>
          <svg width={620} height={760} viewBox="0 0 620 760" style={{overflow: 'visible'}}>
            <circle cx={310} cy={300} r={280} fill={P.white} stroke={P.ink} strokeWidth={10} />
            <path d="M150 560 Q310 640 470 560 L520 760 L100 760 Z" fill={P.white} stroke={P.ink} strokeWidth={10} strokeLinejoin="round" />
          </svg>
          {['$49?? for this??', 'who makes this?', 'zero reviews', 'yeah… no'].map((t, i) => {
            const a = s * 0.9 + (i * Math.PI) / 2;
            const p = snap(s, W.unless + 0.15 + i * 0.15);
            return (
              <div key={t} style={{position: 'absolute', left: 310 + Math.cos(a) * 120, top: 300 + Math.sin(a) * 175, translate: '-50% -50%', scale: `${p}`, whiteSpace: 'nowrap', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: P.ink, background: i % 2 ? P.yellow : '#E9E4D8', border: `4px solid ${P.ink}`, borderRadius: 30, padding: '8px 18px'}}>{t}</div>
            );
          })}
        </div>
      )}
      {s > W.unless - 0.2 && s < W.kit + 0.4 && <Kinetic s={s} y={300} lines={[{at: W.unless, text: 'Unless you know', size: 70}, {at: 12.9, text: "what they're thinking", size: 70, mark: P.yellow}]} out={W.kit + 0.1} />}

      {/* Toolkit + CTA */}
      {s > W.kit && (
        <>
          <div style={{position: 'absolute', left: 540, top: 600, translate: '-50% -50%', scale: `${0.4 + 0.6 * snap(s, W.kit, 10)}`, rotate: `${-4 + (1 - snap(s, W.kit, 10)) * 18}deg`}}>
            <div style={{width: 700, background: P.blue, border: `8px solid ${P.ink}`, borderRadius: 34, boxShadow: `20px 20px 0 ${P.ink}`, padding: '40px 44px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 28, letterSpacing: '0.2em', color: P.white, opacity: 0.8}}>THE TOOLKIT</div>
              <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 900, fontSize: 84, lineHeight: 0.96, letterSpacing: '-0.03em', color: P.white}}>INSIDE THE BUYERS MIND</div>
            </div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1010, translate: '-50% -50%', scale: `${snap(s, W.link, 9) * (1 + Math.sin(s * 6) * 0.02)}`, rotate: '3deg'}}>
            <div style={{background: P.red, border: `8px solid ${P.ink}`, borderRadius: 26, boxShadow: `14px 14px 0 ${P.ink}`, padding: '18px 44px', fontFamily: SANS, fontWeight: 900, fontSize: 112, lineHeight: 1, letterSpacing: '-0.04em', color: P.white, whiteSpace: 'nowrap'}}>LINK IN BIO ↑</div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1190, translate: '-50% -50%', fontFamily: SANS, fontWeight: 800, fontSize: 28, letterSpacing: '0.3em', color: P.ink, opacity: snap(s, 16.6)}}>THE BUYERS MIND</div>
        </>
      )}
    </div>
  );
};

const CUES: Cue[] = [
  {t: 0.0, src: SFXP('thud'), vol: 0.5},
  {t: 1.35, src: SFXP('thud'), vol: 0.55},
  {t: 2.15, src: SFXP('whoosh'), vol: 0.3},
  {t: 4.6, src: SFXP('whoosh'), vol: 0.25},
  {t: 5.75, src: SFXP('tick'), vol: 0.4},
  {t: 6.2, src: SFXP('whoosh'), vol: 0.25},
  {t: 6.8, src: SFXP('thud'), vol: 0.55},
  {t: 8.35, src: SFXP('thud'), vol: 0.6},
  {t: T.swipe, src: SFXP('whoosh'), vol: 0.45},
  {t: W.unless, src: SFXP('pop'), vol: 0.35},
  {t: W.kit, src: SFXP('thud'), vol: 0.6},
  {t: W.link, src: SFXP('chime'), vol: 0.3},
];

export const TrustMeter: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <ProductReel World={World} vo={25} end={END} cues={CUES} bg={P.paper} music={music} wide={wide} />
);
