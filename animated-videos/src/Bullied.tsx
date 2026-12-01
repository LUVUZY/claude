import React from 'react';
import {interpolate} from 'remotion';
import {C, Caption, Cross, Crowd, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, Stat, Trend, clamp, fade, fadeOut, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// Honorary: "the kid who gets beat up" — Elon Musk. Script: public/vo19.
// Sources: Ashlee Vance, "Elon Musk" (2015): bullied in Pretoria, thrown down concrete stairs and beaten until he blacked
// out, hospitalized; brother Kimbal said Elon read ~10 hours a day; at 12 he sold the BASIC game Blastar to
// PC and Office Technology magazine for about $500. Musk became the world's richest person (Forbes/Bloomberg, 2021+).
export const BULLIED_FRAMES = fr(52.5);

// little pixel spaceship on a screen (Blastar)
const GameScreen: React.FC<{x: number; y: number; s: number; at: number}> = ({x, y, s, at}) => {
  const p = pop(s, at);
  const shot = ((s * 1.6) % 1) * 160;
  return (
    <div style={{position: 'absolute', left: x - 170, top: y - 120, width: 340, height: 240, borderRadius: 16, border: `5px solid ${C.line}`, background: '#050505', opacity: Math.min(1, p * 1.4), scale: `${0.9 + 0.1 * p}`, filter: GLOW, overflow: 'hidden'}}>
      {[[40, 30], [120, 50], [200, 26], [270, 60], [90, 90]].map(([a, b], i) => <div key={i} style={{position: 'absolute', left: a, top: b + ((s * 20 + i * 13) % 20), width: 22, height: 14, background: '#BDBDBD'}} />)}
      <div style={{position: 'absolute', left: 150, top: 170, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderBottom: '34px solid #F4F4F4'}} />
      <div style={{position: 'absolute', left: 168, top: 160 - shot, width: 4, height: 16, background: '#FFFFFF'}} />
    </div>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  const knock = interpolate(s, [0.9, 1.5], [0, 1], {...clamp, easing: (t: number) => 1 - (1 - t) ** 3});
  const rise = interpolate(s, [2.6, 4.4], [0, 1], {...clamp, easing: (t: number) => 1 - (1 - t) ** 3});
  const fall = interpolate(s, [8.5, 9.9], [0, 1], clamp);
  const books = Math.floor(interpolate(s, [20.4, 23.2], [0, 6], clamp));
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={21000} n={300} />

      {/* A — hook: the kid on the ground ... becomes the richest man on earth */}
      <Ground y={480} x0={-600} x1={600} s={s} at={-1} />
      <Crowd x={-400} y={480} n={2} gap={110} h={170} s={s} at={-1} ghost={false} />
      <div style={{position: 'absolute', left: -150, top: 480, rotate: `${-80 * knock}deg`, transformOrigin: '0 0'}}>
        <Pawn x={0} y={0} h={170} look="hero" op={1} />
      </div>
      <Caption x={-300} y={505} text="BEAT UP AT SCHOOL" s={s} at={1.4} size={22} />
      <div style={{position: 'absolute', left: 140, top: 480 - 520 * rise, width: 170, height: 520 * rise, borderRadius: '10px 10px 0 0', background: 'linear-gradient(180deg, #FFFFFF, #BDBDBD)', filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.35))'}} />
      <Pawn x={225} y={480 - 520 * rise} h={170} look="hero" op={fade(s, 2.6)} />
      <Pill x={225} y={420 - 520 * rise - 200} text="RICHEST MAN ON EARTH" size={22} look="solid" s={s} at={3.5} />

      {/* B — Elon, South Africa, the stairs, the hospital (0,2400) */}
      <Pill x={0} y={1980} text="ELON MUSK" size={40} look="solid" s={s} at={4.9} />
      <Caption x={0} y={2060} text="SOUTH AFRICA" s={s} at={7.3} size={24} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: GLOW, opacity: fade(s, 7.6)}}>
        <path d="M -380 2300 H -260 V 2400 H -140 V 2500 H -20 V 2600 H 100 V 2700 H 220" fill="none" stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <Crowd x={-400} y={2300} n={2} gap={90} h={130} s={s} at={8.1} ghost={false} />
      <div style={{position: 'absolute', left: -200 + fall * 360, top: 2400 + fall * 300, rotate: `${fall * 300}deg`, transformOrigin: '0 -60px', opacity: s > 8.2 ? 1 : 0}}>
        <Pawn x={0} y={0} h={120} look="hero" op={1} />
      </div>
      <Icon name="eye" x={-200} y={2650} size={110} s={s} at={10.9} dim />
      <Cross x={-200} y={2650} size={130} s={s} at={11.4} />
      <Caption x={-200} y={2730} text="BLACKED OUT" s={s} at={11.4} size={22} />
      <Icon name="building" x={290} y={2420} size={160} s={s} at={12.4} label="HOSPITAL" />

      {/* C — the popular kids (0,4800) */}
      <Pill x={0} y={4350} text="THE POPULAR KIDS WIN?" size={32} s={s} at={13.7} />
      <Ground y={4800} x0={-600} x1={600} s={s} at={13.5} />
      <Spot x={0} y={4800} op={fade(s, 14.5)} w={420} />
      <Crowd x={-160} y={4800} n={3} gap={160} h={190} s={s} at={14.4} ghost={false} idle={4} />
      <Pill x={-260} y={4530} text="FRIENDS" size={22} s={s} at={16.1} />
      <Pill x={0} y={4500} text="CONFIDENCE" size={22} s={s} at={16.7} />
      <Pill x={260} y={4530} text="ATTENTION" size={22} s={s} at={17.6} />

      {/* D — reading (0,7300) */}
      <Ground y={7450} x0={-600} x1={600} s={s} at={18.3} />
      <Pawn x={-160} y={7450} h={200} look="hero" op={fade(s, 18.5)} />
      <Caption x={-160} y={7475} text="BUSY READING" s={s} at={20.5} size={22} />
      {Array.from({length: books}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 40 + (i % 2) * 8, top: 7450 - (i + 1) * 46, width: 150, height: 40, borderRadius: 6, border: `4px solid ${C.line}`, background: '#0A0A0A', filter: GLOW, opacity: fade(s, 20.4 + i * 0.45, 0.2)}} />
      ))}
      <Icon name="clock" x={330} y={6990} size={120} s={s} at={22.3} />
      <Pill x={330} y={7140} text="10 HOURS A DAY" size={22} look="solid" s={s} at={22.5} />
      <Caption x={0} y={6870} text="HIS BROTHER SAYS" s={s} at={21.3} size={22} />

      {/* E — Blastar, first sale (0,9800) */}
      <Stat x={-300} y={9420} value="AGE 12" size={60} s={s} at={23.6} />
      <GameScreen x={60} y={9500} s={s} at={24.4} />
      <Caption x={60} y={9640} text="BLASTAR" s={s} at={25.6} size={24} />
      <Icon name="doc" x={-250} y={9800} size={120} s={s} at={27.5} label="MAGAZINE" />
      <Stat x={150} y={9820} value={'$' + Math.round(interpolate(s, [28.4, 29.2], [0, 500], clamp))} size={90} s={s} at={28.3} />
      <Pill x={150} y={9940} text="HIS FIRST SALE" size={26} look="solid" s={s} at={29.7} />

      {/* F — nobody to impress, all the time in the world (0,12300) */}
      <Ground y={12520} x0={-600} x1={600} s={s} at={30.7} />
      <Pawn x={-280} y={12520} h={180} look="hero" op={fade(s, 30.8)} />
      {[0, 1, 2].map((i) => {
        const leave = interpolate(s, [32.6 + i * 0.1, 33.8 + i * 0.1], [0, 1], clamp);
        return <Pawn key={i} x={-100 + i * 110 + leave * 400} y={12520} h={150} look="line" op={fade(s, 31.0) * (1 - leave)} />;
      })}
      <Caption x={-280} y={12545} text="NOBODY TO IMPRESS" s={s} at={33.3} size={20} />
      <Trend x={-160} y={12500} pts={[[0, 0], [120, -10], [240, -40], [330, -110], [420, -260], [480, -420]]} s={s} at={34.4} d={2.0} rider={80} />
      <Pill x={150} y={12020} text="TIME TO GET GOOD" size={26} look="solid" s={s} at={35.6} />

      {/* G — getting beat up doesn't make you rich (0,14800) */}
      <Pill x={0} y={14400} text="BEAT UP = RICH?" size={34} s={s} at={37.0} out={39.7} />
      <div style={{opacity: fadeOut(s, 39.7)}}>
        <Cross x={0} y={14400} size={150} s={s} at={39.3} />
      </div>
      <Ground y={14950} x0={-600} x1={600} s={s} at={39.8} />
      {[-300, -180, -60].map((x, i) => <Pawn key={x} x={x} y={14950} h={150} look="ghost" op={fade(s, 39.9 + i * 0.1)} />)}
      <Caption x={-180} y={14975} text="PLENTY JUST GET HURT" s={s} at={40.6} size={20} dim />
      <Icon name="clock" x={250} y={14780} size={160} s={s} at={42.5} />
      <Pill x={250} y={14590} text="WHAT HE DID WITH THE TIME" size={20} look="solid" s={s} at={43.0} />

      {/* H — closing (0,17200) */}
      <Pill x={0} y={16800} text="PICKED LAST" size={30} look="ghost" s={s} at={44.9} out={46.9} />
      <div style={{opacity: fadeOut(s, 46.9)}}>
        <Cross x={0} y={16800} size={140} s={s} at={45.9} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 16950, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.12, letterSpacing: '0.02em', color: '#F6F6F6', opacity: pop(s, 47.0) * fadeOut(s, 99), scale: `${0.92 + 0.08 * pop(s, 47.0)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        THE WORLD ONLY PAYS
        <br />
        FOR WHAT YOU BUILD.
      </div>
      <Spot x={0} y={17470} op={fade(s, 47.3, 0.6)} w={300} />
      <Ground y={17470} x0={-600} x1={600} s={s} at={47.1} />
      <Pawn x={-90} y={17470} h={190} look="hero" op={fade(s, 47.2)} />
      <Icon name="chart" x={120} y={17380} size={140} s={s} at={48.3} />
    </>
  );
};

const CAM = [
  {t: 0, x: -150, y: 300, z: 1.06}, // the kid on the ground
  {t: 2.2, x: -120, y: 290, z: 1.08},
  {t: 2.9, x: 60, y: 180, z: 1.0}, // the rise
  {t: 4.4, x: 70, y: 170, z: 1.03},
  {t: 5.1, x: 0, y: 2360, z: 1.0}, // Elon, the stairs
  {t: 12.9, x: 0, y: 2370, z: 1.04},
  {t: 13.6, x: 0, y: 4640, z: 1.0}, // popular kids
  {t: 17.9, x: 0, y: 4660, z: 1.05},
  {t: 18.6, x: 0, y: 7240, z: 1.04}, // reading
  {t: 23.1, x: 0, y: 7250, z: 1.07},
  {t: 23.8, x: 0, y: 9660, z: 1.0}, // Blastar
  {t: 30.3, x: 0, y: 9680, z: 1.05},
  {t: 31.0, x: 0, y: 12300, z: 1.0}, // time to get good
  {t: 36.6, x: 0, y: 12310, z: 1.05},
  {t: 37.3, x: 0, y: 14700, z: 1.0}, // doesn't make anyone rich
  {t: 44.4, x: 0, y: 14710, z: 1.04},
  {t: 45.1, x: 0, y: 17120, z: 1.0},
  {t: 52.5, x: 0, y: 17110, z: 1.05},
];
const MOVES = [2.9, 5.1, 13.6, 18.6, 23.8, 31.0, 37.3, 45.1];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 1.0, src: SFX('thud'), vol: 0.5},
  {t: 3.5, src: SFX('chime'), vol: 0.28},
  {t: 9.0, src: SFX('thud'), vol: 0.45},
  {t: 28.4, src: SFX('coins'), vol: 0.3},
  {t: 39.3, src: SFX('tick'), vol: 0.3},
  {t: 47.0, src: SFX('thud'), vol: 0.55},
];

export const Bullied: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={19} frames={BULLIED_FRAMES} music={music} wide={wide} hook={{line1: 'THE KID WHO GOT BEAT UP', line2: 'BECAME THE RICHEST MAN', until: 4.7}} />
);
