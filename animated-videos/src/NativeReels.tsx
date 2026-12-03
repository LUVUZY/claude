import React from 'react';
import {fr} from './LineKit';
import {P} from './MindReel';
import {Cue, ProductReel, SANS, SFXP, gone, lin, shakeAt, snap} from './ProductKit';
import S28 from './vo28-segs.json';
import S29 from './vo29-segs.json';
import S30 from './vo30-segs.json';

// "Native UI" product reels (round 2, Dec 2026). Group Chat won round 1, so these keep what made it work: an interface
// everyone uses daily, real-sounding people, several voices, ~20 s. All UIs are generic (no real app branding).
//  - SearchHistory (vo28): the buyer searches "is yourstore legit / reviews / scam / cheaper version" → buys elsewhere.
//  - CommentSection (vo29): four commenters roast your product under your post.
//  - TypedDeleted (vo30): the buyer starts a DM three times, deletes it, says "never mind".
// Shared Outro: narrator lines in giant type → toolkit slab → LINK IN BIO.

type Line = {at: number; text: string; mark?: string; color?: string};
const Outro: React.FC<{s: number; from: number; lines: Line[]; kitAt: number; kit: 'fix' | 'mind'; tag?: string; tagAt?: number; linkAt: number; dark?: boolean}> = ({s, from, lines, kitAt, kit, tag, tagAt = 999, linkAt, dark}) => {
  if (s < from) return null;
  const ink = dark ? '#FFFFFF' : P.ink;
  const kp = snap(s, kitAt, 10);
  const bg = kit === 'fix' ? P.yellow : P.blue;
  const fg = kit === 'fix' ? P.ink : '#FFFFFF';
  return (
    <>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: -500, right: -500, background: dark ? 'rgba(8,8,10,0.86)' : 'rgba(242,238,228,0.92)', opacity: lin(s, from, from + 0.35)}} />
      {s < kitAt && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 520, textAlign: 'center', opacity: gone(s, kitAt - 0.15)}}>
          {lines.map((l, i) => {
            const p = snap(s, l.at);
            return (
              <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: 76, lineHeight: 1.08, letterSpacing: '-0.035em', color: l.color ?? ink, opacity: Math.min(1, p * 2), scale: `${0.7 + 0.3 * p}`, textTransform: 'uppercase', marginTop: l.mark ? 18 : 0}}>
                <span style={{background: l.mark, padding: l.mark ? '2px 20px' : 0, borderRadius: 14, border: l.mark ? `6px solid ${P.ink}` : undefined, color: l.mark ? (l.mark === P.yellow ? P.ink : '#fff') : undefined}}>{l.text}</span>
              </div>
            );
          })}
        </div>
      )}
      {s >= kitAt && (
        <>
          <div style={{position: 'absolute', left: 540, top: 600, translate: '-50% -50%', scale: `${0.4 + 0.6 * kp}`, rotate: `${-4 + (1 - kp) * 18}deg`}}>
            <div style={{width: 760, background: bg, border: `8px solid ${P.ink}`, borderRadius: 34, boxShadow: `20px 20px 0 ${dark ? '#000' : P.ink}`, padding: '40px 44px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 28, letterSpacing: '0.2em', color: fg, opacity: 0.8}}>THE TOOLKIT</div>
              <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 900, fontSize: 84, lineHeight: 0.96, letterSpacing: '-0.03em', color: fg}}>{kit === 'fix' ? 'FIX YOUR PRODUCT' : 'INSIDE THE BUYERS MIND'}</div>
              {tag && <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: fg, opacity: snap(s, tagAt)}}>{tag}</div>}
            </div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1050, translate: '-50% -50%', scale: `${snap(s, linkAt, 9) * (1 + Math.sin(s * 6) * 0.02)}`, rotate: '3deg'}}>
            <div style={{background: P.red, border: `8px solid ${P.ink}`, borderRadius: 26, boxShadow: `14px 14px 0 ${dark ? '#000' : P.ink}`, padding: '18px 44px', fontFamily: SANS, fontWeight: 900, fontSize: 112, lineHeight: 1, letterSpacing: '-0.04em', color: '#fff', whiteSpace: 'nowrap'}}>LINK IN BIO ↑</div>
          </div>
          <div style={{position: 'absolute', left: 540, top: 1215, translate: '-50% -50%', fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: '0.3em', color: dark ? '#C9C9D1' : P.ink, opacity: snap(s, linkAt + 0.8)}}>THE BUYERS MIND</div>
        </>
      )}
    </>
  );
};

const HookSticker: React.FC<{s: number; text: string; until: number; y?: number; dark?: boolean}> = ({s, text, until, y = 345, dark}) =>
  s < until + 0.3 ? (
    <div style={{position: 'absolute', left: 540, top: y, translate: '-50% -50%', scale: `${snap(s, 0, 10)}`, opacity: gone(s, until), rotate: '-3deg', background: P.yellow, border: `6px solid ${P.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 ${dark ? '#000' : P.ink}`, padding: '14px 28px', fontFamily: SANS, fontWeight: 900, fontSize: 46, lineHeight: 1.05, color: P.ink, textAlign: 'center', whiteSpace: 'pre', zIndex: 5}}>
      {text}
    </div>
  ) : null;

const typed = (s: number, at: number, d: number, text: string, delAt = 999, delD = 0.45) => {
  const n = Math.round(Math.max(0, Math.min(1, (s - at) / d)) * text.length);
  const del = Math.max(0, Math.min(1, (s - delAt) / delD));
  return text.slice(0, Math.round(n * (1 - del)));
};

// ============ 1. SEARCH HISTORY ============
const Q = [
  {k: 'S1', q: 'is yourstore legit'},
  {k: 'S2', q: 'yourstore reviews'},
  {k: 'S3', q: 'yourstore scam'},
  {k: 'S4', q: 'cheaper version of this'},
] as const;
const segT = (seg: Record<string, unknown>, k: string) => (seg[k] as {t: number; d: number});

const Result: React.FC<{s: number; at: number; title: string; sub: string; hot?: boolean; children?: React.ReactNode}> = ({s, at, title, sub, hot, children}) => {
  const p = snap(s, at, 14);
  return (
    <div style={{opacity: Math.min(1, p * 2), translate: `0 ${(1 - p) * 30}px`, background: '#FFFFFF', border: `4px solid ${hot ? P.red : '#E3E0D8'}`, borderRadius: 26, padding: '22px 28px', marginBottom: 20, display: 'flex', gap: 22, alignItems: 'center', boxShadow: hot ? `10px 10px 0 ${P.ink}` : 'none'}}>
      {children}
      <div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: '#1A3ED6', lineHeight: 1.15}}>{title}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: '#6B6B6B', marginTop: 6}}>{sub}</div>
      </div>
    </div>
  );
};

const SearchWorld: React.FC<{s: number}> = ({s}) => {
  const seg = S28 as unknown as Record<string, {t: number; d: number}>;
  const cur = [...Q].reverse().find((q) => s >= seg[q.k].t - 0.15) ?? Q[0];
  const qi = Q.indexOf(cur);
  const qs = seg[cur.k];
  const next = Q[qi + 1];
  const delAt = next ? seg[next.k].t - 0.55 : 999;
  const text = typed(s, qs.t - 0.1, qs.d * 0.85, cur.q, delAt, 0.35);
  const resAt = qs.t + qs.d + 0.05;
  const showRes = s > resAt && s < delAt + 0.1;
  const tapAt = seg.S5.t + 0.9;
  const shake = shakeAt(s, [seg.S3.t + seg.S3.d, tapAt + 0.4], 12);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#F7F6F2', translate: `${shake}px 0`}}>
      <HookSticker s={s} text={"YOUR CUSTOMER'S\nSEARCH HISTORY"} until={2.6} y={345} />
      {/* search bar */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 420, height: 112, borderRadius: 56, background: '#FFFFFF', border: `5px solid ${P.ink}`, boxShadow: `10px 10px 0 ${P.ink}`, display: 'flex', alignItems: 'center', paddingLeft: 36, gap: 22}}>
        <svg width={44} height={44} viewBox="0 0 44 44"><circle cx={18} cy={18} r={13} fill="none" stroke={P.ink} strokeWidth={5} /><path d="M28 28 L40 40" stroke={P.ink} strokeWidth={6} strokeLinecap="round" /></svg>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, color: P.ink, whiteSpace: 'nowrap'}}>
          {text}
          <span style={{opacity: Math.floor(s * 2.5) % 2 ? 1 : 0, color: P.blue}}>|</span>
        </div>
      </div>
      {/* results */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 580}}>
        {showRes && qi === 0 && (
          <>
            <Result s={s} at={resAt} title="Is yourstore legit?" sub="Forum · 0 answers" />
            <Result s={s} at={resAt + 0.12} title="Anyone ordered from yourstore?" sub="Forum · 1 reply: “never heard of it”" />
          </>
        )}
        {showRes && qi === 1 && (
          <div style={{opacity: snap(s, resAt), textAlign: 'center', paddingTop: 50}}>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 90, color: '#C8C4BA', letterSpacing: 8}}>☆☆☆☆☆</div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 56, color: P.ink, marginTop: 10}}>No reviews found</div>
          </div>
        )}
        {showRes && qi === 2 && (
          <>
            <Result s={s} at={resAt} title="Is yourstore a scam?" sub="Thread · 3 replies" hot />
            <Result s={s} at={resAt + 0.12} title="How to tell if an online store is real" sub="Guide · 8 signs" />
          </>
        )}
        {showRes && qi === 3 && (
          <>
            <Result s={s} at={resAt} title="ALTERNATIVE · $29" sub="★ 4.6 · 2,140 reviews" hot={s > seg.S5.t}>
              <div style={{width: 110, height: 110, borderRadius: 18, background: '#9AD7FF', border: `5px solid ${P.ink}`, flex: 'none'}} />
            </Result>
            <Result s={s} at={resAt + 0.15} title="YOUR PRODUCT · $49" sub="☆ no reviews">
              <div style={{width: 110, height: 110, borderRadius: 18, background: P.yellow, border: `5px solid ${P.ink}`, flex: 'none', opacity: 0.6}} />
            </Result>
          </>
        )}
      </div>
      {/* finger tap + added to cart (somewhere else) */}
      {s > seg.S5.t && s < seg.N1.t && (
        <>
          <div style={{position: 'absolute', left: 700 - lin(s, seg.S5.t, tapAt) * 120, top: 700 + (1 - lin(s, seg.S5.t, tapAt)) * 260, width: 80, height: 80, borderRadius: 40, background: 'rgba(18,18,18,0.25)', border: `5px solid ${P.ink}`, scale: `${s > tapAt && s < tapAt + 0.2 ? 0.8 : 1}`}} />
          <div style={{position: 'absolute', left: 540, top: 1110, translate: '-50% -50%', scale: `${snap(s, tapAt + 0.3, 10)}`, background: '#1E9E5A', color: '#fff', borderRadius: 40, padding: '20px 40px', fontFamily: SANS, fontWeight: 900, fontSize: 42, whiteSpace: 'nowrap', border: `5px solid ${P.ink}`}}>✓ Added to cart (not yours)</div>
        </>
      )}
      <Outro s={s} from={seg.N1.t - 0.05} kit="mind" kitAt={16.75} tag="See your product through their eyes." tagAt={18.85} linkAt={20.66}
        lines={[{at: 13.05, text: 'Before they buy,'}, {at: 13.9, text: 'they search you.'}, {at: 15.2, text: 'What they find', mark: P.red}, {at: 15.7, text: 'decides the sale.', mark: P.red}]} />
    </div>
  );
};
const SEARCH_CUES: Cue[] = [
  ...Q.map((q) => ({t: (S28 as unknown as Record<string, {t: number}>)[q.k].t - 0.1, src: SFXP('tick'), vol: 0.3})),
  {t: S28.S3.t + S28.S3.d, src: SFXP('thud'), vol: 0.45},
  {t: S28.S5.t + 1.2, src: SFXP('chime'), vol: 0.35},
  {t: S28.N1.t, src: SFXP('whoosh'), vol: 0.35},
  {t: 16.75, src: SFXP('thud'), vol: 0.6},
  {t: 20.66, src: SFXP('chime'), vol: 0.3},
];
export const SEARCH_FRAMES = fr(S28._end);
export const SearchHistory: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <ProductReel World={SearchWorld} vo={28} end={S28._end} cues={SEARCH_CUES} bg="#F7F6F2" music={music} wide={wide} />
);

// ============ 2. COMMENT SECTION ============
const COMMENTS = [
  {k: 'C1', user: 'kayla.m', text: 'how is this $49 😭', likes: 2140, col: '#FF7A45'},
  {k: 'C2', user: 'dre_22', text: 'who actually bought this?', likes: 860, col: '#7A5CFF'},
  {k: 'C3', user: 'jess', text: 'nobody, it has 0 reviews', likes: 1310, col: '#1E9E5A', reply: true},
  {k: 'C4', user: 'mike.t', text: 'the ad looked way better than this', likes: 3900, col: '#2B59FF'},
];
const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : `${Math.round(n)}`);

const CommentWorld: React.FC<{s: number}> = ({s}) => {
  const seg = S29 as unknown as Record<string, {t: number; d: number}>;
  const delAt = 12.85;
  const shake = shakeAt(s, [seg.C4.t], 10);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#0B0B0F', translate: `${shake}px 0`}}>
      {/* the post */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 270, height: 330, borderRadius: 30, background: '#EDE8DC', overflow: 'hidden', border: '4px solid #2A2A30'}}>
        <div style={{position: 'absolute', left: '50%', top: '50%', translate: '-50% -50%', width: 170, height: 170, borderRadius: 24, background: P.yellow, border: `8px solid ${P.ink}`, boxShadow: `10px 10px 0 ${P.ink}`, rotate: `${Math.sin(s * 1.5) * 6}deg`}} />
        <div style={{position: 'absolute', left: 24, bottom: 20, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: P.ink}}>yourstore · YOUR PRODUCT $49</div>
      </div>
      {/* sheet */}
      <div style={{position: 'absolute', left: 30, right: 30, top: 630, height: 640, borderRadius: '36px 36px 0 0', background: '#17171C', padding: '26px 34px', boxSizing: 'border-box'}}>
        <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: '#C9C9D1', marginBottom: 26}}>{COMMENTS.filter((c) => s >= seg[c.k].t - 0.1).length} comments</div>
        {COMMENTS.map((c) => {
          const at = seg[c.k].t - 0.1;
          if (s < at) return null;
          const p = snap(s, at, 13);
          const likes = c.likes * lin(s, at + 0.3, at + 2.4);
          const del = c.k === 'C1' || c.k === 'C4' ? lin(s, delAt + (c.k === 'C4' ? 0.15 : 0), delAt + 0.45 + (c.k === 'C4' ? 0.15 : 0)) : 0;
          return (
            <div key={c.k} style={{display: 'flex', gap: 20, marginLeft: c.reply ? 86 : 0, marginBottom: 26, opacity: Math.min(1, p * 2) * (1 - del), translate: `${(1 - p) * 40 - del * 600}px 0`, alignItems: 'flex-start'}}>
              <div style={{width: c.reply ? 56 : 68, height: c.reply ? 56 : 68, borderRadius: 40, background: c.col, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 30, color: '#fff'}}>{c.user[0].toUpperCase()}</div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, color: '#8C8C96'}}>{c.user}</div>
                <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 42, color: '#FFFFFF', lineHeight: 1.18, marginTop: 4}}>{c.text}</div>
              </div>
              <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, color: '#C9C9D1', width: 90}}>
                <div style={{fontSize: 40, color: '#FF4D6D'}}>♥</div>
                <div style={{fontSize: 24, fontVariantNumeric: 'tabular-nums'}}>{fmt(likes)}</div>
              </div>
            </div>
          );
        })}
      </div>
      <HookSticker s={s} text={'THE COMMENTS UNDER\nYOUR PRODUCT'} until={3.0} y={345} dark />
      <Outro s={s} from={10.1} dark kit="fix" kitAt={15.3} linkAt={17.12}
        lines={[{at: 10.18, text: 'Every comment'}, {at: 10.8, text: 'is a buyer telling you'}, {at: 11.6, text: "why they didn't buy.", mark: P.red}, {at: 13.9, text: 'Or learn from them.', mark: P.yellow}]} />
      {/* delete swipe hint during "you can delete them" */}
      {s > 12.75 && s < 13.95 && (
        <div style={{position: 'absolute', left: 540, top: 1080, translate: '-50% -50%', scale: `${snap(s, 12.8, 10)}`, background: '#2A2A30', color: '#FF4D6D', borderRadius: 30, padding: '16px 36px', fontFamily: SANS, fontWeight: 900, fontSize: 48, border: '4px solid #FF4D6D', whiteSpace: 'nowrap'}}>🗑 DELETE?</div>
      )}
    </div>
  );
};
const COMMENT_CUES: Cue[] = [
  ...COMMENTS.map((c) => ({t: (S29 as unknown as Record<string, {t: number}>)[c.k].t - 0.1, src: SFXP('pop'), vol: 0.32})),
  {t: S29.C4.t, src: SFXP('thud'), vol: 0.4},
  {t: 10.1, src: SFXP('whoosh'), vol: 0.35},
  {t: 12.85, src: SFXP('whoosh'), vol: 0.3},
  {t: 15.3, src: SFXP('thud'), vol: 0.6},
  {t: 17.12, src: SFXP('chime'), vol: 0.3},
];
export const COMMENT_FRAMES = fr(S29._end);
export const CommentSection: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <ProductReel World={CommentWorld} vo={29} end={S29._end} cues={COMMENT_CUES} bg="#0B0B0F" music={music} wide={wide} />
);

// ============ 3. TYPED & DELETED ============
const DRAFTS = [
  {k: 'D1', text: 'hi! does this come in'},
  {k: 'D2', text: 'is shipping free?'},
  {k: 'D3', text: 'how is this different from'},
] as const;

const DMWorld: React.FC<{s: number}> = ({s}) => {
  const seg = S30 as unknown as Record<string, {t: number; d: number}>;
  const cur = [...DRAFTS].reverse().find((d) => s >= seg[d.k].t - 0.2);
  const idx = cur ? DRAFTS.indexOf(cur) : -1;
  const ds = cur ? seg[cur.k] : {t: 0, d: 0};
  const delAt = cur ? ds.t + ds.d + 0.25 : 999;
  const text = cur ? typed(s, ds.t - 0.2, ds.d * 0.9, cur.text, delAt, 0.55) : '';
  const deleted = DRAFTS.filter((d) => s > seg[d.k].t + seg[d.k].d + 0.8).length;
  const closeAt = seg.D4.t + 0.35;
  const close = lin(s, closeAt, closeAt + 0.4);
  const shake = shakeAt(s, DRAFTS.map((d) => seg[d.k].t + seg[d.k].d + 0.8), 9);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#EEF0F5', translate: `${shake}px 0`}}>
      <div style={{position: 'absolute', inset: 0, translate: `0 ${close * 1400}px`, opacity: 1 - close}}>
        {/* header */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 275, height: 120, display: 'flex', alignItems: 'center', gap: 20, paddingLeft: 60, borderBottom: '3px solid #D6D9E2'}}>
          <div style={{width: 76, height: 76, borderRadius: 38, background: P.yellow, border: `5px solid ${P.ink}`}} />
          <div style={{fontFamily: SANS}}>
            <div style={{fontWeight: 900, fontSize: 36, color: P.ink}}>yourstore</div>
            <div style={{fontWeight: 600, fontSize: 24, color: '#1E9E5A'}}>● Active now</div>
          </div>
        </div>
        {/* shared product */}
        <div style={{position: 'absolute', right: 60, top: 430, width: 520, borderRadius: 30, background: '#fff', border: '4px solid #D6D9E2', overflow: 'hidden'}}>
          <div style={{height: 220, background: '#EDE8DC', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 120, height: 120, borderRadius: 18, background: P.yellow, border: `6px solid ${P.ink}`, boxShadow: `8px 8px 0 ${P.ink}`}} />
          </div>
          <div style={{padding: '14px 22px', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: P.ink}}>YOUR PRODUCT · $49</div>
        </div>
        <div style={{position: 'absolute', left: 60, top: 735, fontFamily: SANS, fontWeight: 600, fontSize: 28, color: '#8A8FA0'}}>No messages yet. Say hi!</div>
        {/* drafts-deleted counter */}
        <div style={{position: 'absolute', left: 540, top: 850, translate: '-50% -50%', scale: `${snap(s, seg.D1.t + seg.D1.d + 0.8, 10)}`, rotate: '-4deg', background: P.red, color: '#fff', border: `6px solid ${P.ink}`, borderRadius: 18, boxShadow: `10px 10px 0 ${P.ink}`, padding: '14px 32px', fontFamily: SANS, fontWeight: 900, fontSize: 54, whiteSpace: 'nowrap'}}>DRAFTS DELETED: {deleted}</div>
        {/* composer */}
        <div style={{position: 'absolute', left: 40, right: 40, top: 1050, height: 120, borderRadius: 60, background: '#fff', border: `5px solid ${idx >= 0 && text.length ? P.blue : '#C9CDD8'}`, display: 'flex', alignItems: 'center', paddingLeft: 40, paddingRight: 24, gap: 16}}>
          <div style={{flex: 1, fontFamily: SANS, fontWeight: 600, fontSize: 46, color: text ? P.ink : '#A0A5B5', whiteSpace: 'nowrap', overflow: 'hidden'}}>
            {text || 'Message…'}
            <span style={{opacity: Math.floor(s * 2.5) % 2 ? 1 : 0, color: P.blue}}>|</span>
          </div>
          <div style={{width: 84, height: 84, borderRadius: 42, background: text ? P.blue : '#D6D9E2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 44, color: '#fff'}}>↑</div>
        </div>
        {/* "never mind" */}
        <div style={{position: 'absolute', left: 540, top: 960, translate: '-50% -50%', scale: `${snap(s, seg.D4.t - 0.05, 10)}`, fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 800, fontSize: 64, color: P.ink, background: '#fff', border: `5px solid ${P.ink}`, borderRadius: 40, padding: '10px 34px', boxShadow: `8px 8px 0 ${P.ink}`}}>never mind.</div>
      </div>
      {/* seller side */}
      {s > closeAt + 0.2 && s < seg.N1.t + 0.6 && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 380, scale: `${snap(s, closeAt + 0.25, 13)}`, background: '#fff', borderRadius: 34, padding: '26px 30px', display: 'flex', gap: 22, alignItems: 'center', border: `5px solid ${P.ink}`, boxShadow: `10px 10px 0 ${P.ink}`}}>
          <div style={{width: 76, height: 76, borderRadius: 20, background: P.yellow, border: `5px solid ${P.ink}`}} />
          <div style={{fontFamily: SANS}}>
            <div style={{fontWeight: 800, fontSize: 28, color: '#6B6B75'}}>YOUR INBOX · now</div>
            <div style={{fontWeight: 800, fontSize: 42, color: P.ink}}><span style={{color: P.red}}>0</span> new messages</div>
          </div>
        </div>
      )}
      <HookSticker s={s} text={'YOUR CUSTOMER\nALMOST MESSAGED YOU'} until={2.8} y={345} />
      <Outro s={s} from={seg.N1.t - 0.05} kit="mind" kitAt={15.48} linkAt={17.72}
        lines={[{at: 9.8, text: 'They almost asked.'}, {at: 11.14, text: 'Three times.', mark: P.red}, {at: 12.2, text: 'The questions they'}, {at: 13.0, text: 'never send'}, {at: 13.5, text: 'cost you sales.', mark: P.yellow}]} />
    </div>
  );
};
const DM_CUES: Cue[] = [
  ...DRAFTS.flatMap((d) => [
    {t: (S30 as unknown as Record<string, {t: number; d: number}>)[d.k].t - 0.2, src: SFXP('tick'), vol: 0.3},
    {t: (S30 as unknown as Record<string, {t: number; d: number}>)[d.k].t + (S30 as unknown as Record<string, {t: number; d: number}>)[d.k].d + 0.8, src: SFXP('thud'), vol: 0.4},
  ]),
  {t: S30.D4.t + 0.35, src: SFXP('whoosh'), vol: 0.4},
  {t: S30.D4.t + 0.6, src: SFXP('pop'), vol: 0.3},
  {t: 15.48, src: SFXP('thud'), vol: 0.6},
  {t: 17.72, src: SFXP('chime'), vol: 0.3},
];
export const DM_FRAMES = fr(S30._end);
export const TypedDeleted: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <ProductReel World={DMWorld} vo={30} end={S30._end} cues={DM_CUES} bg="#EEF0F5" music={music} wide={wide} />
);

export const _segT = segT;
