import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Backdrop, C, Camera, Caption, Cross, Dust, FONT, GLOW, Ground, Icon, Pawn, Pill, Stat, clamp, fade, fadeOut, fr, pop, useSec} from './LineKit';

// V2, vertical-first with a TikTok mode (bigger framing + hook title) and a horizontal cut. Script: public/vo16.
// Source: Agarwal, Mikhed & Scholnick (2020), "Peers' Income and Financial Distress: Evidence from Lottery Winners and
// Neighboring Bankruptcies", Review of Financial Studies: in Canada, larger lottery prizes raise subsequent bankruptcies
// among the winner's close neighbors (≈2.4% per extra $1,000 won); neighbors borrow more and spend on visible goods.
export const LOTTERY_FRAMES = fr(57);

const Coin: React.FC<{x: number; y: number; op?: number; size?: number}> = ({x, y, op = 1, size = 44}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, border: `4px solid ${C.line}`, opacity: op, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size * 0.5, color: '#EDEDED', filter: GLOW}}>$</div>
);
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const World: React.FC<{s: number}> = ({s}) => {
  const jackpot = interpolate(s, [0.9, 3.4], [0, 1], {...clamp, easing: (t: number) => t * t});
  const prize = interpolate(s, [19.0, 21.6], [1000, 100000], {...clamp, easing: (t: number) => t * t});
  const richBar = 380 * interpolate(s, [7.7, 8.7], [0, 1], {...clamp, easing: (t: number) => 1 - (1 - t) ** 3});
  return (
    <>
      <Dust x0={-700} x1={700} y0={-1200} y1={18500} n={280} />

      {/* A — hook (0,0): neighbor hits the jackpot, you go bankrupt */}
      <Ground y={420} x0={-600} x1={600} s={s} at={-1} />
      <div style={{position: 'absolute', left: -2, top: 150, width: 4, height: 270, backgroundImage: 'linear-gradient(180deg, #6A6A6A 60%, transparent 60%)', backgroundSize: '4px 18px'}} />
      <Icon name="house" x={-230} y={300} size={240} s={s} at={-1} />
      <Icon name="house" x={230} y={300} size={240} s={s} at={-1} dim={s > 2.0} />
      <Pawn x={-70} y={420} h={150} look="hero" op={1} bob={s > 1.0 ? Math.abs(Math.sin(s * 7)) * 10 : 0} />
      <Pawn x={70} y={420} h={150} look={s > 2.0 ? 'ghost' : 'line'} op={1} />
      <Icon name="ticket" x={-120} y={20} size={130} s={s} at={0.85} />
      <Stat x={-350} y={-110} value={money(jackpot * 1000000)} caption="JACKPOT" size={60} s={s} at={0.9} align="left" />
      {s > 1.1 && Array.from({length: 7}, (_, i) => {
        const life = ((s - 1.1) * 0.8 + i / 7) % 1;
        return <Coin key={i} x={-330 + (i % 4) * 75} y={230 - life * 170} op={Math.sin(life * Math.PI)} size={34} />;
      })}
      <Caption x={-230} y={445} text="NEIGHBOR" s={s} at={0.3} size={26} />
      <Caption x={230} y={445} text="YOU" s={s} at={1.7} size={26} />
      <Pill x={230} y={110} text="BANKRUPT" size={36} look="solid" s={s} at={3.6} />
      <Cross x={230} y={300} size={200} s={s} at={3.8} />

      {/* B — "nothing to do with them" (0,2400) */}
      <Pill x={0} y={1920} text="NOT YOUR PROBLEM?" size={36} s={s} at={4.9} />
      <Ground y={2780} x0={-600} x1={600} s={s} at={4.4} />
      <div style={{position: 'absolute', left: -2, top: 2400, width: 4, height: 380, backgroundImage: 'linear-gradient(180deg, #6A6A6A 60%, transparent 60%)', backgroundSize: '4px 18px', opacity: fade(s, 4.6)}} />
      <div style={{position: 'absolute', left: -330, top: 2780 - richBar, width: 180, height: richBar, borderRadius: '10px 10px 0 0', background: 'linear-gradient(180deg, #FFFFFF, #BDBDBD)', filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.35))'}} />
      <Pawn x={-240} y={2780 - richBar} h={180} look="hero" op={fade(s, 4.6)} />
      <Pawn x={240} y={2780} h={180} look="line" op={fade(s, 4.7)} />
      <Caption x={-240} y={2805} text="GETS RICH" s={s} at={8.3} size={24} />
      <Caption x={240} y={2805} text="STAYS THE SAME" s={s} at={9.1} size={24} />

      {/* C — the study (0,4800) */}
      <Pill x={0} y={4250} text="ECONOMISTS" size={32} s={s} at={10.3} />
      {([['AGARWAL', -300, 11.2], ['MIKHED', 0, 13.3], ['SCHOLNICK', 300, 14.3]] as const).map(([n, x, at]) => (
        <React.Fragment key={n}>
          <Pawn x={x} y={4600} h={180} look="hero" op={fade(s, at)} />
          <Caption x={x} y={4625} text={n} s={s} at={at + 0.1} size={22} />
        </React.Fragment>
      ))}
      <Icon name="ticket" x={-170} y={4850} size={140} s={s} at={15.5} />
      <Caption x={-170} y={4930} text="LOTTERY WINNERS · CANADA" s={s} at={16.0} size={20} />
      <Icon name="house" x={170} y={4850} size={120} s={s} at={17.5} />
      <Icon name="house" x={300} y={4850} size={120} s={s} at={17.7} />
      <Caption x={235} y={4930} text="NEXT DOOR" s={s} at={18.0} size={20} />

      {/* D — bigger prize, more bankruptcies (0,7300) */}
      <div style={{opacity: fadeOut(s, 22.6)}}>
        <Stat x={0} y={6820} value={money(prize)} caption="PRIZE" size={90} s={s} at={18.9} />
      </div>
      <Ground y={7400} x0={-600} x1={600} s={s} at={18.9} />
      {[-340, -170, 0, 170, 340].map((x, i) => {
        const winner = i === 2;
        const order = [0, 1, -1, 2, 3][i];
        const broke = !winner && s > 20.4 + order * 0.35;
        return (
          <React.Fragment key={x}>
            <Icon name="house" x={x} y={7330} size={winner ? 160 : 130} s={s} at={18.9 + i * 0.05} dim={broke} />
            {broke && <Pill x={x} y={7140} text="BANKRUPT" size={16} look="ghost" s={s} at={20.4 + order * 0.35} />}
          </React.Fragment>
        );
      })}
      <Caption x={0} y={7425} text="WINNER" s={s} at={19.2} size={22} />
      <Pill x={0} y={7560} text="EVERY EXTRA $1,000 WON" size={30} look="solid" s={s} at={22.7} />
      <Stat x={0} y={7730} value={`+${(Math.round(interpolate(s, [27.4, 28.4], [0, 2.4], clamp) * 10) / 10).toFixed(1)}%`} caption="BANKRUPTCIES NEXT DOOR" size={120} s={s} at={27.3} />

      {/* E — spend on what they see (0,9800) */}
      <Icon name="coin" x={-220} y={8880} size={150} s={s} at={31.6} label="WHAT THEY HAVE" />
      <Cross x={-220} y={8880} size={170} s={s} at={32.4} />
      <Icon name="eye" x={220} y={8880} size={150} s={s} at={33.6} label="WHAT THEY SEE" />
      <Ground y={10200} x0={-600} x1={600} s={s} at={34.8} />
      <Icon name="car" x={-230} y={10120} size={260} s={s} at={36.8} />
      <Caption x={-230} y={10225} text="NEIGHBOR" s={s} at={37.0} size={22} />
      <Pawn x={150} y={10200} h={170} look="line" op={fade(s, 34.9)} />
      <Pill x={150} y={9900} text="BORROWED" size={26} look="ghost" s={s} at={35.6} />
      <Icon name="car" x={310} y={10150} size={180} s={s} at={37.3} />
      <Pill x={250} y={9790} text="TRYING TO KEEP UP" size={28} look="solid" s={s} at={39.5} />

      {/* F — why people buy (0,12300) */}
      <Pill x={0} y={11760} text="WHY MOST PEOPLE BUY" size={32} s={s} at={40.4} />
      <Icon name="box" x={-200} y={12000} size={150} s={s} at={42.6} dim={s > 43.7} label="THE PRODUCT" />
      <Cross x={-200} y={12000} size={170} s={s} at={43.7} />
      <Icon name="eye" x={200} y={12000} size={150} s={s} at={44.4} label="THE PEOPLE NEXT TO THEM" />
      <Ground y={12560} x0={-600} x1={600} s={s} at={44.6} />
      {Array.from({length: 5}, (_, i) => {
        const p = interpolate(s, [44.9 + i * 0.12, 46.6 + i * 0.12], [0, 1], clamp);
        return <Pawn key={i} x={-420 + i * 120 + p * 260} y={12560} h={150} look={i === 4 ? 'hero' : 'line'} op={fade(s, 44.7 + i * 0.08)} bob={p > 0 && p < 1 ? Math.abs(Math.sin(s * 10 + i)) * 7 : 0} />;
      })}
      <Caption x={0} y={12585} text="NOT FALLING BEHIND" s={s} at={45.2} size={24} />

      {/* G — it's a choice (0,14800) */}
      <Ground y={15050} x0={-600} x1={600} s={s} at={47.3} />
      <Pawn x={0} y={15050} h={200} look="hero" op={fade(s, 47.4)} />
      <Icon name="car" x={-280} y={14980} size={170} s={s} at={48.0} dim />
      <Cross x={-280} y={14980} size={170} s={s} at={49.6} />
      <Caption x={-280} y={15075} text="KEEP UP" s={s} at={48.4} size={22} dim />
      <Icon name="arrow" x={270} y={14980} size={170} s={s} at={50.0} />
      <Pill x={0} y={14700} text="A CHOICE" size={38} look="solid" s={s} at={50.7} />

      {/* H — closing (0,17200) */}
      <Ground y={17450} x0={-600} x1={600} s={s} at={51.2} />
      <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: fade(s, 51.4)}}>
        <line x1={260} y1={17130} x2={260} y2={17450} stroke={C.line} strokeWidth={5} />
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={262 + c * 30} y={17130 + r * 30} width={30} height={30} fill={(r + c) % 2 ? 'transparent' : '#EDEDED'} />))}
      </svg>
      <Caption x={310} y={17475} text="FINISH LINE?" s={s} at={52.6} size={22} />
      <div style={{position: 'absolute', left: interpolate(s, [51.6, 54.0], [-520, 120], {...clamp, easing: (t: number) => 1 - (1 - t) ** 2}), top: 17330}}>
        <Icon name="car" x={0} y={0} size={220} s={s} at={51.6} />
      </div>
      <Cross x={290} y={17290} size={180} s={s} at={53.7} />
      <div style={{position: 'absolute', left: 0, top: 16880, translate: '-50% -50%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.1, letterSpacing: '0.02em', color: '#F6F6F6', opacity: pop(s, 51.5), scale: `${0.92 + 0.08 * pop(s, 51.5)}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.45))'}}>
        YOUR NEIGHBOR&apos;S NEW CAR
        <br />
        IS NOT YOUR FINISH LINE.
      </div>
    </>
  );
};

const CAM = [
  {t: 0, x: 0, y: 140, z: 1.0}, // both houses
  {t: 2.2, x: 40, y: 150, z: 1.04},
  {t: 2.9, x: 120, y: 200, z: 1.08}, // you go bankrupt
  {t: 4.0, x: 120, y: 210, z: 1.1},
  {t: 4.7, x: 0, y: 2400, z: 1.0}, // not your problem
  {t: 9.8, x: 0, y: 2420, z: 1.05},
  {t: 10.5, x: 0, y: 4480, z: 1.06}, // economists
  {t: 15.0, x: 0, y: 4500, z: 1.1},
  {t: 15.7, x: 0, y: 4700, z: 1.0}, // lottery winners + next door
  {t: 18.6, x: 0, y: 4710, z: 1.04},
  {t: 19.2, x: 0, y: 7120, z: 1.0}, // prize grows, neighbors go bankrupt
  {t: 22.4, x: 0, y: 7140, z: 1.04},
  {t: 23.1, x: 0, y: 7420, z: 1.02}, // +2.4%
  {t: 29.0, x: 0, y: 7440, z: 1.06},
  {t: 29.7, x: 0, y: 9020, z: 1.08}, // have vs see
  {t: 34.5, x: 0, y: 9040, z: 1.1},
  {t: 35.2, x: 0, y: 10000, z: 1.0}, // borrowed, bigger cars
  {t: 40.0, x: 0, y: 10010, z: 1.05},
  {t: 40.7, x: 0, y: 12160, z: 1.0}, // why people buy
  {t: 47.0, x: 0, y: 12180, z: 1.05},
  {t: 47.7, x: 0, y: 14860, z: 1.06}, // a choice
  {t: 51.0, x: 0, y: 14870, z: 1.1},
  {t: 51.6, x: 0, y: 17150, z: 1.0},
  {t: 57, x: 0, y: 17140, z: 1.06},
];
type Cue = {t: number; src: string; vol?: number};
const SFX = (n: string) => `sfx-soft/${n}.wav`;
const MOVES = [2.9, 4.7, 10.5, 15.7, 19.2, 23.1, 29.7, 35.2, 40.7, 47.7, 51.6];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.55, src: SFX('whoosh'), vol: 0.2})),
  {t: 1.0, src: SFX('coins'), vol: 0.32},
  {t: 3.7, src: SFX('thud'), vol: 0.45},
  {t: 20.5, src: SFX('tick'), vol: 0.3},
  {t: 28.2, src: SFX('thud'), vol: 0.42},
  {t: 37.3, src: SFX('pop'), vol: 0.3},
  {t: 50.7, src: SFX('chime'), vol: 0.25},
  {t: 53.7, src: SFX('thud'), vol: 0.55},
];

const HookTitle: React.FC<{t: number}> = ({t}) => {
  const p = pop(t, 0.05);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 285, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 54, lineHeight: 1.08, color: '#FFFFFF', opacity: Math.min(1, p * 1.5) * fadeOut(t, 4.15, 0.3), scale: `${0.94 + 0.06 * p}`, filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.35)) drop-shadow(0 4px 0 rgba(0,0,0,0.9))'}}>
      YOUR NEIGHBOR WINS THE LOTTERY
      <br />
      <span style={{display: 'inline-block', marginTop: 10, background: '#F4F4F4', color: '#000', padding: '4px 18px', borderRadius: 10}}>YOU GO BANKRUPT</span>
    </div>
  );
};

export const Lottery: React.FC<{music?: 'loud' | 'none'; wide?: boolean; tiktok?: boolean}> = ({music = 'loud', wide = false, tiktok = true}) => {
  const s = useSec();
  let cam = CAM;
  if (wide) cam = cam.map((k) => ({...k, y: k.y - 75, z: 1 + (k.z - 1) * 0.35}));
  // TikTok safe band: 14%..65% of the height (below the For You bar, above the caption). Gentler push-ins.
  else if (tiktok) cam = cam.map((k, i) => ({...k, x: k.x * 0.4, y: k.y + (i < 4 ? -110 : 0), z: 1 + (k.z - 1) * 0.5}));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('vo16/voiceover.wav')} />
      {music === 'loud' && <Audio src={staticFile('music/song-bed-16-loud.wav')} volume={0.55} />}
      {CUES.map((c, i) => (
        <Sequence key={i} from={fr(c.t)} layout="none">
          <Audio src={staticFile(c.src)} volume={c.vol ?? 1} />
        </Sequence>
      ))}
      <AbsoluteFill style={{opacity: fadeOut(s, 56.1, 0.9)}}>
        <Backdrop dots={false} />
        <Camera keys={cam} cy={wide ? 0.5 : tiktok ? 0.415 : 0.38} fit={wide ? 0.78 : tiktok ? 0.95 : 0.92} grid={false}>
          <World s={s} />
        </Camera>
        {tiktok && !wide && <HookTitle t={s} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
