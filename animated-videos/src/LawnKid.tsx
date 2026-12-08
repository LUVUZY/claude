import React from 'react';
import {Bubble, Caption, Dust, Icon, Pawn, Pill, Ring, Spot, Stat, WordBox, fade, fr} from './LineKit';
import {Cue, SFX, TikTokReel} from './TikTokReel';

// "The lawn kid vs the straight-A kid." 33 s. Script: public/vo40. Character-story format (the account's best
// follower-driver, Dec 2026 analytics).
// Fact: Harvard Gazette (Oct 2025), Class of 2029: 47,893 applications, 2,003 admitted (4.2%).
// Plain arithmetic on a stated example: $40 × 10 lawns = $400 a week; × 12 summer weeks = $4,800.
export const LAWNKID_FRAMES = fr(33.0);

// The two kids side by side with their labels.
const Kids: React.FC<{y: number; s: number; at: number; tags?: [number, number]; hi?: 'a' | 'b'}> = ({y, s, at, tags, hi}) => (
  <>
    <Spot x={-230} y={y} w={230} op={hi === 'b' ? 0.3 : 1} />
    <Spot x={230} y={y} w={230} op={hi === 'a' ? 0.3 : 1} />
    <Pawn x={-230} y={y} h={180} look={hi === 'a' ? 'hero' : 'line'} op={fade(s, at, 0.2) * (hi === 'b' ? 0.4 : 1)} />
    <Pawn x={230} y={y} h={180} look={hi === 'b' ? 'hero' : 'line'} op={fade(s, at + 0.1, 0.2) * (hi === 'a' ? 0.4 : 1)} />
    {tags && <Pill x={-230} y={y + 110} text="STRAIGHT A'S" size={28} s={s} at={tags[0]} />}
    {tags && <Pill x={230} y={y + 110} text="MOWS LAWNS" size={28} s={s} at={tags[1]} />}
  </>
);

const World: React.FC<{s: number}> = ({s}) => (
  <>
    <Dust x0={-700} x1={700} y0={-1200} y1={16000} n={240} />

    {/* A — two kids, same school (0,760) */}
    <Icon name="school" x={0} y={560} size={130} s={s} at={0.2} />
    <Caption x={0} y={660} text="SAME SCHOOL" size={24} s={s} at={1.0} />
    <Kids y={900} s={s} at={0.2} tags={[2.1, 3.6]} />

    {/* B — Harvard (0,2400) */}
    <Kids y={2150} s={s} at={5.0} hi="a" />
    <Pill x={-230} y={2260} text="APPLIES TO HARVARD" size={26} look="solid" s={s} at={5.6} />
    <Stat x={0} y={2470} value="47,893" caption="APPLIED" size={110} s={s} at={7.3} />
    <Ring x={0} y={2730} r={85} pct={4.2} d={0.8} s={s} at={9.5} label="GOT IN" />
    <Caption x={0} y={2855} text="HARVARD CLASS OF 2029" size={20} s={s} at={9.8} />

    {/* C — one summer week (0,4800) */}
    <Kids y={4500} s={s} at={10.9} hi="b" />
    <Stat x={0} y={4720} value="$40" caption="PER LAWN" size={110} s={s} at={11.9} />
    <Pill x={0} y={4880} text="× 10 LAWNS A WEEK" size={30} s={s} at={13.3} />
    <Stat x={0} y={5060} value="$400" caption="A WEEK" size={130} s={s} at={14.7} />

    {/* D — one summer (0,7200) */}
    <Pill x={0} y={6930} text="× 12 WEEKS OF SUMMER" size={30} s={s} at={16.2} />
    <Stat x={0} y={7150} value="$4,800" caption="ONE SUMMER" size={150} s={s} at={17.5} />
    <Pill x={0} y={7380} text="AT 16" size={34} look="solid" s={s} at={19.0} />

    {/* E — what each one learned (0,9700) */}
    <Kids y={9440} s={s} at={20.6} />
    <WordBox x={-230} y={9600} w={400} h={110} text="PASS TESTS" size={40} s={s} at={21.8} />
    <WordBox x={230} y={9600} w={400} h={110} text="FIND CUSTOMERS" size={36} solid s={s} at={24.1} />

    {/* F — grades vs pay (0,12200) */}
    <Pill x={0} y={11930} text="SCHOOL GRADES YOU FOR" size={28} s={s} at={25.1} />
    <WordBox x={0} y={12080} w={480} h={110} text="ANSWERS" size={50} s={s} at={26.5} />
    <Pill x={0} y={12240} text="BUSINESS PAYS YOU FOR" size={28} s={s} at={27.5} />
    <WordBox x={0} y={12390} w={640} h={120} text="SOLVING PROBLEMS" size={50} solid s={s} at={28.6} />

    {/* G — the loop (0,14700) */}
    <Bubble x={0} y={14470} text="WHICH KID WOULD YOU BET ON?" size={38} s={s} at={29.6} />
    <Kids y={14800} s={s} at={29.8} tags={[30.2, 30.4]} />
  </>
);

const CAM = [
  {t: 0, x: 0, y: 760, z: 1.0},
  {t: 2.5, x: 0, y: 770, z: 1.04},
  {t: 4.4, x: 0, y: 770, z: 1.04},
  {t: 4.7, x: 0, y: 780, z: 1.05},
  {t: 5.0, x: 0, y: 2420, z: 1.0},
  {t: 10.6, x: 0, y: 2430, z: 1.05},
  {t: 10.9, x: 0, y: 4720, z: 1.0},
  {t: 15.9, x: 0, y: 4730, z: 1.05},
  {t: 16.2, x: 0, y: 7200, z: 1.0},
  {t: 20.3, x: 0, y: 7210, z: 1.05},
  {t: 20.6, x: 0, y: 9560, z: 1.0},
  {t: 24.8, x: 0, y: 9570, z: 1.05},
  {t: 25.1, x: 0, y: 12200, z: 1.0},
  {t: 29.2, x: 0, y: 12210, z: 1.05},
  {t: 29.5, x: 0, y: 14680, z: 1.0},
  {t: 33.0, x: 0, y: 14690, z: 1.05},
];
const MOVES = [5.0, 10.9, 16.2, 20.6, 25.1, 29.5];
const CUES: Cue[] = [
  ...MOVES.map((t) => ({t: t - 0.45, src: SFX('whoosh'), vol: 0.22})),
  {t: 0.05, src: SFX('thud'), vol: 0.35},
  {t: 2.1, src: SFX('pop'), vol: 0.3},
  {t: 3.6, src: SFX('pop'), vol: 0.3},
  {t: 9.5, src: SFX('thud'), vol: 0.45},
  {t: 11.9, src: SFX('coins'), vol: 0.3},
  {t: 14.7, src: SFX('coins'), vol: 0.35},
  {t: 17.5, src: SFX('coins'), vol: 0.45},
  {t: 24.1, src: SFX('chime'), vol: 0.35},
  {t: 28.6, src: SFX('chime'), vol: 0.35},
];

export const LawnKid: React.FC<{music?: 'loud' | 'none'; wide?: boolean}> = ({music = 'loud', wide = false}) => (
  <TikTokReel World={World} cam={CAM} cues={CUES} vo={40} frames={LAWNKID_FRAMES} music={music} wide={wide} hook={{line1: 'THE LAWN KID VS', line2: 'THE STRAIGHT-A KID', until: 4.6}} />
);
