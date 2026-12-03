import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {FPS, fr, useSec} from './LineKit';
import './brand'; // loads Inter + Fraunces

// V3 — "Inner Monologue" product reels for The Buyers Mind (Dec 2026).
// Look: warm paper, thick ink outlines, hard offset shadows (neo-brutalist), one hot red for the moment a sale dies,
// highlighter yellow and cobalt for the two toolkits. Two voices: a narrator, and the buyer's inner thoughts (echoed).
// Format (repeatable): hook in giant kinetic type → a phone shows YOUR product page while the buyer's thoughts pop up,
// second by second → the tab closes → 1–2 real stats on cards → the two toolkits → LINK IN BIO.
// Each episode only changes the `Episode` data at the bottom (thoughts, what the finger looks at, stats, timings).

export const P = {
  paper: '#F2EEE4',
  ink: '#121212',
  red: '#FF3B2F',
  yellow: '#FFD60A',
  blue: '#2B59FF',
  grey: '#9A958B',
  white: '#FFFFFF',
};
const SANS = 'Inter, sans-serif';
const SERIF = 'Fraunces, serif';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const snap = (s: number, at: number, damping = 12) => (s < at ? 0 : spring({frame: fr(s - at), fps: FPS, config: {damping, mass: 0.45, stiffness: 210}}));
const lin = (s: number, a: number, b: number) => interpolate(s, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const gone = (s: number, at: number, d = 0.25) => 1 - interpolate(s, [at, at + d], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
const between = (s: number, a: number, b: number) => s >= a && s < b;

const Box: React.FC<{x: number; y: number; w: number; h: number; bg?: string; sh?: number; r?: number; rot?: number; sc?: number; op?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, bg = P.white, sh = 12, r = 22, rot = 0, sc = 1, op = 1, children, style}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, background: bg, border: `6px solid ${P.ink}`, borderRadius: r, boxShadow: `${sh}px ${sh}px 0 ${P.ink}`, rotate: `${rot}deg`, scale: `${sc}`, opacity: op, ...style}}>
    {children}
  </div>
);

// Giant kinetic line: pops in word-group by word-group.
const Kinetic: React.FC<{s: number; y: number; lines: {at: number; text: string; color?: string; mark?: string; size?: number}[]; out: number}> = ({s, y, lines, out}) => {
  const o = gone(s, out);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: o, translate: `0 ${(1 - o) * -60}px`}}>
      {lines.map((l, i) => {
        const p = snap(s, l.at);
        return (
          <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: l.size ?? 104, lineHeight: 1.02, letterSpacing: '-0.035em', color: l.color ?? P.ink, opacity: Math.min(1, p * 2), scale: `${0.7 + 0.3 * p}`, rotate: `${(1 - p) * -4}deg`, textTransform: 'uppercase'}}>
            <span style={{background: l.mark, padding: l.mark ? '0 16px' : 0, borderRadius: 12, boxDecorationBreak: 'clone'}}>{l.text}</span>
          </div>
        );
      })}
    </div>
  );
};

// A sticker-style label (rotated, hard shadow).
const Sticker: React.FC<{x: number; y: number; text: string; s: number; at: number; bg?: string; color?: string; size?: number; rot?: number; out?: number}> = ({x, y, text, s, at, bg = P.yellow, color = P.ink, size = 34, rot = -4, out = 999}) => {
  const p = snap(s, at, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, translate: '-50% -50%', whiteSpace: 'nowrap', background: bg, color, border: `5px solid ${P.ink}`, borderRadius: 14, boxShadow: `8px 8px 0 ${P.ink}`, padding: '10px 22px', fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: '0.02em', textTransform: 'uppercase', rotate: `${rot + (1 - p) * 12}deg`, scale: `${p}`, opacity: gone(s, out)}}>
      {text}
    </div>
  );
};

// The buyer's inner thought: serif italic, typed out, in a cloud-like bubble. Turns grey when the next one arrives.
const Thought: React.FC<{x: number; y: number; text: string; s: number; at: number; dur: number; until: number; side: 'l' | 'r'; out: number}> = ({x, y, text, s, at, dur, until, side, out}) => {
  const p = snap(s, at, 11);
  const n = Math.round(interpolate(s, [at, at + dur * 0.8], [0, text.length], clamp));
  const old = s > until;
  return (
    <div style={{position: 'absolute', left: x, top: y, translate: side === 'l' ? '-100% -50%' : '0 -50%', opacity: Math.min(1, p * 2) * gone(s, out), scale: `${(0.6 + 0.4 * p) * (old ? 0.88 : 1)}`, transformOrigin: side === 'l' ? '100% 100%' : '0 100%', transition: 'none'}}>
      <div style={{position: 'relative', background: old ? '#E4DFD3' : P.white, border: `5px solid ${old ? P.grey : P.ink}`, borderRadius: 40, boxShadow: old ? 'none' : `10px 10px 0 ${P.ink}`, padding: '20px 30px', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 42, lineHeight: 1.12, color: old ? P.grey : P.ink, whiteSpace: 'pre'}}>
        {text.slice(0, n)}
        <span style={{opacity: n < text.length ? 1 : 0}}>|</span>
      </div>
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', [side === 'l' ? 'right' : 'left']: i === 0 ? 30 : 6, bottom: i === 0 ? -34 : -62, width: i === 0 ? 26 : 16, height: i === 0 ? 26 : 16, borderRadius: '50%', background: old ? '#E4DFD3' : P.white, border: `4px solid ${old ? P.grey : P.ink}`}} />
      ))}
    </div>
  );
};

// Phone with a generic product page ("YOUR PRODUCT").
type Focus = {at: number; on: 'image' | 'price' | 'reviews' | 'close' | 'buy'};
const FOCUS_Y: Record<Focus['on'], [number, number]> = {image: [0, -170], price: [-90, 95], reviews: [40, 175], buy: [0, 300], close: [175, -350]};

const Phone: React.FC<{s: number; x: number; y: number; at: number; closeAt: number; focus: Focus[]; price: string; reviewsAt: number; priceAt: number; sc?: number}> = ({s, x, y, at, closeAt, focus, price, reviewsAt, priceAt, sc = 1}) => {
  const inP = snap(s, at, 13);
  const shut = lin(s, closeAt, closeAt + 0.35);
  if (s < at || shut >= 1) return null;
  // finger target
  let fx = 0;
  let fy = 420;
  for (let i = 0; i < focus.length; i++) {
    if (s >= focus[i].at) {
      const prev = i === 0 ? [0, 420] : FOCUS_Y[focus[i - 1].on];
      const cur = FOCUS_Y[focus[i].on];
      const k = lin(s, focus[i].at, focus[i].at + 0.45);
      fx = prev[0] + (cur[0] - prev[0]) * k;
      fy = prev[1] + (cur[1] - prev[1]) * k;
    }
  }
  const tap = focus.some((f) => f.on === 'close' && s > f.at + 0.5 && s < f.at + 0.75) ? 0.8 : 1;
  const priceP = snap(s, priceAt, 9);
  const revP = snap(s, reviewsAt, 9);
  const W = 430;
  const H = 860;
  return (
    <div style={{position: 'absolute', left: x, top: y, translate: '-50% -50%', scale: `${sc * (0.6 + 0.4 * inP) * (1 - shut * 0.9)}`, rotate: `${(1 - inP) * 8 + shut * -18}deg`, opacity: Math.min(1, inP * 2) * (1 - shut)}}>
      <div style={{position: 'relative', width: W, height: H, background: P.white, border: `8px solid ${P.ink}`, borderRadius: 58, boxShadow: `16px 16px 0 ${P.ink}`, overflow: 'hidden'}}>
        {/* browser bar */}
        <div style={{position: 'absolute', left: 22, right: 22, top: 26, height: 54, borderRadius: 27, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', paddingLeft: 22, fontFamily: SANS, fontWeight: 700, fontSize: 20, color: P.grey}}>yourstore.com</div>
        <div style={{position: 'absolute', right: 30, top: 34, width: 40, height: 40, borderRadius: 20, background: s > closeAt - 0.6 ? P.red : P.paper, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 24, color: s > closeAt - 0.6 ? P.white : P.ink}}>✕</div>
        {/* product image */}
        <div style={{position: 'absolute', left: 30, right: 30, top: 104, height: 330, borderRadius: 24, border: `5px solid ${P.ink}`, background: '#E9E4D8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          <div style={{width: 150, height: 150, borderRadius: 20, border: `6px solid ${P.ink}`, background: P.yellow, rotate: `${Math.sin(s * 1.3) * 4}deg`, boxShadow: `8px 8px 0 ${P.ink}`}} />
        </div>
        {/* title */}
        <div style={{position: 'absolute', left: 34, top: 466, fontFamily: SANS, fontWeight: 900, fontSize: 36, color: P.ink, letterSpacing: '-0.01em'}}>YOUR PRODUCT</div>
        <div style={{position: 'absolute', left: 34, width: 300, top: 516, height: 14, borderRadius: 7, background: '#D9D3C6'}} />
        <div style={{position: 'absolute', left: 34, width: 230, top: 542, height: 14, borderRadius: 7, background: '#D9D3C6'}} />
        {/* price */}
        <div style={{position: 'absolute', left: 34, top: 580, fontFamily: SANS, fontWeight: 900, fontSize: 44 + 18 * priceP * gone(s, priceAt + 1.6, 0.4), color: priceP > 0.5 ? P.red : P.ink, transformOrigin: '0 50%'}}>{price}</div>
        {/* reviews */}
        <div style={{position: 'absolute', left: 34, top: 650, display: 'flex', alignItems: 'center', gap: 6, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: P.grey}}>
          <span style={{letterSpacing: 2}}>☆☆☆☆☆</span>
          <span style={{display: 'inline-block', transformOrigin: '0 50%', marginLeft: 6, color: revP > 0.5 ? P.red : P.grey, scale: `${1 + 0.35 * revP * gone(s, reviewsAt + 1.8, 0.4)}`}}>(0 reviews)</span>
        </div>
        {/* buy button */}
        <div style={{position: 'absolute', left: 30, right: 30, bottom: 40, height: 84, borderRadius: 42, background: P.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 30, letterSpacing: '0.08em', color: P.white}}>ADD TO CART</div>
      </div>
      {/* finger */}
      <div style={{position: 'absolute', left: W / 2 + fx - 34, top: H / 2 + fy - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(18,18,18,0.22)', border: `5px solid ${P.ink}`, scale: `${tap}`}} />
    </div>
  );
};

// Stat card: source tag + huge counting number + caption, with a visual below.
const StatCard: React.FC<{s: number; at: number; out: number; y: number; source: string; value: (k: number) => string; caption: string; dur?: number; children?: (k: number) => React.ReactNode}> = ({s, at, out, y, source, value, caption, dur = 1.0, children}) => {
  const p = snap(s, at, 13);
  const k = lin(s, at + 0.2, at + 0.2 + dur);
  const o = gone(s, out);
  if (s < at || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: y, translate: '-50% -50%', scale: `${0.75 + 0.25 * p}`, opacity: Math.min(1, p * 2) * o, rotate: `${(1 - p) * -5}deg`}}>
      <div style={{position: 'relative', width: 860, background: P.white, border: `7px solid ${P.ink}`, borderRadius: 34, boxShadow: `16px 16px 0 ${P.ink}`, padding: '48px 40px 44px', textAlign: 'center'}}>
        <div style={{position: 'absolute', left: '50%', top: 0, translate: '-50% -50%', background: P.ink, color: P.paper, borderRadius: 12, padding: '10px 22px', fontFamily: SANS, fontWeight: 900, fontSize: 26, letterSpacing: '0.14em', whiteSpace: 'nowrap'}}>{source}</div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 190, lineHeight: 1, letterSpacing: '-0.05em', color: P.ink, fontVariantNumeric: 'tabular-nums'}}>{value(k)}</div>
        <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: '0.02em', color: P.ink, textTransform: 'uppercase'}}>{caption}</div>
        {children && <div style={{marginTop: 30}}>{children(k)}</div>}
      </div>
    </div>
  );
};

const Cart: React.FC<{dead: boolean; fall: number}> = ({dead, fall}) => (
  <svg width={62} height={56} viewBox="0 0 62 56" style={{translate: `0 ${fall * 26}px`, rotate: `${fall * 24}deg`, opacity: 1 - fall * 0.35}}>
    <path d="M3 6 H13 L20 36 H50 L57 14 H16" fill="none" stroke={dead ? P.red : P.ink} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={24} cy={47} r={5} fill={dead ? P.red : P.ink} />
    <circle cx={46} cy={47} r={5} fill={dead ? P.red : P.ink} />
  </svg>
);

// A toolkit "product box": slab with hard shadow, name and promise.
const Kit: React.FC<{s: number; at: number; tagAt: number; x: number; y: number; bg: string; fg: string; no: string; name: string; tag: string; rot: number}> = ({s, at, tagAt, x, y, bg, fg, no, name, tag, rot}) => {
  const p = snap(s, at, 11);
  const t = snap(s, tagAt, 12);
  return (
    <div style={{position: 'absolute', left: x, top: y, translate: '-50% -50%', scale: `${0.5 + 0.5 * p}`, opacity: Math.min(1, p * 2), rotate: `${rot + (1 - p) * 14}deg`}}>
      <div style={{width: 440, height: 520, background: bg, border: `7px solid ${P.ink}`, borderRadius: 30, boxShadow: `18px 18px 0 ${P.ink}`, padding: 36, boxSizing: 'border-box', display: 'flex', flexDirection: 'column'}}>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 24, letterSpacing: '0.2em', color: fg, opacity: 0.8}}>TOOLKIT {no}</div>
        <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 900, fontSize: 60, lineHeight: 0.98, letterSpacing: '-0.03em', color: fg, textTransform: 'uppercase'}}>{name}</div>
        <div style={{flex: 1}} />
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 34, lineHeight: 1.15, color: fg, opacity: Math.min(1, t * 2), translate: `0 ${(1 - t) * 20}px`}}>{tag}</div>
      </div>
    </div>
  );
};

// ---------- Episode 01: "Ten seconds" ----------
const EP = {
  vo: 24,
  end: 46.5,
  hook: [
    {at: 0.0, text: 'Your customer'},
    {at: 0.75, text: 'thought your'},
    {at: 1.4, text: 'product was a'},
    {at: 2.35, text: 'scam.', color: P.white, mark: P.red, size: 150},
  ],
  hookOut: 4.0,
  hook2: {at: 4.15, text: "HERE'S EVERY THOUGHT THEY HAD"},
  phoneAt: 4.2,
  closeAt: 16.25,
  price: '$49',
  priceAt: 9.5,
  reviewsAt: 11.0,
  focus: [
    {at: 6.0, on: 'image'},
    {at: 8.6, on: 'price'},
    {at: 10.8, on: 'reviews'},
    {at: 13.9, on: 'buy'},
    {at: 15.4, on: 'close'},
  ] as Focus[],
  thoughts: [
    {at: 6.06, dur: 1.9, text: 'Okay…\nwhat even is this?', side: 'r' as const, y: 490},
    {at: 8.68, dur: 1.4, text: 'Wait. How much?', side: 'r' as const, y: 670},
    {at: 10.92, dur: 2.2, text: 'No reviews?\nIs this a scam?', side: 'r' as const, y: 880},
    {at: 13.92, dur: 2.3, text: "Eh. I'll come\nback later.", side: 'r' as const, y: 1110},
  ],
};

export const MIND_TEN_SECONDS_FRAMES = fr(EP.end);

const World: React.FC<{s: number}> = ({s}) => {
  const clock = Math.min(10, Math.max(0, Math.floor(interpolate(s, [5.9, 16.25], [0, 10], clamp))));
  const closed = s >= EP.closeAt;
  // screen shake on impacts
  const hits = [2.35, EP.closeAt + 0.1, 34.76, 37.53];
  const shake = hits.reduce((a, h) => a + (s > h && s < h + 0.3 ? Math.sin((s - h) * 90) * 10 * (1 - (s - h) / 0.3) : 0), 0);
  return (
    <div style={{position: 'absolute', inset: 0, translate: `${shake}px ${shake * 0.6}px`}}>
      {/* HOOK */}
      <Kinetic s={s} y={360} lines={EP.hook} out={EP.hookOut} />
      <Sticker x={540} y={1020} text="…and left in 10 seconds" s={s} at={2.6} bg={P.ink} color={P.paper} size={40} rot={-3} out={EP.hookOut} />

      {/* PHONE + THOUGHTS */}
      {between(s, EP.phoneAt, EP.closeAt + 0.6) && (
        <>
          <Sticker x={540} y={335} text={EP.hook2.text} s={s} at={EP.hook2.at} bg={P.yellow} size={30} rot={-2} out={EP.closeAt} />
          <Phone s={s} x={330} y={790} at={EP.phoneAt} closeAt={EP.closeAt} focus={EP.focus} price={EP.price} priceAt={EP.priceAt} reviewsAt={EP.reviewsAt} sc={0.86} />
          {/* clock */}
          <div style={{position: 'absolute', left: 175, top: 400, translate: '-50% -50%', scale: `${snap(s, 5.8) * 0.85}`, rotate: '6deg', background: clock >= 8 ? P.red : P.white, border: `6px solid ${P.ink}`, borderRadius: 999, boxShadow: `8px 8px 0 ${P.ink}`, width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 52, color: clock >= 8 ? P.white : P.ink, fontVariantNumeric: 'tabular-nums'}}>
            0:{String(clock).padStart(2, '0')}
          </div>
          {EP.thoughts.map((t, i) => (
            <Thought key={i} s={s} at={t.at} dur={t.dur} text={t.text} side={t.side} x={t.side === 'r' ? 545 : 610} y={t.y} until={EP.thoughts[i + 1]?.at ?? EP.closeAt} out={EP.closeAt} />
          ))}
        </>
      )}

      {/* TAB CLOSED */}
      <Sticker x={540} y={700} text="TAB CLOSED" s={s} at={EP.closeAt + 0.05} bg={P.red} color={P.white} size={110} rot={-7} out={18.6} />
      <Kinetic s={s} y={900} lines={[{at: 17.2, text: 'They never', size: 92}, {at: 17.85, text: 'came back.', size: 92}]} out={18.6} />

      {/* STAT 1 — Nielsen Norman Group: the first 10 seconds */}
      <StatCard s={s} at={18.7} out={23.9} y={720} source="NIELSEN NORMAN GROUP" value={(k) => `${Math.round(k * 10)} SEC`} caption="decide if they stay or leave" dur={1.6}>
        {(k) => (
          <div style={{height: 34, borderRadius: 17, border: `5px solid ${P.ink}`, overflow: 'hidden', background: P.paper}}>
            <div style={{width: `${k * 100}%`, height: '100%', background: k > 0.8 ? P.red : P.yellow}} />
          </div>
        )}
      </StatCard>

      {/* STAT 2 — Baymard: ~70% of carts abandoned */}
      <StatCard s={s} at={24.1} out={28.95} y={720} source="BAYMARD INSTITUTE" value={(k) => `~${Math.round(k * 70)}%`} caption="of online carts get abandoned" dur={1.4}>
        {(k) => (
          <div style={{display: 'flex', justifyContent: 'center', gap: 14}}>
            {Array.from({length: 10}, (_, i) => {
              const dead = i < 7 && k * 7 > i + 0.2;
              const f = i < 7 ? lin(s, 26.4 + i * 0.08, 27.0 + i * 0.08) : 0;
              return <Cart key={i} dead={dead} fall={f} />;
            })}
          </div>
        )}
      </StatCard>

      {/* "They told you. Just not out loud." */}
      {between(s, 29.0, 32.8) && (
        <>
          {EP.thoughts.map((t, i) => {
            const p = snap(s, 29.1 + i * 0.12, 13);
            const pos = [[300, 330], [760, 470], [330, 1120], [770, 1180]][i];
            return (
              <div key={i} style={{position: 'absolute', left: pos[0], top: pos[1], translate: '-50% -50%', scale: `${0.8 * p}`, opacity: 0.55 * gone(s, 32.5), whiteSpace: 'nowrap', background: '#E4DFD3', border: `5px solid ${P.grey}`, borderRadius: 40, padding: '18px 28px', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 40, color: P.grey, rotate: `${[-5, 4, 3, -4][i]}deg`}}>
                {t.text}
              </div>
            );
          })}
          <Kinetic s={s} y={600} lines={[{at: 29.08, text: 'Your buyer told', size: 96}, {at: 29.6, text: 'you exactly', size: 96}, {at: 30.3, text: 'why they left.', size: 96}]} out={32.5} />
          <Sticker x={540} y={960} text="just not out loud" s={s} at={31.25} bg={P.ink} color={P.paper} size={46} rot={3} out={32.5} />
        </>
      )}

      {/* TOOLKITS */}
      {between(s, 32.6, 40.5) && (
        <>
          <Kinetic s={s} y={300} lines={[{at: 32.72, text: 'So we built', size: 76}, {at: 33.45, text: 'two toolkits', size: 76, mark: P.yellow}]} out={40.3} />
          <Kit s={s} at={34.7} tagAt={35.8} x={300} y={880} bg={P.yellow} fg={P.ink} no="01" name="Fix Your Product" tag="Find what's killing the sale." rot={-5} />
          <Kit s={s} at={37.45} tagAt={38.95} x={790} y={930} bg={P.blue} fg={P.white} no="02" name="Inside the Buyers Mind" tag="Hear what they're really thinking." rot={5} />
        </>
      )}

      {/* CTA */}
      {s >= 40.4 && (
        <>
          <div style={{position: 'absolute', left: 540, top: 560, translate: '-50% -50%', scale: `${snap(s, 40.5, 9) * (1 + Math.sin(s * 5) * 0.015)}`, rotate: '-4deg'}}>
            <div style={{background: P.red, border: `8px solid ${P.ink}`, borderRadius: 30, boxShadow: `18px 18px 0 ${P.ink}`, padding: '26px 54px', fontFamily: SANS, fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: '-0.04em', color: P.white, whiteSpace: 'nowrap'}}>LINK IN BIO</div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 760, translate: `-50% ${Math.sin(s * 7) * 10}px`, fontFamily: SANS, fontWeight: 900, fontSize: 110, color: P.ink, opacity: snap(s, 40.9)}}>↑</div>
          <Kinetic s={s} y={900} lines={[{at: 41.75, text: 'before the next one', size: 66}, {at: 42.6, text: 'closes the tab.', size: 66, mark: P.yellow}]} out={99} />
          <div style={{position: 'absolute', left: 540, top: 1180, translate: '-50% -50%', fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: '0.3em', color: P.ink, opacity: snap(s, 43.6)}}>THE BUYERS MIND</div>
        </>
      )}

      {/* tiny brand mark during the body */}
      {closed && s < 40.4 && <div style={{position: 'absolute', left: 540, top: 1215, translate: '-50% -50%', fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: '0.3em', color: P.ink, opacity: 0.45}}>THE BUYERS MIND</div>}
    </div>
  );
};

const CUES: {t: number; src: string; vol?: number}[] = [
  {t: 2.35, src: 'sfx-soft/thud.wav', vol: 0.6},
  {t: 4.15, src: 'sfx-soft/whoosh.wav', vol: 0.3},
  ...EP.thoughts.map((t) => ({t: t.at - 0.05, src: 'sfx-soft/pop.wav', vol: 0.35})),
  {t: 9.5, src: 'sfx-soft/tick.wav', vol: 0.4},
  {t: 11.0, src: 'sfx-soft/tick.wav', vol: 0.4},
  {t: 16.0, src: 'sfx-soft/whoosh.wav', vol: 0.35},
  {t: 16.3, src: 'sfx-soft/thud.wav', vol: 0.7},
  {t: 18.7, src: 'sfx-soft/pop.wav', vol: 0.35},
  {t: 24.1, src: 'sfx-soft/pop.wav', vol: 0.35},
  {t: 26.4, src: 'sfx-soft/thud.wav', vol: 0.35},
  {t: 34.7, src: 'sfx-soft/thud.wav', vol: 0.55},
  {t: 37.45, src: 'sfx-soft/thud.wav', vol: 0.55},
  {t: 40.5, src: 'sfx-soft/chime.wav', vol: 0.3},
];

export const MindTenSeconds: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => {
  const s = useSec();
  const {width, height} = useVideoConfig();
  // Stage is a 1080x1920 TikTok canvas; content lives in the safe band (y 270..1250).
  // Wide: show the band centred in 1920x1080.
  const stage = wide ? {left: (width - 1080) / 2, top: -220} : {left: 0, top: 0};
  const endFade = interpolate(s, [EP.end - 0.6, EP.end], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: P.paper}}>
      <Audio src={staticFile(`vo${EP.vo}/voiceover.wav`)} />
      {music === 'loud' && <Audio src={staticFile(`music/song-bed-${EP.vo}-loud.wav`)} volume={0.5} />}
      {CUES.map((c, i) => (
        <Sequence key={i} from={fr(c.t)} layout="none">
          <Audio src={staticFile(c.src)} volume={c.vol ?? 1} />
        </Sequence>
      ))}
      {/* paper grain */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.55), rgba(0,0,0,0) 60%), radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(80,60,30,0.16))`}} />
      <AbsoluteFill style={{opacity: endFade}}>
        <div style={{position: 'absolute', width: 1080, height: 1920, ...stage}}>
          <World s={s} />
        </div>
      </AbsoluteFill>
      {wide && height < 1200 && null}
    </AbsoluteFill>
  );
};
