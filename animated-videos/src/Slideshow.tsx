import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import './brand';

// "Buyers Mind slideshows": TikTok photo-mode carousels (1080x1440, 3:4), one frame = one slide.
// Format studied from @compel.marketing (Dec 2026): one short line per slide at the top, two recurring faceless
// characters whose eyes carry the emotion, an A-vs-B card the viewer answers before swiping, the
// question → answer → "Why?" → named effect loop, 15–25 slides. Our own look: Buyers Mind paper + ink palette, our own
// characters (the Mentor and the Seller, yellow tie), real named studies on the cards, toolkit CTA on the last slide.

const PAPER = '#F3EDE1';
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

// Characters: one illustrated two-shot (public/slides/duo.png, 880x1168 coordinate space, generated for us with
// Higgsfield and upscaled). Eyes are drawn on top so each slide can change the expression; close-ups are crops.
const HEADS = {m: {x: 250, y: 642}, sl: {x: 744, y: 656}};
const EyesAt: React.FC<{x: number; y: number; e: Eyes}> = ({x, y, e}) => {
  const xs = [x - 20, x + 20];
  if (e === 'happy') return <>{xs.map((cx) => <path key={cx} d={`M${cx - 9} ${y + 4} Q${cx} ${y - 9} ${cx + 9} ${y + 4}`} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />)}</>;
  if (e === 'flat') return <>{xs.map((cx) => <path key={cx} d={`M${cx - 10} ${y - 4} H${cx + 10} A10 11 0 0 1 ${cx - 10} ${y - 4} Z`} fill="#fff" />)}</>;
  const w = e === 'wide';
  return <>{xs.map((cx) => <ellipse key={cx} cx={cx} cy={y} rx={w ? 9 : 7.5} ry={w ? 15 : 12} fill="#fff" />)}</>;
};

const Duo: React.FC<{shot: Shot; m: Eyes; sl: Eyes}> = ({shot, m, sl}) => {
  if (shot === 'none') return null;
  const cfg = {
    two: {left: 0, top: 497, w: 1080, h: 943, view: '0 400 880 768'},
    small: {left: 230, top: 927, w: 620, h: 513, view: '0 440 880 728'},
    mentor: {left: 0, top: 300, w: 1080, h: 1140, view: '-10 440 520 549'},
    seller: {left: 0, top: 300, w: 1080, h: 1140, view: '360 450 520 549'},
  }[shot];
  return (
    <div style={{position: 'absolute', left: cfg.left, top: cfg.top, width: cfg.w, height: cfg.h, overflow: 'hidden', ...(shot === 'small' ? {maskImage: 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 12%)', maskComposite: 'intersect'} : {})}}>
      <svg viewBox={cfg.view} width="100%" height="100%" preserveAspectRatio="xMidYMin slice">
        <image href={staticFile('slides/duo.png')} x={0} y={0} width={880} height={1168} />
        <EyesAt {...HEADS.m} e={m} />
        <EyesAt {...HEADS.sl} e={sl} />
      </svg>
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
