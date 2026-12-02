import React from 'react';
import {interpolate} from 'remotion';
import {Bubble, C, Caption, Cross, Dust, FONT, Ground, Icon, Pawn, Pill, Spot, Stat, Trend, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "13 years of school, zero classes on money". Script: public/vo22.
// Sources: Lusardi & Mitchell's "Big Three" financial-literacy questions (interest, inflation, risk diversification);
// roughly one in three US adults answers all three correctly (29–34% depending on survey year).
// Brown, Grigsby, van der Klaauw, Wen & Zafar, "Financial Education and the Debt Behavior of the Young"
// (Federal Reserve Bank of New York staff report; Review of Financial Studies 2016): state-mandated personal finance
// education raised young people's credit scores and lowered delinquency.
// Compound math: $200/month at 7%/yr compounded monthly: age 18→65 = $877,286; age 28→65 = $419,309.
export const SCHOOL_MONEY_FRAMES = fr(59);

const fv = (age: number, start: number) => {
  const r = 0.07 / 12;
  const n = Math.max(0, (age - start) * 12);
  return (200 * ((1 + r) ** n - 1)) / r;
};
const CW = 760; // chart width (age 18..65)
const CH = 470; // chart height for $877K
const curve = (start: number): [number, number][] =>
  Array.from({length: 48}, (_, i) => 18 + i)
    .filter((a) => a >= start)
    .map((a) => [((a - 18) / 47) * CW, -(fv(a, start) / 877286) * CH]);

const money = (v: number) => `$${Math.round(v / 1000)}K`;

const World: React.FC<{s: number}> = ({s}) => {
  const years = Math.round(interpolate(s, [0.4, 1.0], [0, 13], clamp));
  const early = interpolate(s, [28.4, 31.9], [0, 877286], clamp);
  const late = interpolate(s, [28.4, 35.0], [0, 419309], clamp);
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={21000} n={300} />

      {/* A — hook: 13 years of school, zero money classes */}
      <Ground y={480} x0={-600} x1={600} s={s} at={-1} />
      <Spot x={-220} y={480} op={1} w={300} />
      <Pawn x={-220} y={480} h={220} look="hero" cap op={1} />
      <Icon name="school" x={-380} y={150} size={110} s={s} at={-1} />
      <Stat x={190} y={250} value={`${years}`} caption="YEARS IN SCHOOL" size={130} s={s} at={-1} />
      <div style={{position: 'absolute', left: 190 - 13 * 13, top: 385, display: 'flex', gap: 8}}>
        {Array.from({length: 13}, (_, i) => (
          <div key={i} style={{width: 18, height: 18, borderRadius: 9, border: `3px solid ${C.line}`, background: i < years ? '#F2F2F2' : 'transparent'}} />
        ))}
      </div>
      <Icon name="coin" x={190} y={455} size={80} s={s} at={4.2} dim />
      <Cross x={190} y={455} size={90} s={s} at={4.4} />

      {/* B — "you'll figure it out" (0,2400) */}
      <Pill x={0} y={2000} text="MOST PEOPLE" size={34} s={s} at={5.3} />
      <Ground y={2720} x0={-600} x1={600} s={s} at={5.0} />
      <Pawn x={-160} y={2720} h={210} look="line" cap op={fade(s, 5.2)} />
      <Bubble x={110} y={2430} text="I'LL FIGURE IT OUT" size={30} s={s} at={7.1} />
      <Pill x={130} y={2600} text="AS AN ADULT" size={24} look="ghost" s={s} at={8.5} />

      {/* C — Lusardi & Mitchell's three questions (0,4800) */}
      <Pill x={0} y={4300} text="ECONOMISTS LUSARDI & MITCHELL" size={26} s={s} at={10.7} />
      <Icon name="doc" x={0} y={4560} size={150} s={s} at={13.6} label="3 BASIC MONEY QUESTIONS" />
      <WordBox x={-290} y={4880} w={260} h={100} text="INTEREST" size={28} s={s} at={15.5} />
      <WordBox x={0} y={4880} w={260} h={100} text="INFLATION" size={28} s={s} at={16.2} />
      <WordBox x={290} y={4880} w={260} h={100} text="RISK" size={28} s={s} at={17.1} />

      {/* D — one in three gets all three right (0,7200) */}
      <Stat x={0} y={6960} value="1 IN 3" caption="ADULTS GET ALL 3 RIGHT" size={130} s={s} at={18.1} />
      <Ground y={7460} x0={-600} x1={600} s={s} at={17.9} />
      <Spot x={0} y={7460} op={fade(s, 19.9)} w={260} />
      {[-250, 0, 250].map((x, i) => (
        <Pawn key={x} x={x} y={7460} h={190} look={s > 19.9 && i !== 1 ? 'ghost' : i === 1 && s > 19.9 ? 'hero' : 'line'} op={fade(s, 18.2 + i * 0.12)} />
      ))}

      {/* E — two 18-year-olds, compound growth (0,9750) */}
      <Pawn x={-250} y={9420} h={170} look="hero" op={fade(s, 21.0)} />
      <Caption x={-250} y={9445} text="STARTS AT 18" s={s} at={21.6} size={20} />
      <Pawn x={250} y={9420} h={170} look="line" op={fade(s, 21.2)} />
      <Caption x={250} y={9445} text="WAITS TILL 28" s={s} at={26.4} size={20} />
      <Icon name="coin" x={0} y={9300} size={90} s={s} at={23.3} label="$200 / MONTH" />
      <Ground y={10150} x0={-420} x1={420} s={s} at={27.3} />
      <Pill x={-230} y={9640} text="7% A YEAR" size={22} look="ghost" s={s} at={28.3} />
      <Trend x={-380} y={10150} pts={curve(18)} s={s} at={28.4} d={3.5} />
      <Trend x={-380} y={10150} pts={curve(28)} s={s} at={28.4 + 1.0} d={5.6} dim />
      <Stat x={385} y={9600} value={money(early)} size={56} s={s} at={28.6} align="right" />
      <Stat x={385} y={10040} value={money(late)} size={46} s={s} at={29.6} align="right" dim={s < 34.4} />
      <Caption x={-380} y={10190} text="18" s={s} at={27.5} size={20} />
      <Caption x={-218} y={10190} text="28" s={s} at={27.5} size={20} />
      <Caption x={380} y={10190} text="65" s={s} at={27.5} size={20} />

      {/* F — the cost of waiting (0,12200) */}
      <Icon name="hourglass" x={0} y={11900} size={150} s={s} at={36.6} label="10 YEARS OF WAITING" />
      <Stat x={0} y={12260} value="$400K+" caption="WHAT IT COST" size={140} s={s} at={38.5} />

      {/* G — mandatory classes work (0,14700) */}
      <Pill x={0} y={14280} text="NEW YORK FED RESEARCHERS" size={26} s={s} at={45.0} />
      <Icon name="school" x={-240} y={14560} size={160} s={s} at={42.1} label="MONEY CLASS REQUIRED" />
      <Icon name="arrow" x={0} y={14560} size={90} s={s} at={46.1} />
      <Icon name="chart" x={240} y={14560} size={160} s={s} at={47.6} label="BETTER CREDIT" />
      <Pill x={0} y={14840} text="FEWER MISSED PAYMENTS" size={26} look="solid" s={s} at={48.7} />

      {/* H — caveat (0,17200) */}
      <WordBox x={-210} y={17180} w={300} h={110} text="ONE CLASS" size={30} s={s} at={50.8} />
      <div style={{position: 'absolute', left: 0, top: 17180, translate: '-50% -50%', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: '#BDBDBD', opacity: fade(s, 51.3)}}>=</div>
      <Icon name="coin" x={210} y={17180} size={150} s={s} at={51.4} dim={s > 52.1} label="RICH" />
      <Cross x={210} y={17180} size={160} s={s} at={52.1} />

      {/* I — closing (0,19650) */}
      <div style={{position: 'absolute', left: 0, top: 19420, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.14, letterSpacing: '0.02em', color: '#F6F6F6', filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        <span style={{opacity: pop(s, 52.9)}}>SCHOOL TAUGHT YOU<br />TO EARN IT.</span>
        <br />
        <span style={{display: 'inline-block', marginTop: 26, opacity: pop(s, 54.7)}}>NOBODY TAUGHT YOU<br />TO KEEP IT.</span>
      </div>
      <Ground y={19900} x0={-600} x1={600} s={s} at={52.7} />
      <Pawn x={-130} y={19900} h={190} look="hero" op={fade(s, 52.8)} />
      <Icon name="coin" x={140} y={19790} size={100} s={s} at={56.0} />
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 300, z: 1.04},
  {t: 2.0, x: 60, y: 290, z: 1.06},
  {t: 3.9, x: 80, y: 280, z: 1.1}, // zero money classes
  {t: 4.5, x: 70, y: 280, z: 1.12},
  {t: 5.1, x: 0, y: 2380, z: 1.0}, // you'll figure it out
  {t: 9.9, x: 0, y: 2390, z: 1.05},
  {t: 10.5, x: 0, y: 4620, z: 1.0}, // three questions
  {t: 17.3, x: 0, y: 4640, z: 1.04},
  {t: 17.9, x: 0, y: 7200, z: 1.04}, // one in three
  {t: 20.5, x: 0, y: 7210, z: 1.07},
  {t: 21.0, x: 0, y: 9760, z: 1.0}, // two 18-year-olds + chart
  {t: 36.0, x: 0, y: 9780, z: 1.03},
  {t: 36.5, x: 0, y: 12120, z: 1.04}, // cost of waiting
  {t: 40.0, x: 0, y: 12130, z: 1.08},
  {t: 40.6, x: 0, y: 14590, z: 1.0}, // mandatory classes
  {t: 49.8, x: 0, y: 14610, z: 1.04},
  {t: 50.4, x: 0, y: 17200, z: 1.06}, // caveat
  {t: 52.3, x: 0, y: 17200, z: 1.09},
  {t: 52.8, x: 0, y: 19650, z: 1.0},
  {t: 59, x: 0, y: 19640, z: 1.05},
];
const MOVES = [5.1, 10.5, 17.9, 21.0, 36.5, 40.6, 50.4, 52.8];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 0.9, src: SFX('tick'), vol: 0.3},
  {t: 4.4, src: SFX('thud'), vol: 0.45},
  {t: 19.9, src: SFX('pop'), vol: 0.3},
  {t: 31.9, src: SFX('chime'), vol: 0.25},
  {t: 38.5, src: SFX('thud'), vol: 0.42},
  {t: 48.7, src: SFX('pop'), vol: 0.3},
  {t: 52.1, src: SFX('tick'), vol: 0.3},
  {t: 54.7, src: SFX('thud'), vol: 0.55},
];

export const SchoolMoney: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={22} frames={SCHOOL_MONEY_FRAMES} music={music} wide={wide} hook={{line1: '13 YEARS OF SCHOOL', line2: 'ZERO CLASSES ON MONEY', until: 5.0}} />
);
