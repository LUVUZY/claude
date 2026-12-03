import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {FPS, fr, useSec} from './LineKit';
import {loadFont} from '@remotion/fonts';
import './brand';

loadFont({family: 'RobotoMono', url: staticFile('fonts/RobotoMono.woff2'), weight: '100 700'});

// Shared pieces for the product-reel styles (V3.1 Trust Meter, Group Chat, Case File).
// The stage is a 1080x1920 TikTok canvas; key content stays in the safe band (y 270..1250).
// Wide renders show the band centred in 1920x1080 (stage shifted up 220 px).
export const SANS = 'Inter, sans-serif';
export const SERIF = 'Fraunces, serif';
export const MONO = 'RobotoMono, monospace';
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const snap = (s: number, at: number, damping = 12) => (s < at ? 0 : spring({frame: fr(s - at), fps: FPS, config: {damping, mass: 0.45, stiffness: 210}}));
export const lin = (s: number, a: number, b: number) => interpolate(s, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
export const gone = (s: number, at: number, d = 0.25) => 1 - interpolate(s, [at, at + d], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
export const between = (s: number, a: number, b: number) => s >= a && s < b;

// Camera: keys {t, x, y, z}. Holds, then glides (cubic) over `glide` seconds into each key.
export type Key = {t: number; x: number; y: number; z: number; glide?: number};
export const camAt = (keys: Key[], s: number) => {
  let cur = keys[0];
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    const g = k.glide ?? 0.45;
    if (s >= k.t) cur = k;
    else if (s > k.t - g) {
      const u = Easing.inOut(Easing.cubic)((s - (k.t - g)) / g);
      return {x: cur.x + (k.x - cur.x) * u, y: cur.y + (k.y - cur.y) * u, z: cur.z + (k.z - cur.z) * u, v: Math.hypot(k.x - cur.x, k.y - cur.y) / g};
    } else break;
  }
  return {x: cur.x, y: cur.y, z: cur.z, v: 0};
};

// Screen shake: sum of decaying shakes at hit times.
export const shakeAt = (s: number, hits: number[], amp = 14) =>
  hits.reduce((a, h) => a + (s > h && s < h + 0.32 ? Math.sin((s - h) * 95) * amp * (1 - (s - h) / 0.32) : 0), 0);

export type Cue = {t: number; src: string; vol?: number};

export const ProductReel: React.FC<{
  World: React.FC<{s: number}>;
  vo: number;
  end: number;
  cues: Cue[];
  bg: string;
  overlay?: React.ReactNode;
  music?: 'loud' | 'none';
  wide?: boolean;
  musicVol?: number;
}> = ({World, vo, end, cues, bg, overlay, music = 'loud', wide = false, musicVol = 0.5}) => {
  const s = useSec();
  const {width} = useVideoConfig();
  const stage = wide ? {left: (width - 1080) / 2, top: -220} : {left: 0, top: 0};
  const endFade = interpolate(s, [end - 0.5, end], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <Audio src={staticFile(`vo${vo}/voiceover.wav`)} />
      {music === 'loud' && <Audio src={staticFile(`music/song-bed-${vo}-loud.wav`)} volume={musicVol} />}
      {cues.map((c, i) => (
        <Sequence key={i} from={fr(c.t)} layout="none">
          <Audio src={staticFile(c.src)} volume={c.vol ?? 1} />
        </Sequence>
      ))}
      <AbsoluteFill style={{opacity: endFade}}>
        <div style={{position: 'absolute', width: 1080, height: 1920, ...stage}}>
          <World s={s} />
        </div>
      </AbsoluteFill>
      {overlay}
    </AbsoluteFill>
  );
};

export const SFXP = (n: string) => `sfx-soft/${n}.wav`;
