import React from 'react';

import {fr} from './LineKit';
import {P} from './MindReel';
import {Cue, ProductReel, SANS, SFXP, gone, lin, shakeAt, snap} from './ProductKit';
import SEG from './vo26-segs.json';

// "Group Chat" — two friends decide not to buy your product, as a text-message story read in two voices.
// Script: public/vo26 (Jess = Ashley, Mia = Whitney, narrator = Grayson). ~22 s. Repeatable: swap the chat.
const END = SEG._end;
export const GROUP_CHAT_FRAMES = fr(END);

const DARK = '#0B0B0F';
const ME = '#2B59FF';
const THEM = '#26262D';

type Msg = {k: keyof typeof SEG; me: boolean; text: string; card?: boolean};
const MSGS: Msg[] = [
  {k: 'J1', me: true, text: 'ok should i buy this', card: true},
  {k: 'M1', me: false, text: 'who even sells that'},
  {k: 'J2', me: true, text: 'idk some small brand'},
  {k: 'M2', me: false, text: 'reviews?'},
  {k: 'J3', me: true, text: 'none'},
  {k: 'M3', me: false, text: 'then no'},
  {k: 'J4', me: true, text: 'ya ur right'},
];
const tOf = (m: Msg) => (SEG[m.k] as {t: number}).t;
const H = (m: Msg) => (m.card ? 430 : 128);
const GAP = 22;
const N = {talk: SEG.N1.t, notTo: 13.32, kit: 14.6, hear: 16.9, link: 19.08};
const NOTIF = 10.35;

const Typing: React.FC<{s: number; me: boolean}> = ({s, me}) => (
  <div style={{display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start'}}>
    <div style={{background: me ? ME : THEM, borderRadius: 40, padding: '26px 30px', display: 'flex', gap: 12}}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: '#FFFFFF', opacity: 0.35 + 0.65 * Math.max(0, Math.sin(s * 9 - i * 0.9))}} />
      ))}
    </div>
  </div>
);

const Bubble: React.FC<{s: number; m: Msg}> = ({s, m}) => {
  const at = tOf(m);
  const p = snap(s, at - 0.05, 13);
  const said = s > at;
  return (
    <div style={{display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start', height: H(m), alignItems: 'flex-start'}}>
      <div style={{scale: `${0.6 + 0.4 * p}`, opacity: Math.min(1, p * 2), transformOrigin: m.me ? '100% 100%' : '0 100%', maxWidth: 760}}>
        {m.card && (
          <div style={{width: 660, background: '#16161C', borderRadius: '36px 36px 0 0', overflow: 'hidden', border: `3px solid ${ME}`, borderBottom: 'none'}}>
            <div style={{height: 210, background: '#EDE8DC', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 120, height: 120, borderRadius: 18, background: P.yellow, border: `6px solid ${P.ink}`, boxShadow: `8px 8px 0 ${P.ink}`, rotate: '-6deg'}} />
            </div>
            <div style={{padding: '16px 24px', fontFamily: SANS}}>
              <div style={{fontWeight: 800, fontSize: 30, color: '#FFFFFF'}}>YOUR PRODUCT · $49</div>
              <div style={{fontWeight: 600, fontSize: 22, color: '#8C8C96', marginTop: 4}}>yourstore.com</div>
            </div>
          </div>
        )}
        <div style={{background: m.me ? ME : THEM, color: '#FFFFFF', borderRadius: m.card ? '0 0 36px 36px' : 40, padding: '22px 34px', fontFamily: SANS, fontWeight: 600, fontSize: 54, lineHeight: 1.15, width: m.card ? 660 : undefined, boxSizing: 'border-box', boxShadow: said ? 'none' : undefined}}>
          {m.text}
        </div>
      </div>
    </div>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  // visible list: messages whose time has come (plus a typing bubble 0.55 s before the next)
  const shown = MSGS.filter((m) => s >= tOf(m) - 0.05);
  const next = MSGS.find((m) => s < tOf(m) - 0.05 && s > tOf(m) - 0.6);
  const listH = shown.reduce((a, m) => a + H(m) + GAP, 0) + (next ? 112 + GAP : 0);
  // scroll so the newest item sits near y 1180
  const targetTop = Math.min(380, 1190 - listH);
  // smooth the scroll a little
  const prevShown = MSGS.filter((m) => s - 0.25 >= tOf(m) - 0.05);
  const prevNext = MSGS.find((m) => s - 0.25 < tOf(m) - 0.05 && s - 0.25 > tOf(m) - 0.6);
  const prevH = prevShown.reduce((a, m) => a + H(m) + GAP, 0) + (prevNext ? 112 + GAP : 0);
  const prevTop = Math.min(380, 1190 - prevH);
  const top = prevTop + (targetTop - prevTop) * 0.85;

  const dim = lin(s, NOTIF, NOTIF + 0.6);
  const shake = shakeAt(s, [SEG.M3.t, N.kit], 12);
  const notifP = snap(s, NOTIF, 13);
  return (
    <div style={{position: 'absolute', inset: 0, background: DARK, translate: `${shake}px 0`}}>
      {/* chat */}
      <div style={{position: 'absolute', inset: 0, filter: dim > 0 ? `blur(${dim * 10}px)` : undefined, opacity: 1 - dim * 0.65, scale: `${1 - dim * 0.06}`}}>
        <div style={{position: 'absolute', left: 50, right: 50, top}}>
          {shown.map((m) => (
            <div key={m.k} style={{marginBottom: GAP}}>
              <Bubble s={s} m={m} />
            </div>
          ))}
          {next && <Typing s={s} me={next.me} />}
        </div>
        {/* header */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 270, background: 'linear-gradient(#0B0B0F 75%, rgba(11,11,15,0))'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
          <div style={{display: 'flex'}}>
            {['J', 'M'].map((l, i) => (
              <div key={l} style={{width: 62, height: 62, borderRadius: 31, background: i ? '#7A5CFF' : '#FF7A45', border: `4px solid ${DARK}`, marginLeft: i ? -16 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 28, color: '#fff'}}>{l}</div>
            ))}
          </div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, color: '#C9C9D1'}}>Jess &amp; Mia</div>
        </div>
      </div>

      {/* hook */}
      {s < 4.0 && (
        <div style={{position: 'absolute', left: 540, top: 330, translate: '-50% -50%', scale: `${snap(s, 0, 10)}`, opacity: gone(s, 3.7), rotate: '-3deg', background: P.yellow, border: `6px solid ${P.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 #000`, padding: '14px 28px', fontFamily: SANS, fontWeight: 900, fontSize: 48, lineHeight: 1.05, color: P.ink, textAlign: 'center', whiteSpace: 'nowrap'}}>
          THEY&apos;RE TALKING ABOUT
          <br />
          YOUR PRODUCT
        </div>
      )}

      {/* seller notification */}
      {s > NOTIF && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 300 + (1 - notifP) * -260, opacity: Math.min(1, notifP * 2) * gone(s, N.kit - 0.2), background: '#F4F4F6', borderRadius: 34, padding: '26px 30px', display: 'flex', gap: 22, alignItems: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
          <div style={{width: 76, height: 76, borderRadius: 20, background: P.yellow, border: `5px solid ${P.ink}`}} />
          <div style={{fontFamily: SANS}}>
            <div style={{fontWeight: 800, fontSize: 28, color: '#6B6B75'}}>YOURSTORE · now</div>
            <div style={{fontWeight: 800, fontSize: 40, color: P.ink}}>
              <span style={{color: P.red}}>0</span> new orders today
            </div>
          </div>
        </div>
      )}

      {/* narrator lines */}
      {s > N.talk - 0.1 && s < N.kit && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 620, textAlign: 'center', opacity: gone(s, N.kit - 0.2)}}>
          {[
            {at: N.talk, text: 'Your buyers are'},
            {at: 12.2, text: 'talking about you.'},
          ].map((l, i) => {
            const p = snap(s, l.at);
            return <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: 92, lineHeight: 1.04, letterSpacing: '-0.035em', color: '#FFFFFF', opacity: Math.min(1, p * 2), scale: `${0.7 + 0.3 * p}`, textTransform: 'uppercase'}}>{l.text}</div>;
          })}
          <div style={{marginTop: 36, display: 'inline-block', scale: `${snap(s, N.notTo, 9)}`, rotate: '-3deg', background: P.red, border: `6px solid #000`, borderRadius: 16, padding: '10px 30px', fontFamily: SANS, fontWeight: 900, fontSize: 84, color: '#FFFFFF'}}>JUST NOT TO YOU.</div>
        </div>
      )}

      {/* toolkit + CTA */}
      {s > N.kit && (
        <>
          <div style={{position: 'absolute', left: 540, top: 600, translate: '-50% -50%', scale: `${0.4 + 0.6 * snap(s, N.kit, 10)}`, rotate: `${-4 + (1 - snap(s, N.kit, 10)) * 18}deg`}}>
            <div style={{width: 760, background: ME, border: `8px solid #000`, borderRadius: 34, boxShadow: `20px 20px 0 #000`, padding: '40px 44px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 28, letterSpacing: '0.2em', color: '#fff', opacity: 0.8}}>THE TOOLKIT</div>
              <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 900, fontSize: 84, lineHeight: 0.96, letterSpacing: '-0.03em', color: '#fff'}}>INSIDE THE BUYERS MIND</div>
              <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: '#fff', opacity: snap(s, N.hear)}}>Hear what they say when you&apos;re not in the room.</div>
            </div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1050, translate: '-50% -50%', scale: `${snap(s, N.link, 9) * (1 + Math.sin(s * 6) * 0.02)}`, rotate: '3deg'}}>
            <div style={{background: P.red, border: `8px solid #000`, borderRadius: 26, boxShadow: `14px 14px 0 #000`, padding: '18px 44px', fontFamily: SANS, fontWeight: 900, fontSize: 112, lineHeight: 1, letterSpacing: '-0.04em', color: '#fff', whiteSpace: 'nowrap'}}>LINK IN BIO ↑</div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1215, translate: '-50% -50%', fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: '0.3em', color: '#C9C9D1', opacity: snap(s, 20.0)}}>THE BUYERS MIND</div>
        </>
      )}
    </div>
  );
};

const CUES: Cue[] = [
  ...MSGS.map((m) => ({t: tOf(m) - 0.05, src: SFXP('pop'), vol: m.me ? 0.35 : 0.28})),
  {t: SEG.M3.t, src: SFXP('thud'), vol: 0.45},
  {t: NOTIF, src: SFXP('chime'), vol: 0.35},
  {t: N.notTo, src: SFXP('thud'), vol: 0.5},
  {t: N.kit, src: SFXP('thud'), vol: 0.6},
  {t: N.link, src: SFXP('chime'), vol: 0.3},
];

export const GroupChat: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <ProductReel World={World} vo={26} end={END} cues={CUES} bg={DARK} music={music} wide={wide} />
);

