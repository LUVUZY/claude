import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import './brand';

// "Buyers Mind slideshows": TikTok photo-mode carousels (1080x1440, 3:4), one frame = one slide.
// Format studied from @compel.marketing (Dec 2026): one short line per slide at the top, two recurring faceless
// characters whose eyes carry the emotion, an A-vs-B card the viewer answers before swiping, the
// question → answer → "Why?" → named effect loop, 15–25 slides. Our own look: Buyers Mind paper + ink palette, our own
// characters (the Mentor and the Seller, yellow tie), real named studies on the cards, toolkit CTA on the last slide.

const PAPER = '#F2EEE4';
const INK = '#121212';
const RED = '#FF3B2F';
const YELLOW = '#FFD60A';
const BLUE = '#2B59FF';
const GREEN = '#1E9E5A';
const SANS = 'Inter, sans-serif';

export type Eyes = 'open' | 'flat' | 'happy' | 'wide';
type Shot = 'two' | 'mentor' | 'seller' | 'small' | 'none';
export type Opt = {label: string; sub?: string; art?: React.ReactNode; good?: boolean; bad?: boolean};
export type Slide = {
  text: string;
  big?: boolean; // short punchy line: larger type
  shot?: Shot;
  m?: Eyes; // mentor eyes
  sl?: Eyes; // seller eyes
  card?: {title?: string; opts: Opt[]; source?: string};
  cta?: 'mind' | 'fix';
};

const EyesG: React.FC<{e: Eyes}> = ({e}) => {
  const xs = [170, 230];
  if (e === 'happy') return <>{xs.map((x) => <path key={x} d={`M${x - 15} 132 Q${x} 112 ${x + 15} 132`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}</>;
  if (e === 'flat') return <>{xs.map((x) => <path key={x} d={`M${x - 15} 122 H${x + 15} A15 15 0 0 1 ${x - 15} 122 Z`} fill="#fff" />)}</>;
  const ry = e === 'wide' ? 24 : 18;
  return <>{xs.map((x) => <ellipse key={x} cx={x} cy={128} rx={e === 'wide' ? 14 : 11} ry={ry} fill="#fff" />)}</>;
};

// Faceless figure drawn in a 400x640 box: tall egg head with a grey offset rim, broad suit shoulders, lapels, white
// collar V and tie. The Seller wears a yellow tie.
const RIM = '#A8A398';
const HEAD = 'M200 18 C266 18 302 76 300 142 C298 204 260 254 200 262 C140 254 102 204 100 142 C98 76 134 18 200 18 Z';
const BODY = 'M8 900 L18 430 C26 350 86 306 160 292 L240 292 C314 306 374 350 382 430 L392 900 Z';
const Person: React.FC<{eyes: Eyes; tie: string}> = ({eyes, tie}) => (
  <g>
    <path d={BODY} fill={RIM} transform="translate(10 8)" />
    <path d={BODY} fill={INK} />
    <path d="M160 292 L200 400 L240 292 Z" fill="#FFFFFF" />
    <path d="M191 312 H209 L216 400 L200 432 L184 400 Z" fill={tie} stroke={INK} strokeWidth={3} />
    <path d="M150 296 L118 360 L170 392 L198 470 M250 296 L282 360 L230 392 L202 470" stroke="#55524C" strokeWidth={5} fill="none" strokeLinejoin="round" />
    <rect x={172} y={236} width={56} height={60} fill={INK} />
    <path d={HEAD} fill={RIM} transform="translate(12 8)" />
    <path d={HEAD} fill={INK} />
    <EyesG e={eyes} />
  </g>
);
const Figure: React.FC<{eyes: Eyes; tie: string}> = ({eyes, tie}) => (
  <svg viewBox="0 0 400 640" width="100%" height="100%" style={{overflow: 'visible'}}><Person eyes={eyes} tie={tie} /></svg>
);

// Two-shot: the Seller stands slightly behind, the Mentor in front with a hand on the Seller's shoulder.
const Pair: React.FC<{m: Eyes; sl: Eyes}> = ({m, sl}) => (
  <svg viewBox="0 0 820 700" width="100%" height="100%" style={{overflow: 'visible'}}>
    <g transform="translate(410 60) scale(0.92)"><Person eyes={sl} tie={YELLOW} /></g>
    <g><Person eyes={m} tie={INK} /></g>
    {/* mentor's sleeve reaching across to the seller's shoulder */}
    <path d="M330 470 C380 430 420 400 460 384 L478 420 C440 440 400 470 360 510 Z" fill={RIM} transform="translate(8 6)" />
    <path d="M330 470 C380 430 420 400 460 384 L478 420 C440 440 400 470 360 510 Z" fill={INK} />
    <path d="M452 380 C470 362 500 352 520 360 C534 366 532 384 516 392 L486 412 C476 420 462 420 454 410 Z" fill={INK} stroke={RIM} strokeWidth={5} />
    <path d="M490 368 L508 384 M500 362 L518 376" stroke="#55524C" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

const Duo: React.FC<{shot: Shot; m: Eyes; sl: Eyes}> = ({shot, m, sl}) => {
  if (shot === 'none') return null;
  if (shot === 'mentor' || shot === 'seller') {
    // Close-up: head and shoulders fill the lower slide.
    return (
      <div style={{position: 'absolute', left: 90, top: 470, width: 900, height: 900 * 1.6}}>
        <Figure eyes={shot === 'mentor' ? m : sl} tie={shot === 'mentor' ? INK : YELLOW} />
      </div>
    );
  }
  const cfg = shot === 'two' ? {left: 40, top: 560, w: 1000} : {left: 330, top: 1020, w: 460};
  return (
    <div style={{position: 'absolute', left: cfg.left, top: cfg.top, width: cfg.w, height: cfg.w * (700 / 820)}}>
      <Pair m={m} sl={sl} />
    </div>
  );
};

const Card: React.FC<{c: NonNullable<Slide['card']>}> = ({c}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top: 300, background: '#FFFFFF', border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, padding: '28px 30px 30px', boxSizing: 'border-box'}}>
    {c.title && <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 34, letterSpacing: '0.04em', color: INK, marginBottom: 20, textTransform: 'uppercase'}}>{c.title}</div>}
    <div style={{display: 'flex', gap: 22, justifyContent: 'center'}}>
      {c.opts.map((o, i) => (
        <div key={i} style={{flex: 1, minHeight: 300, borderRadius: 22, border: `4px solid ${o.good ? GREEN : o.bad ? RED : '#D9D4C7'}`, background: '#FAF8F2', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '18px 10px', position: 'relative'}}>
          {o.art}
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK, textAlign: 'center', marginTop: 14, lineHeight: 1.15}}>{o.label}</div>
          {o.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: '#6E6A60', textAlign: 'center', marginTop: 6}}>{o.sub}</div>}
          {(o.good || o.bad) && <div style={{position: 'absolute', top: -26, right: -18, width: 64, height: 64, borderRadius: 32, background: o.good ? GREEN : RED, border: `5px solid ${INK}`, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{o.good ? '✓' : '✕'}</div>}
        </div>
      ))}
    </div>
    {c.source && <div style={{marginTop: 22, display: 'flex', justifyContent: 'center'}}><span style={{background: INK, color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 22, letterSpacing: '0.08em', padding: '8px 16px', borderRadius: 10}}>SOURCE: {c.source}</span></div>}
  </div>
);

const Cta: React.FC<{kind: 'mind' | 'fix'}> = ({kind}) => (
  <div style={{position: 'absolute', left: 110, right: 110, top: 340, rotate: '-2deg', background: kind === 'mind' ? BLUE : YELLOW, border: `7px solid ${INK}`, borderRadius: 30, boxShadow: `14px 14px 0 ${INK}`, padding: '34px 38px', color: kind === 'mind' ? '#fff' : INK}}>
    <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 26, letterSpacing: '0.2em', opacity: 0.8}}>THE TOOLKIT</div>
    <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 76, lineHeight: 0.98, letterSpacing: '-0.02em', marginTop: 10}}>{kind === 'mind' ? 'INSIDE THE BUYERS MIND' : 'FIX YOUR PRODUCT'}</div>
    <div style={{marginTop: 22, display: 'inline-block', background: RED, color: '#fff', border: `5px solid ${INK}`, borderRadius: 16, padding: '8px 22px', fontFamily: SANS, fontWeight: 900, fontSize: 40}}>LINK IN BIO ↑</div>
  </div>
);

export const SlideView: React.FC<{slide: Slide}> = ({slide}) => {
  const shot: Shot = slide.cta ? 'small' : slide.shot ?? (slide.card ? 'small' : 'two');
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: slide.big ? 130 : 110, textAlign: 'center', fontFamily: SANS, fontWeight: slide.big ? 800 : 700, fontSize: slide.big ? 64 : 44, lineHeight: 1.22, color: INK, letterSpacing: '-0.01em'}}>
        {slide.text}
      </div>
      {slide.card && <Card c={slide.card} />}
      {slide.cta && <Cta kind={slide.cta} />}
      <Duo shot={shot} m={slide.m ?? 'open'} sl={slide.sl ?? 'open'} />
    </AbsoluteFill>
  );
};

export const Slideshow: React.FC<{slides: Slide[]}> = ({slides}) => {
  const f = useCurrentFrame();
  return <SlideView slide={slides[Math.min(f, slides.length - 1)]} />;
};

// ---------- small card art ----------
export const Pack: React.FC<{text: string; color?: string}> = ({text, color = '#F7B7A3'}) => (
  <div style={{width: 260, height: 190, borderRadius: 20, background: color, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 48, color: INK, textAlign: 'center', lineHeight: 1.05, whiteSpace: 'pre-line'}}>{text}</div>
);
export const Jar: React.FC<{n: number}> = ({n}) => (
  <svg width={230} height={257} viewBox="0 0 170 190">
    <rect x={35} y={8} width={100} height={24} rx={6} fill={INK} />
    <path d="M22 40 H148 V170 Q148 184 134 184 H36 Q22 184 22 170 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    {Array.from({length: n}, (_, i) => (
      <circle key={i} cx={50 + (i % 4) * 24} cy={164 - Math.floor(i / 4) * 26} r={12} fill="#C98A4B" stroke={INK} strokeWidth={3} />
    ))}
  </svg>
);
export const Tier: React.FC<{price: string; hi?: boolean}> = ({price, hi}) => (
  <div style={{width: 140, height: 180, borderRadius: 18, background: hi ? YELLOW : '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 44, color: INK}}>{price}</div>
);
