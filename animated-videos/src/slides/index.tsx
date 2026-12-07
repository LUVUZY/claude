import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Slide, SlideView} from '../Slideshow';
import {DECK01} from './deck01';

export const DECKS: Record<string, Slide[]> = {deck01: DECK01};
export const Deck: React.FC<{deck: string}> = ({deck}) => {
  const f = useCurrentFrame();
  const s = DECKS[deck];
  return <SlideView slide={s[Math.min(f, s.length - 1)]} />;
};
