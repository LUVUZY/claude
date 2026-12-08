import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Backdrop, Camera, CamKey, FONT, fadeOut, fr, useSec} from './LineKit';

// Shared shell for V2 reels: TikTok vertical (safe band 14%..65%, hook title under the For You bar) or horizontal,
// with the louder song bed or no song. Each video only supplies its World, camera keys, sound cues and hook title.
export type Cue = {t: number; src: string; vol?: number};
export const SFX = (n: string) => `sfx-soft/${n}.wav`;

// Hook title. Analytics (Dec 2026): most viewers left at 0:01 when the opening frame was dark with small text, so the
// hook is big and fully visible on frame 0 (no fade-in), then gets a small punch and a slow push-in.
export const HookTitle: React.FC<{t: number; line1: string; line2: string; until: number}> = ({t, line1, line2, until}) => {
  const n = Math.max(line1.length, line2.length + 1.2);
  const size = Math.min(100, Math.floor(1000 / (n * 0.64)));
  const punch = 1 + 0.05 * Math.max(0, 1 - t / 0.25) + 0.03 * Math.min(1, t / until);
  return (
    <div style={{position: 'absolute', left: 20, right: 20, top: 290, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.06, letterSpacing: '-0.01em', color: '#FFFFFF', opacity: fadeOut(t, until, 0.3), scale: `${punch}`, filter: 'drop-shadow(0 0 26px rgba(255,255,255,0.4)) drop-shadow(0 5px 0 rgba(0,0,0,0.9))'}}>
      {line1}
      <br />
      <span style={{display: 'inline-block', marginTop: 12, background: '#F4F4F4', color: '#000', padding: '4px 22px', borderRadius: 12}}>{line2}</span>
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
    : cam.map((k, i) => ({...k, x: k.x * 0.4, y: k.y + (i < hookKeys && k.t <= hook.until + 0.1 ? -190 : 0), z: 1 + ((k.z ?? 1) - 1) * 0.5}));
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
          {/* the opening scene is already on screen at frame 0: world time starts at 0.8 s and catches up by 1 s */}
          <World s={s < 1 ? 0.8 + s * 0.2 : s} />
        </Camera>
        {!wide && <HookTitle t={s} {...hook} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
