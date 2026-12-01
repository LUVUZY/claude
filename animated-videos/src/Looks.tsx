import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Bars, Backdrop, C, Camera, Caption, Cross, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Ring, Spot, clamp, fade, fadeOut, fr, pop, useSec} from './LineKit';

// V2, TikTok vertical (safe band 14%..65%) + horizontal. Script: public/vo17.
// Sources: Hamermesh & Biddle (1994), "Beauty and the Labor Market", American Economic Review: plain-looking workers earn
// ~5-10% less and good-looking ~5% more than average-looking, controlling for education/experience.
// Fogg et al. (2003, Stanford Persuasive Technology Lab): 46% of people's comments on website credibility were about the
// site's visual design ("nearly half").
export const LOOKS_FRAMES = fr(56.5);

const Coin: React.FC<{x: number; y: number; op?: number; size?: number}> = ({x, y, op = 1, size = 40}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, border: `4px solid ${C.line}`, opacity: op, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size * 0.5, color: '#EDEDED', filter: GLOW}}>$</div>
);
// a phone showing a website: clean (sharp, aligned, glowing) or cheap (crooked, dim blocks)
const Site: React.FC<{x: number; y: number; clean?: boolean; s: number; at: number}> = ({x, y, clean, s, at}) => {
  const p = pop(s, at);
  const col = clean ? C.line : '#5A5A5A';
  return (
    <div style={{position: 'absolute', left: x - 110, top: y - 190, width: 220, height: 380, borderRadius: 26, border: `5px solid ${col}`, background: '#050505', opacity: Math.min(1, p * 1.4), scale: `${0.9 + 0.1 * p}`, filter: clean ? GLOW : undefined}}>
      {clean ? (
        <>
          <div style={{position: 'absolute', left: 22, right: 22, top: 40, height: 90, borderRadius: 10, background: '#E8E8E8'}} />
          {[150, 178, 206].map((t) => <div key={t} style={{position: 'absolute', left: 22, right: t === 206 ? 80 : 22, top: t, height: 10, borderRadius: 5, background: '#BDBDBD'}} />)}
          <div style={{position: 'absolute', left: 50, right: 50, top: 260, height: 46, borderRadius: 23, background: '#F4F4F4'}} />
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 14, width: 150, top: 36, height: 70, background: '#3A3A3A', rotate: '-4deg'}} />
          {[130, 160, 186, 220].map((t, i) => <div key={t} style={{position: 'absolute', left: 14 + (i % 2) * 30, width: 120 + (i % 3) * 30, top: t, height: 14, background: i % 2 ? '#4A4A4A' : '#2E2E2E', rotate: `${(i - 1.5) * 2}deg`}} />)}
          <div style={{position: 'absolute', left: 30, width: 90, top: 270, height: 40, background: '#3A3A3A'}} />
        </>
      )}
      <Caption x={110} y={395} text={clean ? 'CLEAN' : 'CHEAP-LOOKING'} s={s} at={at + 0.2} size={20} dim={!clean} />
    </div>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  const raise = interpolate(s, [8.6, 9.6], [0, 1], clamp);
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={21000} n={300} />

      {/* A — hook (0,0): good-looking vs plain, the paychecks differ */}
      <Ground y={380} x0={-600} x1={600} s={s} at={-1} />
      <Spot x={-200} y={380} op={0.6 + 0.4 * fade(s, 0.4)} w={300} />
      <Pawn x={-200} y={380} h={220} look="hero" tie op={1} bob={Math.sin(s * 2.4) * 3} />
      {[[-300, 160], [-110, 130], [-320, 300]].map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x, top: y, scale: `${0.8 + 0.2 * Math.sin(s * 4 + i)}`}}>
          <Icon name="star" x={0} y={0} size={46} s={s} at={0.1 + i * 0.1} />
        </div>
      ))}
      <Pawn x={200} y={380} h={220} look="line" op={1} />
      {s > 0.9 && Array.from({length: 6}, (_, i) => {
        const life = ((s - 0.9) * 0.8 + i / 6) % 1;
        return <Coin key={i} x={-320 + (i % 3) * 120} y={-60 + life * 220} op={Math.sin(life * Math.PI)} size={36} />;
      })}
      {s > 1.2 && Array.from({length: 2}, (_, i) => {
        const life = ((s - 1.2) * 0.5 + i / 2) % 1;
        return <Coin key={i} x={170 + i * 70} y={-60 + life * 220} op={Math.sin(life * Math.PI) * 0.6} size={36} />;
      })}
      <Pill x={200} y={-10} text="PAID LESS" size={30} look="solid" s={s} at={1.1} />
      <Caption x={-200} y={405} text="GOOD-LOOKING" s={s} at={0.3} size={24} />
      <Caption x={200} y={405} text="PLAIN" s={s} at={0.5} size={24} />
      <Icon name="doc" x={0} y={-130} size={110} s={s} at={4.0} />

      {/* B — "looks shouldn't matter" (0,2400) */}
      <Pill x={0} y={2000} text="LOOKS SHOULDN'T MATTER?" size={34} s={s} at={5.6} />
      <Ground y={2720} x0={-600} x1={600} s={s} at={5.2} />
      <Pawn x={-200} y={2720} h={200} look="hero" op={fade(s, 5.3)} />
      <Icon name="briefcase" x={-200} y={2400} size={120} s={s} at={7.8} label="GOOD WORK" />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={-90} y1={2420} x2={-90 + 230 * raise} y2={2420} stroke={C.line} strokeWidth={4} strokeDasharray="12 10" />
      </svg>
      <Icon name="coin" x={230} y={2420} size={130} s={s} at={8.9} label="MONEY FOLLOWS" />

      {/* C — the study (0,4800) */}
      <Pill x={0} y={4330} text="ECONOMISTS" size={30} s={s} at={9.8} />
      <Pawn x={-180} y={4620} h={190} look="hero" op={fade(s, 10.6)} />
      <Caption x={-180} y={4645} text="HAMERMESH" s={s} at={10.8} size={22} />
      <Pawn x={180} y={4620} h={190} look="hero" op={fade(s, 11.9)} />
      <Caption x={180} y={4645} text="BIDDLE" s={s} at={12.1} size={22} />
      <Icon name="eye" x={-180} y={4860} size={120} s={s} at={13.5} label="LOOKS" />
      <div style={{position: 'absolute', left: 0, top: 4860, translate: '-50% -50%', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: '#DADADA', opacity: fade(s, 13.9)}}>vs</div>
      <Icon name="coin" x={180} y={4860} size={120} s={s} at={14.3} label="PAYCHECKS" />

      {/* D — the results (0,7300) */}
      <Bars x={-345} y={7560} max={110} h={420} w={150} gap={120} s={s} at={15.0} items={[
        {label: 'PLAIN', value: 90, text: () => '−5–10%'},
        {label: 'AVERAGE', value: 100, text: () => '0%'},
        {label: 'GOOD-LOOKING', value: 105, text: () => '+5%'},
      ]} />
      <Pill x={0} y={6900} text="SAME EDUCATION · SAME EXPERIENCE" size={24} look="solid" s={s} at={22.1} />

      {/* E — judged in seconds (0,9800) */}
      <Icon name="clock" x={-210} y={9500} size={150} s={s} at={26.6} label="SECONDS" />
      <Icon name="eye" x={210} y={9500} size={150} s={s} at={28.3} label="FIRST THING THEY SEE" />
      <Ground y={10150} x0={-600} x1={600} s={s} at={29.2} />
      <Pawn x={-120} y={10150} h={190} look="hero" op={fade(s, 29.3)} />
      <Pawn x={120} y={10150} h={170} look="line" op={fade(s, 29.4)} />
      <Icon name="star" x={-120} y={9860} size={90} s={s} at={30.7} />
      <Pill x={0} y={9760} text="LOOKS GOOD = IS GOOD" size={28} look="solid" s={s} at={31.1} />

      {/* F — your product too (0,12300) */}
      <Pill x={0} y={11930} text="YOUR PRODUCT: SAME RULE" size={30} s={s} at={32.4} />
      <Site x={-270} y={12240} s={s} at={33.4} />
      <Site x={270} y={12240} clean s={s} at={34.4} />
      <Ring x={0} y={12230} r={82} pct={46} s={s} at={36.5} d={1.4} label="BY LOOKS" />
      <Caption x={0} y={12340} text="STANFORD" s={s} at={35.5} size={20} />

      {/* G — great product, cheap look (0,14800) */}
      <Icon name="box" x={-180} y={14700} size={200} s={s} at={40.6} dim={s > 42.0} label="GREAT PRODUCT" />
      <Pill x={-180} y={14480} text="CHEAP LOOK" size={26} look="ghost" s={s} at={42.0} />
      <Icon name="arrow" x={40} y={14700} size={110} s={s} at={42.6} />
      <Icon name="tag" x={230} y={14700} size={160} s={s} at={43.2} dim />
      <Pill x={230} y={14480} text="TREATED CHEAP" size={26} look="solid" s={s} at={43.5} />

      {/* H — fix how your work looks (0,17200) */}
      <Ground y={17420} x0={-600} x1={600} s={s} at={44.3} />
      <Pawn x={-230} y={17420} h={200} look="line" op={fade(s, 44.4)} />
      <Cross x={-230} y={17260} size={110} s={s} at={46.2} />
      <Caption x={-230} y={17445} text="YOUR FACE" s={s} at={46.0} size={22} dim />
      {(['box', 'tag', 'phone'] as const).map((n, i) => (
        <Icon key={n} name={n} x={60 + i * 140} y={17300} size={110} s={s} at={47.2 + i * 0.1} dim={s < 48.6 + i * 0.15} />
      ))}
      <Caption x={200} y={17380} text="YOUR WORK" s={s} at={48.0} size={22} />
      <Pill x={200} y={17080} text="CHEAP TO FIX" size={30} look="solid" s={s} at={49.9} />

      {/* I — closing (0,19700) */}
      <div style={{position: 'absolute', left: 0, top: 19500, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.12, letterSpacing: '0.02em', color: '#F6F6F6', opacity: pop(s, 50.5), scale: `${0.92 + 0.08 * pop(s, 50.5)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        LOOKS AREN&apos;T SHALLOW.
        <br />
        THEY&apos;RE THE FIRST THING
        <br />
        ANYONE PAYS FOR.
      </div>
      <Spot x={0} y={19950} op={fade(s, 51.5, 0.6)} w={300} />
      <Ground y={19950} x0={-600} x1={600} s={s} at={51.3} />
      <Pawn x={0} y={19950} h={200} look="hero" tie op={fade(s, 51.6)} bob={Math.abs(Math.sin(s * 2.2)) * 4} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 120, z: 1.0}, // both
  {t: 1.6, x: 60, y: 120, z: 1.04}, // paid less
  {t: 3.2, x: 40, y: 110, z: 1.06},
  {t: 4.3, x: 0, y: 90, z: 1.04}, // the study
  {t: 5.4, x: 0, y: 2360, z: 1.0}, // looks shouldn't matter
  {t: 9.4, x: 0, y: 2380, z: 1.05},
  {t: 10.1, x: 0, y: 4600, z: 1.04}, // economists
  {t: 15.0, x: 0, y: 4620, z: 1.06},
  {t: 15.7, x: 0, y: 7220, z: 1.0}, // results
  {t: 24.4, x: 0, y: 7230, z: 1.05},
  {t: 25.1, x: 0, y: 9760, z: 1.0}, // judged in seconds
  {t: 31.9, x: 0, y: 9780, z: 1.05},
  {t: 32.6, x: 0, y: 12190, z: 1.0}, // your product
  {t: 40.2, x: 0, y: 12200, z: 1.03},
  {t: 40.9, x: 0, y: 14640, z: 1.04}, // cheap look
  {t: 44.0, x: 0, y: 14650, z: 1.07},
  {t: 44.7, x: 0, y: 17240, z: 1.04}, // fix your work
  {t: 50.2, x: 0, y: 17250, z: 1.07},
  {t: 50.9, x: 0, y: 19640, z: 1.0},
  {t: 56.5, x: 0, y: 19630, z: 1.05},
];
type Cue = {t: number; src: string; vol?: number};
const SFX = (n: string) => `sfx-soft/${n}.wav`;
const MOVES = [5.4, 10.1, 15.7, 25.1, 32.6, 40.9, 44.7, 50.9];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 1.1, src: SFX('thud'), vol: 0.4},
  {t: 4.0, src: SFX('pop'), vol: 0.3},
  {t: 19.2, src: SFX('chime'), vol: 0.25},
  {t: 36.6, src: SFX('tick'), vol: 0.3},
  {t: 43.5, src: SFX('thud'), vol: 0.4},
  {t: 49.9, src: SFX('pop'), vol: 0.3},
  {t: 50.5, src: SFX('thud'), vol: 0.55},
];

const HookTitle: React.FC<{t: number}> = ({t}) => {
  const p = pop(t, 0.05);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 285, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 56, lineHeight: 1.08, color: '#FFFFFF', opacity: Math.min(1, p * 1.5) * fadeOut(t, 4.85, 0.3), scale: `${0.94 + 0.06 * p}`, filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.35)) drop-shadow(0 4px 0 rgba(0,0,0,0.9))'}}>
      UGLY PEOPLE GET PAID LESS
      <br />
      <span style={{display: 'inline-block', marginTop: 10, background: '#F4F4F4', color: '#000', padding: '4px 18px', borderRadius: 10}}>IT&apos;S AN ACTUAL STUDY</span>
    </div>
  );
};

export const Looks: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => {
  const s = useSec();
  const cam = wide
    ? CAM.map((k) => ({...k, y: k.y - 75, z: 1 + (k.z - 1) * 0.35}))
    : CAM.map((k, i) => ({...k, x: k.x * 0.4, y: k.y + (i < 4 ? -110 : 0), z: 1 + (k.z - 1) * 0.5}));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('vo17/voiceover.wav')} />
      {music === 'loud' && <Audio src={staticFile('music/song-bed-17-loud.wav')} volume={0.55} />}
      {CUES.map((c, i) => (
        <Sequence key={i} from={fr(c.t)} layout="none">
          <Audio src={staticFile(c.src)} volume={c.vol ?? 1} />
        </Sequence>
      ))}
      <AbsoluteFill style={{opacity: fadeOut(s, 55.6, 0.9)}}>
        <Backdrop dots={false} />
        <Camera keys={cam} cy={wide ? 0.5 : 0.415} fit={wide ? 0.78 : 0.95} grid={false}>
          <World s={s} />
        </Camera>
        {!wide && <HookTitle t={s} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
