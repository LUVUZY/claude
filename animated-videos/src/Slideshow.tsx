import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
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
type Shot = 'two' | 'mentor' | 'seller' | 'small' | 'desk' | 'deskSmall' | 'mentorSit' | 'sellerDesk' | 'think' | 'stress' | 'shrug' | 'present' | 'point' | 'argue' | 'counter' | 'deal' | 'whisper' | 'phone' | 'walk' | 'walkSmall' | 'counterSmall' | 'table' | 'lineup' | 'interro' | 'shoulders' | 'hug' | 'chest' | 'tie' | 'pat' | 'caseRed' | 'caseBlue' | 'caseGreen' | 'casePurple' | 'caseOrange' | 'casePink' | 'caseRoom' | 'caseVictim' | 'smug' | 'none';
export type Opt = {label: string; sub?: string; art?: React.ReactNode; good?: boolean; bad?: boolean};
export type Slide = {
  text: string;
  sub?: string; // small grey line under the text (listicle explanations)
  big?: boolean; // short punchy line: larger type
  shot?: Shot;
  m?: Eyes; // mentor eyes
  sl?: Eyes; // seller eyes
  cr?: Eyes; // extra characters' eyes (crowd scenes)
  card?: {title?: string; opts: Opt[]; source?: string};
  cta?: 'mind' | 'fix';
};

// Characters: one illustrated two-shot (public/slides/duo.png, 880x1168 coordinate space, generated for us with
// Higgsfield and upscaled). Eyes are drawn on top so each slide can change the expression; close-ups are crops.
// Each scene is one illustrated picture (generated for us with Higgsfield from a text prompt, styled on duo.png).
// Eyes are drawn on top so expressions change per slide; `k` scales the eyes to the head size.
type Head = {x: number; y: number; k: number};
const SCENES: Record<string, {src: string; w: number; h: number; m?: Head; sl?: Head; x?: Head[]}> = {
  duo: {src: 'slides/duo.png', w: 880, h: 1168, m: {x: 250, y: 642, k: 1}, sl: {x: 744, y: 656, k: 1}},
  desk: {src: 'slides/desk.jpg', w: 1744, h: 2336, m: {x: 302, y: 1386, k: 0.72}, sl: {x: 1338, y: 1402, k: 0.72}},
  mentorSit: {src: 'slides/mentor.jpg', w: 1744, h: 2336, m: {x: 850, y: 1000, k: 2.2}},
  sellerDesk: {src: 'slides/seller.jpg', w: 1744, h: 2336, sl: {x: 929, y: 845, k: 2.4}},
  think: {src: 'slides/think.jpg', w: 1744, h: 2336, sl: {x: 900, y: 950, k: 2.8}},
  // Pose library (Dec 13): more body language, same characters and style.
  stress: {src: 'slides/stress.jpg', w: 1744, h: 2336, sl: {x: 832, y: 1320, k: 1.9}},
  shrug: {src: 'slides/shrug.jpg', w: 1744, h: 2336, sl: {x: 776, y: 1140, k: 2.2}},
  present: {src: 'slides/present.jpg', w: 1744, h: 2336, sl: {x: 672, y: 1020, k: 2.5}},
  point: {src: 'slides/point.jpg', w: 1744, h: 2336, m: {x: 848, y: 1060, k: 2.7}},
  argue: {src: 'slides/argue.jpg', w: 1744, h: 2336, m: {x: 337, y: 1220, k: 1.9}, sl: {x: 1387, y: 1220, k: 1.9}},
  counter: {src: 'slides/counter.jpg', w: 1744, h: 2336, sl: {x: 864, y: 1200, k: 0.8}},
  deal: {src: 'slides/deal.jpg', w: 1744, h: 2336, m: {x: 376, y: 1100, k: 1.9}, sl: {x: 1364, y: 1112, k: 1.9}},
  whisper: {src: 'slides/whisper.jpg', w: 1744, h: 2336, m: {x: 672, y: 1200, k: 2.0}, sl: {x: 1224, y: 1300, k: 2.3}},
  phone: {src: 'slides/phone.jpg', w: 1744, h: 2336, sl: {x: 928, y: 1100, k: 2.8}},
  walk: {src: 'slides/walk.jpg', w: 1744, h: 2336, m: {x: 612, y: 1168, k: 0.9}, sl: {x: 1124, y: 1180, k: 0.85}},
  // Dec 13 b: touchy poses + murder-mystery cast (x = extra suspects' heads).
  table: {src: 'slides/table.jpg', w: 1744, h: 2336, sl: {x: 867, y: 1090, k: 0.75}, x: [{x: 477, y: 1100, k: 0.75}, {x: 1273, y: 1100, k: 0.75}, {x: 190, y: 1300, k: 0.7}, {x: 1550, y: 1300, k: 0.7}, {x: 170, y: 1700, k: 0.7}, {x: 1575, y: 1700, k: 0.7}]},
  lineup: {src: 'slides/lineup.jpg', w: 1744, h: 2336, sl: {x: 877, y: 1000, k: 0.6}, x: [{x: 150, y: 1000, k: 0.6}, {x: 397, y: 1000, k: 0.6}, {x: 637, y: 1000, k: 0.6}, {x: 1117, y: 1000, k: 0.6}, {x: 1357, y: 1000, k: 0.6}, {x: 1597, y: 1000, k: 0.6}]},
  interro: {src: 'slides/interro.jpg', w: 1744, h: 2336, sl: {x: 880, y: 1140, k: 1.75}},
  shoulders: {src: 'slides/shoulders.jpg', w: 1744, h: 2336, m: {x: 877, y: 760, k: 1.75}, sl: {x: 877, y: 1440, k: 1.75}},
  hug: {src: 'slides/hug.jpg', w: 1744, h: 2336, m: {x: 550, y: 1217, k: 2.1}, sl: {x: 1143, y: 1250, k: 2.1}},
  chest: {src: 'slides/chest.jpg', w: 1744, h: 2336, m: {x: 640, y: 1100, k: 2.1}, sl: {x: 1150, y: 1117, k: 2.1}},
  tie: {src: 'slides/tie.jpg', w: 1744, h: 2336, m: {x: 725, y: 1067, k: 2.1}, sl: {x: 1095, y: 1200, k: 2.0}},
  pat: {src: 'slides/pat.jpg', w: 1744, h: 2336, m: {x: 497, y: 1233, k: 2.1}, sl: {x: 900, y: 1500, k: 1.8}},
  // Murder-mystery case scenes (one per case, no reuse).
  caseRed: {src: 'slides/caseRed.jpg', w: 1744, h: 2336, x: [{x: 860, y: 1240, k: 2.3}]},
  caseBlue: {src: 'slides/caseBlue.jpg', w: 1744, h: 2336, x: [{x: 450, y: 1283, k: 2.1}]},
  caseGreen: {src: 'slides/caseGreen.jpg', w: 1744, h: 2336, x: [{x: 1250, y: 1100, k: 1.0}]},
  casePurple: {src: 'slides/casePurple.jpg', w: 1744, h: 2336, x: [{x: 863, y: 1000, k: 2.6}]},
  caseOrange: {src: 'slides/caseOrange.jpg', w: 1744, h: 2336, x: [{x: 873, y: 1200, k: 2.4}]},
  casePink: {src: 'slides/casePink.jpg', w: 1744, h: 2336, x: [{x: 873, y: 1167, k: 2.2}]},
  caseRoom: {src: 'slides/caseRoom.jpg', w: 1744, h: 2336},
  caseVictim: {src: 'slides/caseVictim.jpg', w: 1744, h: 2336, x: [{x: 1020, y: 1120, k: 0.9}]},
  smug: {src: 'slides/smug.jpg', w: 1744, h: 2336, sl: {x: 880, y: 967, k: 2.3}},
};
const EyesAt: React.FC<Head & {e: Eyes}> = ({x, y, k, e}) => {
  const xs = [x - 20 * k, x + 20 * k];
  if (e === 'happy') return <>{xs.map((cx) => <path key={cx} d={`M${cx - 9 * k} ${y + 4 * k} Q${cx} ${y - 9 * k} ${cx + 9 * k} ${y + 4 * k}`} fill="none" stroke="#fff" strokeWidth={4.5 * k} strokeLinecap="round" />)}</>;
  if (e === 'flat') return <>{xs.map((cx) => <path key={cx} d={`M${cx - 10 * k} ${y - 4 * k} H${cx + 10 * k} A${10 * k} ${11 * k} 0 0 1 ${cx - 10 * k} ${y - 4 * k} Z`} fill="#fff" />)}</>;
  const w = e === 'wide';
  return <>{xs.map((cx) => <ellipse key={cx} cx={cx} cy={y} rx={(w ? 9 : 7.5) * k} ry={(w ? 15 : 12) * k} fill="#fff" />)}</>;
};

const FEATHER = {maskImage: 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 12%)', maskComposite: 'intersect'} as const;
const SHOTS: Record<Exclude<Shot, 'none'>, {scene: string; left: number; top: number; w: number; h: number; view: string; feather?: boolean}> = {
  two: {scene: 'duo', left: 0, top: 497, w: 1080, h: 943, view: '0 400 880 768'},
  small: {scene: 'duo', left: 230, top: 927, w: 620, h: 513, view: '0 440 880 728', feather: true},
  mentor: {scene: 'duo', left: 0, top: 300, w: 1080, h: 1140, view: '-10 440 520 549'},
  seller: {scene: 'duo', left: 0, top: 300, w: 1080, h: 1140, view: '360 450 520 549'},
  desk: {scene: 'desk', left: 0, top: 560, w: 1080, h: 860, view: '0 940 1744 1389'},
  deskSmall: {scene: 'desk', left: 140, top: 900, w: 800, h: 540, view: '0 1150 1744 1178', feather: true},
  mentorSit: {scene: 'mentorSit', left: 0, top: 330, w: 1080, h: 1110, view: '250 600 1300 1336'},
  sellerDesk: {scene: 'sellerDesk', left: 0, top: 330, w: 1080, h: 1110, view: '-40 430 1824 1874'},
  think: {scene: 'think', left: 0, top: 330, w: 1080, h: 1110, view: '250 480 1300 1336'},
  stress: {scene: 'stress', left: 0, top: 330, w: 1080, h: 1110, view: '110 740 1444 1484'},
  shrug: {scene: 'shrug', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  present: {scene: 'present', left: 0, top: 330, w: 1080, h: 1110, view: '0 420 1744 1792'},
  point: {scene: 'point', left: 0, top: 330, w: 1080, h: 1110, view: '126 490 1444 1484'},
  argue: {scene: 'argue', left: 0, top: 330, w: 1080, h: 1110, view: '0 540 1744 1792'},
  counter: {scene: 'counter', left: 0, top: 560, w: 1080, h: 860, view: '0 900 1744 1389'},
  deal: {scene: 'deal', left: 0, top: 330, w: 1080, h: 1110, view: '0 420 1744 1792'},
  whisper: {scene: 'whisper', left: 0, top: 330, w: 1080, h: 1110, view: '0 530 1744 1792'},
  phone: {scene: 'phone', left: 0, top: 330, w: 1080, h: 1110, view: '206 480 1444 1484'},
  walk: {scene: 'walk', left: 0, top: 560, w: 1080, h: 860, view: '0 900 1744 1389'},
  walkSmall: {scene: 'walk', left: 140, top: 840, w: 800, h: 600, view: '0 990 1744 1308', feather: true},
  counterSmall: {scene: 'counter', left: 140, top: 840, w: 800, h: 600, view: '0 1040 1744 1308', feather: true},
  table: {scene: 'table', left: 0, top: 430, w: 1080, h: 1010, view: '0 705 1744 1631'},
  lineup: {scene: 'lineup', left: 0, top: 430, w: 1080, h: 1010, view: '0 705 1744 1631'},
  interro: {scene: 'interro', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  shoulders: {scene: 'shoulders', left: 0, top: 330, w: 1080, h: 1110, view: '0 260 1744 1792'},
  hug: {scene: 'hug', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  chest: {scene: 'chest', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  tie: {scene: 'tie', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  pat: {scene: 'pat', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  caseRed: {scene: 'caseRed', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  caseBlue: {scene: 'caseBlue', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  caseGreen: {scene: 'caseGreen', left: 0, top: 430, w: 1080, h: 1010, view: '0 705 1744 1631'},
  casePurple: {scene: 'casePurple', left: 0, top: 330, w: 1080, h: 1110, view: '0 400 1744 1792'},
  caseOrange: {scene: 'caseOrange', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  casePink: {scene: 'casePink', left: 0, top: 330, w: 1080, h: 1110, view: '0 544 1744 1792'},
  caseRoom: {scene: 'caseRoom', left: 0, top: 430, w: 1080, h: 1010, view: '0 705 1744 1631'},
  caseVictim: {scene: 'caseVictim', left: 0, top: 430, w: 1080, h: 1010, view: '0 705 1744 1631'},
  smug: {scene: 'smug', left: 0, top: 330, w: 1080, h: 1110, view: '0 420 1744 1792'},
};

const Duo: React.FC<{shot: Shot; m: Eyes; sl: Eyes; cr?: Eyes}> = ({shot, m, sl, cr = 'open'}) => {
  if (shot === 'none') return null;
  const cfg = SHOTS[shot];
  const sc = SCENES[cfg.scene];
  // Same framing as an SVG viewBox with "xMidYMin slice", but drawn with Remotion's <Img>, which waits for the picture
  // to load before the frame is captured (an SVG <image> could show the previous slide's art).
  const [vx, vy, vw, vh] = cfg.view.split(' ').map(Number);
  const k = Math.max(cfg.w / vw, cfg.h / vh);
  const ox = (cfg.w - vw * k) / 2 - vx * k;
  const oy = -vy * k;
  return (
    <div style={{position: 'absolute', left: cfg.left, top: cfg.top, width: cfg.w, height: cfg.h, overflow: 'hidden', ...(cfg.feather ? FEATHER : {})}}>
      <div style={{position: 'absolute', left: ox, top: oy, width: sc.w * k, height: sc.h * k}}>
        <Img src={staticFile(sc.src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
        <svg viewBox={`0 0 ${sc.w} ${sc.h}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
          {sc.m && <EyesAt {...sc.m} e={m} />}
          {sc.sl && <EyesAt {...sc.sl} e={sl} />}
          {sc.x?.map((h, i) => <EyesAt key={i} {...h} e={cr} />)}
        </svg>
      </div>
    </div>
  );
};

const Card: React.FC<{c: NonNullable<Slide['card']>; top?: number}> = ({c, top = 300}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top, background: '#FFFFFF', border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, padding: '28px 30px 30px', boxSizing: 'border-box'}}>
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
  const shot: Shot = slide.shot ?? (slide.cta || slide.card ? 'small' : 'two');
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: slide.big ? 130 : 110, textAlign: 'center', fontFamily: SANS, fontWeight: slide.big ? 800 : 700, fontSize: slide.big ? 64 : 44, lineHeight: 1.22, color: INK, letterSpacing: '-0.01em'}}>
        {slide.text}
        {slide.sub && <div style={{marginTop: 16, fontSize: 38, fontWeight: 600, lineHeight: 1.3, color: '#3E3A33', letterSpacing: 0}}>{slide.sub}</div>}
      </div>
      {slide.card && <Card c={slide.card} top={slide.sub ? 370 : 300} />}
      {slide.cta && <Cta kind={slide.cta} />}
      <Duo shot={shot} m={slide.m ?? 'open'} sl={slide.sl ?? 'open'} cr={slide.cr} />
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
