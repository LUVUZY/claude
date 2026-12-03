import React from 'react';

import {fr} from './LineKit';
import {P} from './MindReel';
import {Cue, Key, MONO, ProductReel, SANS, SERIF, SFXP, camAt, lin, shakeAt, snap} from './ProductKit';
import SEG from './vo27-segs.json';

// "Case File" — true-crime parody: who killed the sale? An evidence board with polaroid suspects, red string and a
// flashlight; narrated by Inworld "Victor". Script: public/vo27. ~41 s. Repeatable as a numbered series (#001, #002, ...).
// Fact: Baymard Institute's checkout research — unexpected extra costs (shipping, taxes, fees) are the #1 reason shoppers
// abandon checkout; being forced to create an account is another of the top reasons.
const END = SEG._end;
export const CASE_FILE_FRAMES = fr(END);

const CORK = '#5B3F29';
const PAPER = '#F3EEE2';
const W = {
  file: 0.2, killed: 2.55, time: 4.95, witness: 6.87,
  s1: 8.0, ship: 9.84, last: 11.35, baymard: 14.0, top1: 16.8,
  s2: 19.0, forced: 20.83, pass: 22.05, walk: 24.27,
  s3: 26.25, zero: 27.78,
  real: 28.75, nobody: 30.08,
  kit: 32.0, find: 34.13, link: 37.47,
};

const KEYS: Key[] = [
  {t: 0, x: 540, y: 770, z: 1.0},
  {t: 8.3, x: 1520, y: 800, z: 1.0, glide: 0.7}, // suspect 1
  {t: 19.3, x: 1520, y: 1960, z: 1.0, glide: 0.7}, // suspect 2
  {t: 26.5, x: 560, y: 1960, z: 1.0, glide: 0.7}, // suspect 3
  {t: 29.1, x: 1040, y: 1380, z: 0.44, glide: 0.8}, // the whole board
  {t: 30.2, x: 1040, y: 1380, z: 1.0, glide: 0.5}, // the real killer
];

const Typed: React.FC<{s: number; at: number; text: string; cps?: number; size?: number; color?: string; style?: React.CSSProperties}> = ({s, at, text, cps = 26, size = 40, color = PAPER, style}) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((s - at) * cps)));
  if (s < at) return null;
  return <div style={{fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: 'pre', letterSpacing: '0.02em', ...style}}>{text.slice(0, n)}<span style={{opacity: n < text.length || Math.floor(s * 2) % 2 ? 1 : 0}}>▌</span></div>;
};

const Pin: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 16, background: 'radial-gradient(circle at 35% 35%, #FF7A70, #C8221A 60%)', boxShadow: '3px 5px 6px rgba(0,0,0,0.5)'}} />
);

const Polaroid: React.FC<{s: number; at: number; x: number; y: number; w?: number; rot?: number; caption: string; children: React.ReactNode; dim?: boolean}> = ({s, at, x, y, w = 380, rot = -3, caption, children, dim}) => {
  const p = snap(s, at, 11);
  if (s < at) return null;
  const h = w * 1.16;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, background: PAPER, padding: 18, boxSizing: 'border-box', boxShadow: '10px 14px 22px rgba(0,0,0,0.55)', rotate: `${rot + (1 - p) * 20}deg`, scale: `${0.4 + 0.6 * p}`, opacity: Math.min(1, p * 2) * (dim ? 0.45 : 1)}}>
      <div style={{width: '100%', height: w - 36, background: '#1C1C1F', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
      <div style={{marginTop: 10, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: w * 0.085, color: P.ink}}>{caption}</div>
      <Pin x={w / 2} y={6} />
    </div>
  );
};

const Note: React.FC<{s: number; at: number; x: number; y: number; w?: number; rot?: number; children: React.ReactNode; bg?: string}> = ({s, at, x, y, w = 560, rot = 2, children, bg = '#FFE45C'}) => {
  const p = snap(s, at, 12);
  if (s < at) return null;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, background: bg, padding: '28px 30px 26px', boxSizing: 'border-box', boxShadow: '8px 12px 18px rgba(0,0,0,0.5)', rotate: `${rot + (1 - p) * -14}deg`, scale: `${0.5 + 0.5 * p}`, opacity: Math.min(1, p * 2)}}>
      {children}
      <Pin x={w / 2} y={4} />
    </div>
  );
};

const Stamp: React.FC<{s: number; at: number; x: number; y: number; text: string; size?: number; rot?: number; color?: string}> = ({s, at, x, y, text, size = 64, rot = -8, color = '#E0261B'}) => {
  const p = snap(s, at, 9);
  if (s < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, translate: '-50% -50%', rotate: `${rot}deg`, scale: `${2.2 - 1.2 * p}`, opacity: Math.min(1, p * 2.5), border: `8px solid ${color}`, borderRadius: 14, padding: '8px 24px', fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: '0.06em', color, whiteSpace: 'nowrap', mixBlendMode: 'normal', background: 'rgba(255,255,255,0.0)'}}>{text}</div>
  );
};

// red string from a to b, drawn on at `at`
const Str: React.FC<{s: number; at: number; a: [number, number]; b: [number, number]}> = ({s, at, a, b}) => {
  const k = lin(s, at, at + 0.6);
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2 + 60;
  return <path d={`M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`} fill="none" stroke="#D8241A" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />;
};

const CartChalk: React.FC<{s: number; at: number}> = ({s, at}) => {
  const k = lin(s, at, at + 1.4);
  return (
    <svg width={520} height={420} viewBox="0 0 520 420" style={{position: 'absolute', left: 540 - 260, top: 660, overflow: 'visible'}}>
      <g fill="none" stroke="#F4F1EA" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" pathLength={1} style={{filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.35))'}}>
        <path d="M20 40 H110 L170 280 H440 L490 100 H130" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        <circle cx={210} cy={350} r={36} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        <circle cx={410} cy={350} r={36} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      </g>
    </svg>
  );
};

const Board: React.FC<{s: number}> = ({s}) => {
  const dimSuspects = s > W.real + 0.3;
  return (
    <>
      {/* cork texture */}
      <svg width={5600} height={6400} style={{position: 'absolute', left: -1700, top: -1800}}>
        <filter id="cork"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0.55 0" /></filter>
        <rect width="100%" height="100%" fill={CORK} />
        <rect width="100%" height="100%" filter="url(#cork)" />
      </svg>

      {/* scene 1: the victim */}
      <div style={{position: 'absolute', left: 540, top: 330, translate: '-50% 0', background: '#C9A86A', padding: '10px 30px', boxShadow: '6px 8px 14px rgba(0,0,0,0.5)', rotate: '-2deg', scale: `${snap(s, W.file, 10)}`}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 52, color: P.ink, letterSpacing: '0.08em'}}>CASE FILE #001</div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 480, translate: '-50% 0', textAlign: 'center'}}>
        <Typed s={s} at={W.killed} text={'A SALE WAS KILLED\nAT CHECKOUT.'} size={50} />
      </div>
      <CartChalk s={s} at={W.killed + 0.4} />
      <Note s={s} at={W.time} x={850} y={1080} w={300} rot={6} bg={PAPER}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: P.ink, textAlign: 'center'}}>9:41 PM</div>
      </Note>
      <Stamp s={s} at={W.witness} x={330} y={1130} text="NO WITNESSES" size={44} rot={-10} />

      {/* strings */}
      <svg width={2400} height={2800} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: dimSuspects ? 0.5 : 1}}>
        <Str s={s} at={W.s1 + 0.3} a={[600, 760]} b={[1320, 420]} />
        <Str s={s} at={W.s2 + 0.3} a={[600, 760]} b={[1320, 1590]} />
        <Str s={s} at={W.s3 + 0.3} a={[520, 900]} b={[560, 1600]} />
      </svg>

      {/* suspect 1: shipping cost */}
      <Polaroid s={s} at={W.s1} x={1320} y={640} rot={-4} caption="#1 THE SHIPPING COST" dim={dimSuspects}>
        <div style={{width: 150, height: 130, background: '#B98A55', border: '6px solid #111', position: 'relative'}}>
          <div style={{position: 'absolute', left: -10, right: -10, top: 40, height: 10, background: '#8E6537'}} />
        </div>
        <div style={{position: 'absolute', right: 26, top: 40, background: P.red, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 30, padding: '6px 12px', rotate: '8deg', opacity: snap(s, W.ship)}}>+$12.99</div>
      </Polaroid>
      <Note s={s} at={W.last} x={1760} y={430} w={400} rot={3} bg={PAPER}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, lineHeight: 1.5, color: P.ink}}>
          <div>SUBTOTAL&nbsp;&nbsp;$49.00</div>
          <div style={{opacity: lin(s, W.last + 0.5, W.last + 0.8)}}>SHIPPING&nbsp;&nbsp;+12.99</div>
          <div style={{borderTop: '3px dashed #111', marginTop: 6, paddingTop: 6, color: s > W.last + 1.2 ? P.red : P.ink, opacity: lin(s, W.last + 1.0, W.last + 1.3)}}>TOTAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$61.99</div>
        </div>
      </Note>
      <Note s={s} at={W.baymard} x={1540} y={960} w={640} rot={-2}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: '0.1em', color: '#5A4A00'}}>EVIDENCE · BAYMARD INSTITUTE</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 900, fontSize: 44, lineHeight: 1.05, color: P.ink}}>
          Surprise extra costs = <span style={{background: s > W.top1 ? P.red : 'transparent', color: s > W.top1 ? '#fff' : P.ink, padding: '0 10px'}}>#1 reason</span> people abandon checkout
        </div>
      </Note>

      {/* suspect 2: the forced account */}
      <Polaroid s={s} at={W.s2} x={1320} y={1810} rot={3} caption="#2 THE FORCED ACCOUNT" dim={dimSuspects}>
        <svg width={170} height={190} viewBox="0 0 170 190">
          <path d="M45 85 V60 a40 40 0 0 1 80 0 V85" fill="none" stroke="#EDEDED" strokeWidth={14} />
          <rect x={22} y={85} width={126} height={95} rx={14} fill="#EDEDED" />
          <circle cx={85} cy={128} r={12} fill="#1C1C1F" />
        </svg>
      </Polaroid>
      <Note s={s} at={W.pass} x={1770} y={1560} w={420} rot={-3} bg={PAPER}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: P.ink}}>Create a password to continue</div>
        <div style={{marginTop: 14, height: 56, border: '4px solid #111', borderRadius: 10, display: 'flex', alignItems: 'center', paddingLeft: 16, fontFamily: MONO, fontSize: 32, color: '#777'}}>{'•'.repeat(Math.max(0, Math.min(10, Math.floor((s - W.pass - 0.3) * 8))))}</div>
      </Note>
      <Stamp s={s} at={W.walk} x={1560} y={2150} text="TOP REASON THEY WALK" size={42} rot={-6} />

      {/* suspect 3: zero reviews */}
      <Polaroid s={s} at={W.s3} x={560} y={1830} rot={-2} w={420} caption="#3 ZERO REVIEWS" dim={dimSuspects}>
        <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 900, color: '#EDEDED'}}>
          <div style={{fontSize: 56, letterSpacing: 4}}>☆☆☆☆☆</div>
          <div style={{fontSize: 64, color: s > W.zero ? P.red : '#EDEDED'}}>(0)</div>
        </div>
      </Polaroid>

      {/* the real killer */}
      <Polaroid s={s} at={W.real + 0.9} x={1040} y={1330} w={460} rot={2} caption="??? THE BUYER">
        <svg width={220} height={240} viewBox="0 0 220 240">
          <circle cx={110} cy={70} r={46} fill="#3A3A40" />
          <path d="M30 240 Q30 130 110 130 Q190 130 190 240 Z" fill="#3A3A40" />
          <text x={110} y={92} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={70} fill="#EDEDED">?</text>
        </svg>
      </Polaroid>
      <Stamp s={s} at={W.nobody} x={1040} y={1640} text="NOBODY ASKED" size={64} rot={-7} />
    </>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  const c = camAt(KEYS, s);
  const shake = shakeAt(s, [W.witness, W.walk, W.nobody, W.kit, W.link], 14);
  const blur = Math.min(7, c.v / 1000);
  const sway = Math.sin(s * 0.9) * 40;
  const finale = s > W.kit;
  const kp = snap(s, W.kit, 11);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#120C08', translate: `${shake}px ${shake * 0.4}px`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 2400, height: 2800, transformOrigin: '0 0', transform: `translate(${540 - c.x * c.z}px, ${760 - c.y * c.z}px) scale(${c.z})`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
        <Board s={s} />
      </div>
      {/* flashlight */}
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${540 + sway}px 760px, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 430px, rgba(0,0,0,0.62) 720px, rgba(0,0,0,0.88) 1100px)`, opacity: finale ? 1 : 1}} />

      {/* finale: the dossier */}
      {finale && (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', opacity: kp}} />
          <div style={{position: 'absolute', left: 540, top: 640, translate: '-50% -50%', scale: `${0.5 + 0.5 * kp}`, rotate: `${-3 + (1 - kp) * 16}deg`, opacity: Math.min(1, kp * 2)}}>
            <div style={{position: 'relative', width: 820, height: 600}}>
              <div style={{position: 'absolute', left: 40, top: 0, width: 300, height: 80, background: P.yellow, borderRadius: '16px 16px 0 0', fontFamily: MONO, fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', color: P.ink}}>TOOLKIT</div>
              <div style={{position: 'absolute', left: 0, top: 70, width: 820, height: 530, background: '#D9B97A', borderRadius: 12, boxShadow: '16px 20px 30px rgba(0,0,0,0.6)', padding: '46px 50px', boxSizing: 'border-box'}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: '0.12em', color: '#4A3A1A'}}>THE BUYERS MIND · FILE</div>
                <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 900, fontSize: 104, lineHeight: 0.94, letterSpacing: '-0.035em', color: P.ink}}>FIX YOUR<br />PRODUCT</div>
                <div style={{marginTop: 26}}>
                  <Typed s={s} at={W.find} text={'Find the killer\nbefore it strikes again.'} size={38} color={P.ink} cps={30} />
                </div>
              </div>
            </div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1100, translate: '-50% -50%', rotate: '-6deg', scale: `${2.2 - 1.2 * snap(s, W.link, 9)}`, opacity: Math.min(1, snap(s, W.link, 9) * 2.5), border: '10px solid #E0261B', borderRadius: 16, padding: '10px 34px', background: 'rgba(18,12,8,0.6)', fontFamily: SANS, fontWeight: 900, fontSize: 104, color: '#FF3B2F', letterSpacing: '0.02em', whiteSpace: 'nowrap'}}>LINK IN BIO</div>
          <div style={{position: 'absolute', left: 540, top: 1225, translate: '-50% -50%', fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: '0.2em', color: '#C9B48A', opacity: snap(s, 39.0)}}>NEXT: CASE FILE #002</div>
        </>
      )}
    </div>
  );
};

const CUES: Cue[] = [
  {t: W.file, src: SFXP('thud'), vol: 0.5},
  {t: W.killed, src: SFXP('tick'), vol: 0.3},
  {t: W.witness, src: SFXP('thud'), vol: 0.55},
  {t: 7.65, src: SFXP('whoosh'), vol: 0.35},
  {t: W.s1, src: SFXP('pop'), vol: 0.35},
  {t: W.last + 1.2, src: SFXP('tick'), vol: 0.4},
  {t: W.baymard, src: SFXP('pop'), vol: 0.3},
  {t: 18.65, src: SFXP('whoosh'), vol: 0.35},
  {t: W.s2, src: SFXP('pop'), vol: 0.35},
  {t: W.walk, src: SFXP('thud'), vol: 0.5},
  {t: 25.85, src: SFXP('whoosh'), vol: 0.35},
  {t: W.s3, src: SFXP('pop'), vol: 0.35},
  {t: 28.4, src: SFXP('riser'), vol: 0.3},
  {t: W.nobody, src: SFXP('thud'), vol: 0.65},
  {t: W.kit, src: SFXP('thud'), vol: 0.55},
  {t: W.link, src: SFXP('thud'), vol: 0.6},
];

export const CaseFile: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <ProductReel World={World} vo={27} end={END} cues={CUES} bg="#120C08" music={music} wide={wide} musicVol={0.42} />
);

