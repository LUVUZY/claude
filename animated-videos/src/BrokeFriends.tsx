import React from 'react';
import {interpolate} from 'remotion';
import {Bubble, C, Caption, Cross, Crowd, DotField, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Spot, Stat, Trend, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "Your broke friends might be the reason you're still broke". Script: public/vo31.
// Source: Chetty, R. et al. (2022), "Social capital I: measurement and associations with economic mobility", Nature 608.
// 21 billion Facebook friendships among 72 million users (ages 25-44). Economic connectedness (share of high-SES friends among
// low-SES people) was among the strongest predictors of upward income mobility; if low-SES children grew up with the
// economic connectedness of the average high-SES child, their adult incomes would rise by ~20% on average (their estimate).
export const BROKE_FRIENDS_FRAMES = fr(61.6);

// A hero pawn with a ring of friends around it.
const Circle: React.FC<{x: number; y: number; r: number; n: number; s: number; at: number; h?: number; look?: 'line' | 'ghost'; hero?: boolean; spin?: number}> = ({x, y, r, n, s, at, h = 90, look = 'ghost', hero = true, spin = 0}) => (
  <>
    <svg width={r * 2 + 40} height={r * 2 + 40} style={{position: 'absolute', left: x - r - 20, top: y - r - 20 - h * 0.45, overflow: 'visible', opacity: 0.5 * fade(s, at)}}>
      <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 14" pathLength={1000} strokeDashoffset={-s * 30} />
    </svg>
    {hero && <Pawn x={x} y={y} h={h * 1.35} look="hero" op={fade(s, at)} />}
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2 + spin * s - Math.PI / 2;
      return <Pawn key={i} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r * 0.62} h={h} look={look} op={fade(s, at + 0.15 + i * 0.1)} />;
    })}
  </>
);

// A room drawn as a line box whose ceiling can rise.
const Room: React.FC<{x: number; y: number; w: number; h: number; s: number; at: number; dim?: boolean}> = ({x, y, w, h, s, at, dim}) => {
  const draw = interpolate(s, [at, at + 0.7], [0, 1], clamp);
  return (
    <svg width={w + 20} height={h + 20} style={{position: 'absolute', left: x - w / 2 - 10, top: y - h - 10, overflow: 'visible', filter: dim ? undefined : GLOW, opacity: dim ? 0.5 : 1}}>
      <path d={`M10 ${h + 10} V10 H${w + 10} V${h + 10}`} fill="none" stroke={dim ? C.dim : C.line} strokeWidth={4.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    </svg>
  );
};

const World: React.FC<{s: number}> = ({s}) => {
  const ceil = interpolate(s, [55.9, 57.0], [190, 400], {...clamp, easing: (t) => 1 - (1 - t) ** 3});
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={24000} n={320} />

      {/* A — hook: you in a ring of broke friends (0,330) */}
      <Spot x={0} y={470} op={1} w={300} />
      <Circle x={0} y={470} r={330} n={6} s={s} at={-1} h={110} />
      <Pill x={-330} y={250} text="BROKE" size={30} s={s} at={2.3} />
      <Pill x={330} y={250} text="BROKE" size={30} s={s} at={2.45} />
      <Pill x={0} y={655} text="BROKE?" size={30} look="solid" s={s} at={2.6} />

      {/* B — most people think (0,2400) */}
      <Pill x={0} y={2080} text="MOST PEOPLE THINK" size={34} s={s} at={4.2} />
      <WordBox x={-220} y={2330} w={360} h={120} text="WORK HARDER" size={40} s={s} at={4.6} />
      <WordBox x={220} y={2330} w={360} h={120} text="BE SMARTER" size={40} s={s} at={5.9} />
      <Pawn x={0} y={2620} h={150} look="line" op={fade(s, 4.3)} bob={Math.abs(Math.sin(s * 5)) * 6} />
      <Caption x={0} y={2650} text="THAT'S WHAT WE'RE ALL TOLD" s={s} at={6.9} size={22} />

      {/* C — the study (0,4800) */}
      <Pill x={0} y={4400} text="ECONOMIST RAJ CHETTY · 2022" size={28} s={s} at={9.5} />
      <Stat x={0} y={4660} value={`${Math.round(interpolate(s, [12.0, 12.9], [0, 21], clamp))} BILLION`} caption="FACEBOOK FRIENDSHIPS STUDIED" size={120} s={s} at={12.0} />
      <DotField x={-300} y={4900} cols={11} rows={4} gap={60} s={s} at={14.3} />
      <Caption x={0} y={5160} text="72 MILLION PEOPLE" s={s} at={14.6} size={24} />

      {/* D — what predicts who climbs out (0,7200) */}
      <Pill x={0} y={6820} text="WHO CLIMBS OUT OF POVERTY?" size={30} s={s} at={16.3} />
      <Trend x={-300} y={7120} pts={[[0, 0], [150, -20], [300, -70], [450, -160], [600, -300]]} s={s} at={17.8} d={1.6} rider={1} />
      <WordBox x={-200} y={7350} w={300} h={110} text="GRADES" size={44} s={s} at={20.4} />
      <Cross x={-200} y={7350} size={150} s={s} at={21.1} />
      <WordBox x={200} y={7350} w={300} h={110} text="FRIENDS" size={44} solid s={s} at={22.5} />

      {/* E — +20% (0,9700) */}
      <Pill x={0} y={9300} text="IF POOR KIDS HAD RICH FRIENDS" size={28} s={s} at={23.7} />
      <Pawn x={-280} y={9560} h={140} look="line" op={fade(s, 24.0)} />
      <Crowd x={-120} y={9560} n={3} gap={150} h={120} s={s} at={24.8} ghost={false} walk={500} />
      <Pill x={-280} y={9640} text="POOR KID" size={20} look="ghost" s={s} at={24.1} />
      <Pill x={30} y={9640} text="RICH FRIENDS" size={20} s={s} at={25.3} />
      <Stat x={0} y={9890} value={`+${Math.round(interpolate(s, [29.4, 30.3], [0, 20], clamp))}%`} caption="ADULT INCOME (ESTIMATED)" size={130} s={s} at={29.3} />

      {/* F — two kids, same street (0,12200) */}
      <Ground y={12360} x0={-600} x1={600} s={s} at={31.0} />
      <Pawn x={-230} y={12360} h={150} look={s > 39.8 ? 'hero' : 'line'} op={fade(s, 31.4)} />
      <Pawn x={230} y={12360} h={150} look={s > 39.8 ? 'ghost' : 'line'} op={fade(s, 31.6)} />
      <Pill x={0} y={12000} text="SAME STREET" size={26} s={s} at={32.3} />
      <Pill x={0} y={12070} text="SAME SCHOOL" size={26} s={s} at={33.3} />
      <Pill x={0} y={12140} text="SAME GRADES" size={26} s={s} at={34.3} />
      <Pawn x={-400} y={12360} h={190} look="line" tie op={fade(s, 36.2)} />
      <Caption x={-400} y={12385} text="RUNS A BUSINESS" s={s} at={36.6} size={18} />
      <Bubble x={-280} y={12470} text="HOW MONEY WORKS" size={24} s={s} at={37.9} />
      <Caption x={230} y={12385} text="NEVER HEARS IT" s={s} at={39.9} size={18} />

      {/* G — you copy what's normal around you (0,14700) */}
      <Pill x={0} y={14260} text="YOU COPY WHAT'S NORMAL" size={30} look="solid" s={s} at={42.3} />
      <Circle x={0} y={14660} r={300} n={7} s={s} at={41.2} h={90} look="line" spin={0.12} />
      <Icon name="coin" x={-300} y={14980} size={100} s={s} at={44.4} label="SPEND" />
      <Icon name="bulb" x={0} y={14980} size={100} s={s} at={45.2} label="DREAM" />
      <Icon name="door" x={300} y={14980} size={100} s={s} at={46.4} label="POSSIBLE" />

      {/* H — buyers work the same way (0,17200) */}
      <Pill x={0} y={16820} text="BUYERS WORK THE SAME WAY" size={30} s={s} at={48.2} />
      <Icon name="cart" x={-220} y={17150} size={150} s={s} at={47.8} label="BUYER" />
      <Icon name="chat" x={220} y={17150} size={150} s={s} at={49.5} label="THEIR CIRCLE" />
      <Pill x={0} y={17420} text="PEOPLE BUY WHAT THEIR CIRCLE TRUSTS" size={22} look="solid" s={s} at={50.6} />

      {/* I — caveat: keep your friends, find one higher room (0,19700) */}
      <Pill x={0} y={19300} text="DON'T DROP YOUR FRIENDS" size={30} s={s} at={52.6} />
      <Ground y={19900} x0={-600} x1={600} s={s} at={52.0} />
      <Crowd x={-470} y={19900} n={3} gap={110} h={110} s={s} at={52.2} ghost />
      <Room x={230} y={19900} w={380} h={ceil} s={s} at={54.9} />
      <Pawn x={230} y={19900} h={140} look="hero" op={fade(s, 55.3)} />
      <Caption x={230} y={19925} text="ONE HIGHER CEILING" s={s} at={56.2} size={20} />

      {/* J — closing (0,22200) */}
      <div style={{position: 'absolute', left: 0, top: 21930, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.16, letterSpacing: '0.02em', color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        <span style={{opacity: pop(s, 57.2)}}>YOU DON&apos;T RISE TO YOUR GOALS.</span>
        <br />
        <span style={{opacity: pop(s, 59.2)}}>YOU RISE TO YOUR CIRCLE.</span>
      </div>
      <Circle x={0} y={22380} r={260} n={6} s={s} at={57.4} h={80} look="line" spin={0.2} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 380, z: 1.0},
  {t: 1.2, x: 0, y: 390, z: 1.06},
  {t: 2.2, x: 0, y: 390, z: 1.03},
  {t: 3.6, x: 0, y: 380, z: 1.0},
  {t: 4.2, x: 0, y: 2380, z: 1.0}, // most people
  {t: 7.9, x: 0, y: 2390, z: 1.05},
  {t: 8.4, x: 0, y: 4760, z: 1.0}, // study
  {t: 15.8, x: 0, y: 4770, z: 1.04},
  {t: 16.2, x: 0, y: 7120, z: 1.0}, // predicts
  {t: 23.2, x: 0, y: 7130, z: 1.05},
  {t: 23.6, x: 0, y: 9620, z: 1.0}, // +20%
  {t: 30.8, x: 0, y: 9630, z: 1.04},
  {t: 31.1, x: 0, y: 12180, z: 1.0}, // two kids
  {t: 40.6, x: 0, y: 12190, z: 1.05},
  {t: 41.0, x: 0, y: 14650, z: 1.0}, // normal
  {t: 47.3, x: 0, y: 14660, z: 1.04},
  {t: 47.6, x: 0, y: 17140, z: 1.0}, // buyers
  {t: 51.8, x: 0, y: 17150, z: 1.04},
  {t: 52.0, x: 0, y: 19650, z: 1.0}, // caveat
  {t: 56.9, x: 0, y: 19660, z: 1.05},
  {t: 57.1, x: 0, y: 22140, z: 1.0},
  {t: 61.6, x: 0, y: 22130, z: 1.05},
];
const MOVES = [4.2, 8.4, 16.2, 23.6, 31.1, 41.0, 47.6, 52.0, 57.1];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.5, src: SFX('whoosh'), vol: 0.2})),
  {t: 2.6, src: SFX('thud'), vol: 0.45},
  {t: 12.0, src: SFX('pop'), vol: 0.3},
  {t: 21.1, src: SFX('thud'), vol: 0.4},
  {t: 22.5, src: SFX('pop'), vol: 0.3},
  {t: 30.1, src: SFX('coins'), vol: 0.35},
  {t: 37.9, src: SFX('pop'), vol: 0.28},
  {t: 50.6, src: SFX('pop'), vol: 0.28},
  {t: 59.2, src: SFX('thud'), vol: 0.55},
];

export const BrokeFriends: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={31} frames={BROKE_FRIENDS_FRAMES} music={music} wide={wide} hook={{line1: 'YOUR BROKE FRIENDS', line2: "ARE WHY YOU'RE BROKE", until: 3.9}} />
);
