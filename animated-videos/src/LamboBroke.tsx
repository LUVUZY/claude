import React from 'react';
import {interpolate} from 'remotion';
import {Bubble, C, Caption, Crowd, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Ring, Spot, Stat, Trend, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "The Lambo guy might be broke as hell". Script: public/vo23.
// Sources: Thomas J. Stanley & William Danko, The Millionaire Next Door (1996): 37% of the millionaires surveyed bought
// their cars used; Ford was the most common make. Thomas J. Stanley, Stop Acting Rich (2009): Toyota was the most
// popular make among millionaires; "two types of people drive prestige makes: those who are rich and those who act rich".
export const LAMBO_FRAMES = fr(55);

const SPORTS = 'M8 74 L34 56 L96 38 L150 30 L196 34 L252 56 L256 74 Z';
const SEDAN = 'M8 76 L8 58 L58 52 L88 22 L176 22 L210 52 L254 58 L254 76 Z';
const Car: React.FC<{x: number; y: number; kind: 'sports' | 'sedan'; s: number; at: number; w?: number; dim?: boolean; drive?: number}> = ({x, y, kind, s, at, w = 300, dim, drive = 0}) => {
  const draw = interpolate(s, [at, at + 0.8], [0, 1], clamp);
  const sc = w / 262;
  return (
    <svg width={262 * sc} height={100 * sc} viewBox="0 0 262 100" style={{position: 'absolute', left: x - (131 * sc) + drive, top: y - 92 * sc, overflow: 'visible', filter: dim ? undefined : GLOW, opacity: (dim ? 0.4 : 1) * fade(s, at, 0.2)}}>
      <path d={kind === 'sports' ? SPORTS : SEDAN} fill="none" stroke={dim ? C.dim : C.line} strokeWidth={4.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      {kind === 'sports' ? <path d="M104 40 L150 34 L184 38 L196 50 L116 52 Z" fill="none" stroke={dim ? C.dim : C.line} strokeWidth={3.5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} /> : <path d="M98 30 L168 30 L192 50 L76 50 Z" fill="none" stroke={dim ? C.dim : C.line} strokeWidth={3.5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />}
      {[60, 204].map((cx) => <circle key={cx} cx={cx} cy={78} r={17} fill="#000" stroke={dim ? C.dim : C.line} strokeWidth={4.5} opacity={draw} />)}
    </svg>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  const used = Math.round(interpolate(s, [15.9, 17.0], [0, 37], clamp));
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={21000} n={300} />

      {/* A — hook: Lambo (broke?) vs Toyota (millionaire?) */}
      <Ground y={480} x0={-600} x1={600} s={s} at={-1} />
      <Spot x={-210} y={480} op={1} w={340} />
      <Car x={-220} y={480} kind="sports" s={s} at={-1} w={420} />
      <Caption x={-210} y={505} text="LAMBO" s={s} at={0.3} size={22} />
      <Pill x={-220} y={290} text="BROKE?" size={40} look="solid" s={s} at={1.9} />
      <Car x={240} y={480} kind="sedan" s={s} at={3.1} w={360} />
      <Caption x={230} y={505} text="TOYOTA" s={s} at={3.3} size={22} />
      <Pill x={240} y={290} text="MILLIONAIRE?" size={32} s={s} at={4.9} />

      {/* B — rich people drive rich cars (0,2400) */}
      <Pill x={0} y={2050} text="MOST PEOPLE THINK" size={34} s={s} at={6.0} />
      <WordBox x={-250} y={2380} w={250} h={110} text="RICH" size={44} s={s} at={7.0} />
      <div style={{position: 'absolute', left: -40, top: 2380, translate: '-50% -50%', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: '#BDBDBD', opacity: fade(s, 7.6)}}>=</div>
      <Car x={210} y={2440} kind="sports" s={s} at={7.8} w={380} />
      <Bubble x={0} y={2620} text="THAT'S WHAT RICH LOOKS LIKE" size={26} s={s} at={8.6} />

      {/* C — Thomas Stanley surveyed millionaires (0,4800) */}
      <Pill x={0} y={4300} text="RESEARCHER THOMAS STANLEY" size={28} s={s} at={10.3} />
      <Icon name="doc" x={0} y={4560} size={140} s={s} at={12.0} label="DECADES OF SURVEYS" />
      <Crowd x={-360} y={4960} n={7} gap={120} h={140} s={s} at={13.0} ghost={false} walk={-500} />
      <Caption x={0} y={4985} text="AMERICAN MILLIONAIRES" s={s} at={13.6} size={22} />

      {/* D — The Millionaire Next Door (0,7200) */}
      <Pill x={0} y={6760} text="THE MILLIONAIRE NEXT DOOR · 1996" size={26} s={s} at={14.4} />
      <Ring x={-200} y={7120} r={150} pct={37} s={s} at={15.8} v={used} label="BOUGHT THEIR CAR USED" />
      <Stat x={230} y={7090} value="FORD" caption="MOST COMMON CAR" size={110} s={s} at={20.4} />
      <Car x={230} y={7330} kind="sedan" s={s} at={20.6} w={240} />

      {/* E — Stop Acting Rich (0,9700) */}
      <Pill x={0} y={9300} text="STOP ACTING RICH · 2009" size={30} s={s} at={22.5} />
      <Stat x={0} y={9620} value="TOYOTA" caption="TOP BRAND AMONG MILLIONAIRES" size={150} s={s} at={24.9} />
      <Car x={0} y={10010} kind="sedan" s={s} at={25.1} w={380} />

      {/* F — those who are rich, and those who act rich (0,12200) */}
      <Pill x={0} y={11760} text="TWO KINDS OF PEOPLE IN FANCY CARS" size={24} s={s} at={26.9} />
      <Ground y={12420} x0={-600} x1={600} s={s} at={28.6} />
      <Car x={-230} y={12420} kind="sports" s={s} at={28.7} w={330} />
      <Car x={230} y={12420} kind="sports" s={s} at={28.8} w={330} />
      <Pawn x={-230} y={12290} h={120} look="hero" op={fade(s, 30.5)} />
      <Pawn x={230} y={12290} h={120} look="ghost" op={fade(s, 31.6)} />
      <Pill x={-230} y={12560} text="ARE RICH" size={28} look="solid" s={s} at={30.6} />
      <Pill x={230} y={12560} text="ACT RICH" size={28} s={s} at={31.7} />

      {/* G — easiest way to look rich, fastest way to stay broke (0,14700) */}
      <Pill x={0} y={14260} text="EASIEST WAY TO LOOK RICH" size={28} s={s} at={34.2} />
      <Pill x={0} y={14350} text="FASTEST WAY TO STAY BROKE" size={28} look="solid" s={s} at={36.4} />
      <Trend x={-330} y={14540} pts={[[0, 0], [120, 90], [260, 150], [420, 195], [660, 230]]} s={s} at={37.9} d={2.2} />
      <Caption x={-330} y={14480} text="VALUE" s={s} at={38.0} size={20} />
      <Ground y={14900} x0={-600} x1={600} s={s} at={37.0} />
      <Car x={0} y={14900} kind="sedan" s={s} at={37.0} w={340} drive={interpolate(s, [37.0, 40.6], [-200, 260], clamp)} />
      <Caption x={0} y={14925} text="DRIVE IT HOME" s={s} at={39.8} size={20} />

      {/* H — the caveat (0,17200) */}
      <Ground y={17330} x0={-600} x1={600} s={s} at={41.3} />
      <Car x={90} y={17330} kind="sports" s={s} at={41.4} w={420} />
      <Pawn x={-250} y={17330} h={190} look="hero" tie op={fade(s, 42.0)} />
      <Caption x={0} y={17355} text="SOME MILLIONAIRES DO" s={s} at={42.1} size={22} />
      <Pill x={0} y={16900} text="THE CAR DOESN'T TELL YOU WHO'S RICH" size={22} look="solid" s={s} at={44.5} />

      {/* I — closing (0,19650) */}
      <div style={{position: 'absolute', left: 0, top: 19380, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.14, letterSpacing: '0.02em', color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        <span style={{opacity: pop(s, 49.5)}}>DON&apos;T ASK WHAT HE DOES.</span>
        <br />
        <span style={{opacity: pop(s, 51.0)}}>ASK WHAT HE OWES.</span>
      </div>
      <Ground y={19880} x0={-600} x1={600} s={s} at={47.3} />
      <Car x={0} y={19880} kind="sports" s={s} at={47.6} w={420} drive={interpolate(s, [47.6, 49.2], [-700, 0], {...clamp, easing: (t) => 1 - (1 - t) ** 3})} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 330, z: 1.04},
  {t: 1.8, x: -80, y: 320, z: 1.08}, // broke?
  {t: 3.0, x: 80, y: 320, z: 1.08}, // toyota
  {t: 5.4, x: 0, y: 320, z: 1.04},
  {t: 6.0, x: 0, y: 2380, z: 1.0}, // rich = rich cars
  {t: 9.6, x: 0, y: 2390, z: 1.05},
  {t: 10.2, x: 0, y: 4640, z: 1.0}, // Stanley
  {t: 13.8, x: 0, y: 4650, z: 1.03},
  {t: 14.3, x: 0, y: 7060, z: 1.0}, // next door
  {t: 20.6, x: 0, y: 7080, z: 1.04},
  {t: 21.1, x: 0, y: 9640, z: 1.0}, // stop acting rich
  {t: 26.2, x: 0, y: 9650, z: 1.05},
  {t: 26.8, x: 0, y: 12160, z: 1.0}, // two kinds
  {t: 32.0, x: 0, y: 12170, z: 1.05},
  {t: 32.6, x: 0, y: 14580, z: 1.0}, // depreciation
  {t: 40.8, x: 0, y: 14590, z: 1.04},
  {t: 41.3, x: 0, y: 17160, z: 1.04}, // caveat
  {t: 46.8, x: 0, y: 17170, z: 1.08},
  {t: 47.4, x: 0, y: 19640, z: 1.0},
  {t: 55, x: 0, y: 19630, z: 1.05},
];
const MOVES = [6.0, 10.2, 14.3, 21.1, 26.8, 32.6, 41.3, 47.4];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 1.9, src: SFX('thud'), vol: 0.45},
  {t: 4.9, src: SFX('pop'), vol: 0.3},
  {t: 16.9, src: SFX('tick'), vol: 0.3},
  {t: 24.9, src: SFX('thud'), vol: 0.42},
  {t: 31.7, src: SFX('pop'), vol: 0.3},
  {t: 36.4, src: SFX('thud'), vol: 0.4},
  {t: 51.0, src: SFX('thud'), vol: 0.55},
];

export const LamboBroke: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={23} frames={LAMBO_FRAMES} music={music} wide={wide} hook={{line1: 'THE LAMBO GUY', line2: 'MIGHT BE BROKE AS HELL', until: 5.6}} />
);
