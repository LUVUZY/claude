import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Backdrop, Camera, CamKey, FONT, fadeOut, fr, pop, useSec} from './LineKit';

// Shared shell for V2 reels: TikTok vertical (safe band 14%..65%, hook title under the For You bar) or horizontal,
// with the louder song bed or no song. Each video only supplies its World, camera keys, sound cues and hook title.
export type Cue = {t: number; src: string; vol?: number};
export const SFX = (n: string) => `sfx-soft/${n}.wav`;

export const HookTitle: React.FC<{t: number; line1: string; line2: string; until: number}> = ({t, line1, line2, until}) => {
  const p = pop(t, 0.05);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 285, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 54, lineHeight: 1.08, color: '#FFFFFF', opacity: Math.min(1, p * 1.5) * fadeOut(t, until, 0.3), scale: `${0.94 + 0.06 * p}`, filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.35)) drop-shadow(0 4px 0 rgba(0,0,0,0.9))'}}>
      {line1}
      <br />
      <span style={{display: 'inline-block', marginTop: 10, background: '#F4F4F4', color: '#000', padding: '4px 18px', borderRadius: 10}}>{line2}</span>
    </div>
  );
};

export const TikTokReel: React.FC<{
  World: React.FC<{s: number}>;
  cam: CamKey[];
  cues: Cue[];
  vo: number;
  frames: number;
  hook: {line1: string; line2: string; until: number};
  hookKeys?: number; // how many opening camera keys belong to the hook (shifted down under the title)
  music?: 'loud' | 'none';
  wide?: boolean;
}> = ({World, cam, cues, vo, frames, hook, hookKeys = 4, music = 'loud', wide = false}) => {
  const s = useSec();
  const keys = wide
    ? cam.map((k) => ({...k, y: k.y - 75, z: 1 + ((k.z ?? 1) - 1) * 0.35}))
    : cam.map((k, i) => ({...k, x: k.x * 0.4, y: k.y + (i < hookKeys ? -110 : 0), z: 1 + ((k.z ?? 1) - 1) * 0.5}));
  const end = frames / 30;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile(`vo${vo}/voiceover.wav`)} />
      {music === 'loud' && <Audio src={staticFile(`music/song-bed-${vo}-loud.wav`)} volume={0.55} />}
      {cues.map((c, i) => (
        <Sequence key={i} from={fr(c.t)} layout="none">
          <Audio src={staticFile(c.src)} volume={c.vol ?? 1} />
        </Sequence>
      ))}
      <AbsoluteFill style={{opacity: fadeOut(s, end - 0.9, 0.9)}}>
        <Backdrop dots={false} />
        <Camera keys={keys} cy={wide ? 0.5 : 0.415} fit={wide ? 0.78 : 0.95} grid={false}>
          <World s={s} />
        </Camera>
        {!wide && <HookTitle t={s} {...hook} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
