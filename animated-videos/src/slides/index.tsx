import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Slide, SlideView} from '../Slideshow';
import {DECK01} from './deck01';
import {DECK02} from './deck02';
import {DECK03} from './deck03';
import {DECK04} from './deck04';
import {DECK05} from './deck05';
import {DECK06} from './deck06';
import {DECK07} from './deck07';
import {DECK08} from './deck08';
import {DECK09} from './deck09';
import {DECK10} from './deck10';
import {DECK11} from './deck11';
import {DECK12} from './deck12';
import {DECK13} from './deck13';
import {DECK14} from './deck14';
import {HOOKS} from './hooks';

export const DECKS: Record<string, Slide[]> = {deck01: DECK01, deck02: DECK02, deck03: DECK03, deck04: DECK04, deck05: DECK05, deck06: DECK06, deck07: DECK07, deck08: DECK08, deck09: DECK09, deck10: DECK10, deck11: DECK11, deck12: DECK12, deck13: DECK13, deck14: DECK14};

// Photo-mode stills: one frame = one slide.
export const Deck: React.FC<{deck: string}> = ({deck}) => {
  const f = useCurrentFrame();
  const s = DECKS[deck];
  return <SlideView slide={s[Math.min(f, s.length - 1)]} />;
};

// Video version: each slide holds long enough to read (1.3 s + 0.045 s per character), cards a bit longer.
const hold = (s: Slide) => Math.round((1.3 + s.text.length * 0.045 + (s.card ? 1.2 : 0) + (s.cta ? 1.5 : 0)) * 30);
export const deckFrames = (deck: string) => DECKS[deck].reduce((a, s) => a + hold(s), 0);
export const DeckVideo: React.FC<{deck: string; music?: 'loud' | 'none'}> = ({deck, music = 'loud'}) => {
  const slides = DECKS[deck];
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#F2EEE4'}}>
      {music === 'loud' && <Audio src={staticFile('music/slides-song.wav')} volume={0.8} />}
      {slides.map((s, i) => {
        const from = t;
        t += hold(s);
        return (
          <Sequence key={i} from={from} durationInFrames={hold(s)}>
            {/* 1080x1440 slide scaled to 0.82 and placed in the TikTok safe band (top ~13% .. ~75%) */}
            <div style={{position: 'absolute', left: (1080 - 1080 * 0.82) / 2, top: 250, width: 1080, height: 1440, scale: '0.82', transformOrigin: 'top left', overflow: 'hidden', borderRadius: 24}}>
              <SlideView slide={s} />
            </div>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// Alternate hook slides: frame i = hook i of every deck in order (deck01 h1..h3, deck02 h1..h3, ...).
const ALL_HOOKS = Object.values(HOOKS).flat();
export const HOOK_COUNT = ALL_HOOKS.length;
export const HookSlides: React.FC = () => {
  const f = useCurrentFrame();
  return <SlideView slide={ALL_HOOKS[Math.min(f, ALL_HOOKS.length - 1)]} />;
};
