import React from 'react';
import {Bubble, Caption, Dust, Icon, Pawn, Pill, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "The straight-A kid pays Harvard. The car wash kid gets paid." 33 s. Script: public/vo45.
// Source: Harvard Office of Institutional Research fact book, Harvard College tuition & fees 2025-26: tuition $56,550 +
// health $1,592 + room $12,922 + board $8,268 + student services $3,534 = $82,866 (sticker price; aid not included).
// × 4 = $331,464 (at this year's price). Car wash is plain arithmetic on a stated example ("say"):
// $15 × 10 cars = $150 a Saturday; × 50 = $7,500 a year; × 4 = $30,000.
export const CARWASH_FRAMES = fr(33.0);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={15000} n={220} />

    {/* A — the two kids (0,860) */}
    <Icon name="school" x={-220} y={690} size={110} s={s} at={0.1} />
    <Spot x={-220} y={960} w={220} />
    <Pawn x={-220} y={960} h={180} look="hero" cap op={fade(s, 0.05, 0.2)} />
    <Pill x={-220} y={1060} text="PAYS" size={28} s={s} at={1.0} />
    <Icon name="car" x={220} y={690} size={110} s={s} at={1.8} />
    <Spot x={220} y={960} w={220} />
    <Pawn x={220} y={960} h={180} look="hero" op={fade(s, 0.05, 0.2)} />
    <Pill x={220} y={1060} text="GETS PAID" size={28} look="solid" s={s} at={3.0} />

    {/* B — Harvard (0,2400) */}
    <Icon name="school" x={0} y={2080} size={140} s={s} at={3.6} label="HARVARD" />
    <Stat x={0} y={2340} value="$82,866" caption="ONE YEAR · STICKER PRICE" size={130} s={s} at={5.9} />
    <Stat x={0} y={2560} value="× 4" caption="YEARS" size={90} s={s} at={7.7} />
    <Stat x={0} y={2780} value="$331,464" caption="TO GET A DEGREE" size={130} s={s} at={9.4} />

    {/* C1 — the car wash kid (0,4800) */}
    <Icon name="car" x={0} y={4470} size={150} s={s} at={11.7} />
    <Caption x={0} y={4560} text="SAY..." size={24} s={s} at={13.0} />
    <Stat x={-210} y={4740} value="$15" caption="A CAR" size={120} s={s} at={13.8} />
    <Stat x={210} y={4740} value="× 10" caption="EVERY SATURDAY" size={120} s={s} at={15.2} />
    <Stat x={0} y={5010} value="$150" caption="A SATURDAY" size={150} s={s} at={17.4} />

    {/* C2 — the years (0,7200) */}
    <Stat x={-210} y={6960} value="× 50" caption="SATURDAYS" size={110} s={s} at={18.6} />
    <Stat x={210} y={6960} value="$7,500" caption="A YEAR" size={110} s={s} at={20.0} />
    <Stat x={0} y={7260} value="$30,000" caption="4 YEARS" size={170} s={s} at={22.6} />

    {/* D — paid vs got paid (0,9600) */}
    <Spot x={-220} y={9480} w={220} />
    <Pawn x={-220} y={9480} h={170} look="hero" cap op={fade(s, 24.0, 0.2)} />
    <WordBox x={-220} y={9620} w={400} h={110} text="-$331K" size={54} s={s} at={24.8} />
    <Caption x={-220} y={9700} text="PAID TO LEARN" size={20} s={s} at={26.4} />
    <Spot x={220} y={9480} w={220} />
    <Pawn x={220} y={9480} h={170} look="hero" op={fade(s, 24.0, 0.2)} />
    <WordBox x={220} y={9620} w={400} h={110} text="+$30K" size={54} solid s={s} at={27.9} />
    <Caption x={220} y={9700} text="GOT PAID TO LEARN" size={20} s={s} at={28.8} />

    {/* E — the loop (0,12000) */}
    <Bubble x={0} y={11730} text="WHICH ONE IS THE SMART KID?" size={38} s={s} at={29.5} />
    <Spot x={-200} y={12100} w={220} />
    <Pawn x={-200} y={12100} h={180} look="hero" cap op={fade(s, 29.4, 0.2)} />
    <Spot x={200} y={12100} w={220} />
    <Pawn x={200} y={12100} h={180} look="hero" op={fade(s, 29.4, 0.2)} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 860, z: 1.0},
  {t: 3.2, x: 0, y: 870, z: 1.05},
  {t: 3.5, x: 0, y: 2430, z: 1.0},
  {t: 11.2, x: 0, y: 2440, z: 1.05},
  {t: 11.5, x: 0, y: 4740, z: 1.0},
  {t: 18.2, x: 0, y: 4750, z: 1.05},
  {t: 18.5, x: 0, y: 7110, z: 1.0},
  {t: 23.8, x: 0, y: 7120, z: 1.05},
  {t: 24.1, x: 0, y: 9560, z: 1.0},
  {t: 29.1, x: 0, y: 9570, z: 1.05},
  {t: 29.4, x: 0, y: 11980, z: 1.0},
  {t: 33.0, x: 0, y: 11990, z: 1.05},
];
const MOVES = [3.5, 11.5, 18.5, 24.1, 29.4];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 5.9, src: SFX('tick'), vol: 0.3},
  {t: 9.4, src: SFX('thud'), vol: 0.4},
  {t: 17.4, src: SFX('coins'), vol: 0.35},
  {t: 20.0, src: SFX('coins'), vol: 0.35},
  {t: 22.6, src: SFX('coins'), vol: 0.45},
  {t: 24.8, src: SFX('thud'), vol: 0.35},
  {t: 27.9, src: SFX('chime'), vol: 0.35},
  {t: 29.5, src: SFX('chime'), vol: 0.35},
];

export const CarWash: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={45} frames={CARWASH_FRAMES} music={music} wide={wide} hook={{line1: 'THE STRAIGHT-A KID PAYS', line2: 'THE CAR WASH KID GETS PAID', until: 3.3}} />
);
