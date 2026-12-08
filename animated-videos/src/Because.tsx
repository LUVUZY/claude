import React from 'react';
import {interpolate} from 'remotion';
import {Bubble, Caption, Crowd, Cross, Dust, FONT, Icon, Pawn, Pill, Ring, Spot, WordBox, clamp, fade, fr, pop} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "One word got 94% to say yes." 37 s. Script: public/vo38.
// Source: Langer, Blank & Chanowitz (1978), J. Personality and Social Psychology, "The mindlessness of ostensibly
// thoughtful action". Someone asked to cut ahead at a copy machine (small request, 5 pages):
// no reason 60% complied; "because I'm in a rush" 94%; "because I have to make copies" 93%.
export const BECAUSE_FRAMES = fr(37.0);

const Big: React.FC<{y: number; s: number; at: number; size: number; children: React.ReactNode}> = ({y, s, at, size, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, translate: '-50% -50%', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: size, color: '#F6F6F6', opacity: pop(s, at), scale: `${0.85 + 0.15 * pop(s, at)}`, filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.45))'}}>{children}</div>
);

// The copy-machine line: the copier on the left, a queue of people, someone stepping to the front.
const Line: React.FC<{y: number; s: number; at: number; cutAt: number}> = ({y, s, at, cutAt}) => {
  const p = interpolate(s, [cutAt, cutAt + 0.9], [0, 1], clamp);
  return (
    <>
      <Icon name="doc" x={-330} y={y - 70} size={150} s={s} at={at} />
      <Caption x={-330} y={y + 40} text="COPIER" size={22} s={s} at={at} />
      <Crowd x={-70} y={y} n={4} gap={105} h={120} s={s} at={at + 0.2} />
      <Spot x={-180 + (1 - p) * 520} y={y} w={180} op={fade(s, cutAt, 0.3)} />
      <Pawn x={-180 + (1 - p) * 520} y={y} h={130} look="hero" op={fade(s, cutAt, 0.3)} bob={p > 0 && p < 1 ? Math.abs(Math.sin(p * Math.PI * 4)) * 8 : 0} />
    </>
  );
};

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={13500} n={200} />

    {/* A — the bet (0,700) */}
    <Big y={600} s={s} at={0.3} size={150}>"BECAUSE"</Big>
    <Ring x={0} y={850} r={100} pct={94} s={s} at={1.4} label="SAID YES" />

    {/* B — 1978, the copier, no reason (0,2400) */}
    <Pill x={0} y={1990} text="1978 · A BUSY COPY MACHINE" size={30} s={s} at={3.2} />
    <Line y={2240} s={s} at={3.6} cutAt={4.9} />
    <Pill x={0} y={2390} text="NO REASON" size={30} look="ghost" s={s} at={7.5} />
    <Bubble x={0} y={2530} text="CAN I USE THE MACHINE?" size={36} s={s} at={9.0} />
    <Ring x={0} y={2765} r={95} pct={60} s={s} at={10.8} label="SAID YES" />

    {/* C — a real reason (0,4800) */}
    <Pill x={0} y={4440} text="+ A REASON" size={32} look="solid" s={s} at={12.8} />
    <Bubble x={0} y={4640} text="BECAUSE I'M IN A RUSH" size={40} s={s} at={14.2} />
    <Ring x={0} y={4950} r={120} pct={94} s={s} at={15.7} label="SAID YES" />

    {/* D — the twist: a reason that says nothing (0,7200) */}
    <Pill x={0} y={6900} text="THE TWIST" size={32} s={s} at={17.8} />
    <Caption x={0} y={6990} text="A REASON THAT SAYS NOTHING" size={26} s={s} at={18.9} />
    <Bubble x={0} y={7130} text="BECAUSE I HAVE TO MAKE COPIES" size={36} s={s} at={21.0} />
    <Crowd x={-210} y={7330} n={5} gap={105} h={110} s={s} at={22.9} />
    <Pill x={0} y={7410} text="SO DID EVERYONE THERE" size={26} look="ghost" s={s} at={23.4} />
    <Ring x={0} y={7625} r={105} pct={93} s={s} at={26.1} label="STILL SAID YES" />

    {/* E — the lesson (0,9700) */}
    <Big y={9420} s={s} at={28.3} size={130}>"BECAUSE"</Big>
    <Pill x={0} y={9560} text="DID THE WORK" size={32} look="solid" s={s} at={29.1} />
    <WordBox x={0} y={9740} w={600} h={120} text="WHAT TO DO" size={52} s={s} at={30.3} />
    <Cross x={0} y={9740} size={220} s={s} at={31.6} />
    <WordBox x={0} y={9910} w={380} h={130} text="WHY" size={64} solid s={s} at={32.6} />
    <Caption x={0} y={10030} text="EVEN A SMALL ONE" size={26} s={s} at={33.8} />

    {/* F — the loop (0,12200) */}
    <Bubble x={0} y={12000} text="WHAT'S YOUR BECAUSE?" size={44} s={s} at={34.5} />
    <Big y={12230} s={s} at={35.6} size={150}>"BECAUSE"</Big>
  </>
);

const CAM = [
  {t: 0, x: 0, y: 760, z: 1.0},
  {t: 2.8, x: 0, y: 770, z: 1.05},
  {t: 3.1, x: 0, y: 2390, z: 1.0},
  {t: 12.3, x: 0, y: 2400, z: 1.05},
  {t: 12.6, x: 0, y: 4700, z: 1.0},
  {t: 17.4, x: 0, y: 4710, z: 1.05},
  {t: 17.7, x: 0, y: 7290, z: 1.0},
  {t: 27.6, x: 0, y: 7310, z: 1.05},
  {t: 27.9, x: 0, y: 9720, z: 1.0},
  {t: 34.1, x: 0, y: 9730, z: 1.05},
  {t: 34.4, x: 0, y: 12130, z: 1.0},
  {t: 37.0, x: 0, y: 12140, z: 1.05},
];
const MOVES = [3.1, 12.6, 17.7, 27.9, 34.4];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.1, src: SFX('riser'), vol: 0.3},
  {t: 4.9, src: SFX('pop'), vol: 0.3},
  {t: 10.8, src: SFX('tick'), vol: 0.3},
  {t: 15.7, src: SFX('chime'), vol: 0.35},
  {t: 21.0, src: SFX('pop'), vol: 0.3},
  {t: 26.1, src: SFX('thud'), vol: 0.45},
  {t: 31.6, src: SFX('thud'), vol: 0.4},
  {t: 32.6, src: SFX('chime'), vol: 0.35},
];

export const Because: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={38} frames={BECAUSE_FRAMES} music={music} wide={wide} hook={{line1: 'ONE WORD GOT', line2: '94% TO SAY YES', until: 3.0}} />
);
