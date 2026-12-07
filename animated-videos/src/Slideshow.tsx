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

// Eyes sit on the turned face (3/4 view, looking right).
const EYE_X = [244, 274];
const EyesG: React.FC<{e: Eyes}> = ({e}) => {
  if (e === 'happy') return <>{EYE_X.map((x) => <path key={x} d={`M${x - 11} 158 Q${x} 142 ${x + 11} 158`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}</>;
  if (e === 'flat') return <>{EYE_X.map((x) => <path key={x} d={`M${x - 12} 148 H${x + 12} A12 13 0 0 1 ${x - 12} 148 Z`} fill="#fff" />)}</>;
  const w = e === 'wide';
  return <>{EYE_X.map((x) => <ellipse key={x} cx={x} cy={152} rx={w ? 11 : 9} ry={w ? 18 : 14} fill="#fff" />)}</>;
};

// Faceless silhouette in a 400x700 box, turned 3/4 to the right: one shape for head, neck and suit, with a grey
// offset rim on the back edge, white shirt V, white lapel lines and a tie (the Seller's is yellow).
const RIM = '#9C9C9C';
const BODY = 'M205 30 C262 28 300 90 296 160 C293 210 282 246 262 262 C252 270 242 272 236 274 L234 308 C280 325 335 360 360 415 C382 465 390 560 394 760 L6 760 C8 600 16 500 40 440 C66 380 130 330 176 300 L172 262 C146 238 128 200 126 150 C124 82 158 32 205 30 Z';
const Person: React.FC<{eyes: Eyes; tie: string}> = ({eyes, tie}) => (
  <g>
    <path d={BODY} fill={RIM} transform="translate(-13 -5)" />
    <path d={BODY} fill={INK} />
    <path d="M198 314 L236 306 L262 328 L248 480 L232 480 Z" fill="#FFFFFF" />
    <path d="M222 316 L242 312 L240 332 L250 432 L237 458 L224 432 L230 332 Z" fill={tie} stroke={tie === INK ? '#FFFFFF' : INK} strokeWidth={tie === INK ? 0 : 3} />
    <path d="M222 316 L242 312 L240 332 L230 332 Z" fill={tie === INK ? INK : tie} />
    <path d="M194 316 C204 390 216 470 228 600" stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M266 330 C262 410 258 500 256 600" stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M78 430 C90 520 96 620 96 760" stroke={RIM} strokeWidth={9} fill="none" />
    <EyesG e={eyes} />
  </g>
);

// The Mentor (left) and the Seller (right); the Mentor's hand rests on the Seller's shoulder in every shot.
// Close-ups are crops of the same picture, like a camera punching in.
const FINGERS: [number, number, number, number][] = [[514, 360, 550, 384], [516, 372, 553, 400], [511, 384, 546, 414], [502, 394, 530, 424]];
const Pair: React.FC<{m: Eyes; sl: Eyes; view: string}> = ({m, sl, view}) => (
  <svg viewBox={view} width="100%" height="100%" preserveAspectRatio="xMidYMin slice">
    <Person eyes={m} tie={INK} />
    <g transform="translate(400 12)"><Person eyes={sl} tie={YELLOW} /></g>
    <path d="M310 620 C370 540 430 450 492 384" stroke={RIM} strokeWidth={78} fill="none" strokeLinecap="round" transform="translate(-6 -4)" />
    <path d="M310 620 C370 540 430 450 492 384" stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" />
    <ellipse cx={500} cy={378} rx={34} ry={26} fill={INK} stroke={RIM} strokeWidth={5} transform="rotate(30 500 378)" />
    {FINGERS.map(([x1, y1, x2, y2], i) => (
      <g key={i}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={RIM} strokeWidth={22} strokeLinecap="round" />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={15} strokeLinecap="round" />
      </g>
    ))}
    <ellipse cx={500} cy={378} rx={30} ry={22} fill={INK} transform="rotate(30 500 378)" />
  </svg>
);

const Duo: React.FC<{shot: Shot; m: Eyes; sl: Eyes}> = ({shot, m, sl}) => {
  if (shot === 'none') return null;
  const cfg = {
    two: {left: 0, top: 430, w: 1080, h: 1010, view: '-10 0 820 760'},
    small: {left: 210, top: 880, w: 660, h: 560, view: '-10 0 820 700'},
    mentor: {left: 0, top: 330, w: 1080, h: 1110, view: '-10 10 560 580'},
    seller: {left: 0, top: 330, w: 1080, h: 1110, view: '300 20 560 580'},
  }[shot];
  return (
    <div style={{position: 'absolute', left: cfg.left, top: cfg.top, width: cfg.w, height: cfg.h, overflow: 'hidden'}}>
      <Pair m={m} sl={sl} view={cfg.view} />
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
