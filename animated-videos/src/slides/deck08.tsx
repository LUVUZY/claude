import React from 'react';
import {Pack, Slide, Tier} from '../Slideshow';
import {Stamps} from './deck05';

// Deck 08 — lead borrowed from @compel.marketing's 47.4K-view post: "Imagine you're selling a gym membership… and
// nobody signs up." Format: a numbered list of effects, each with a one-line explanation and a ✕/✓ example card.
// The list, examples and sources are ours. Example copy on cards is illustrative, not a claim about real sales.
// Sources:
//  1. Gourville (1998), J. Consumer Research, "Pennies-a-Day": the same cost framed per day feels smaller.
//  2. Dai, Milkman & Riis (2014), Management Science, "The Fresh Start Effect": gym visits rise at the start of a week,
//     month or year and after birthdays.
//  3. Ariely, Predictably Irrational (2008): the Economist decoy offer.
//  4. Nunes & Drèze (2006): loyalty cards with 2 free stamps: 34% finished vs 19%.
//  5. Shampanier, Mazar & Ariely (2007): free beats a small discount.
//  6. Kahneman & Tversky (1979): losses weigh more than equal gains.
//  7. Johnson & Goldstein (2003): defaults decide (organ donors, Germany 12% vs Austria 99.98%).
//  8. Iyengar & Lepper (2000): fewer options, more buying.

const X = (t: string, c = '#FFFFFF') => <Pack text={t} color={c} />;

export const DECK08: Slide[] = [
  {shot: 'two', text: "Imagine you're selling a gym membership… and nobody signs up.", m: 'open', sl: 'flat'},
  {shot: 'seller', text: 'Okay…', big: true, sl: 'flat'},
  {shot: 'small', big: true, text: '1. Pennies-a-Day', sub: 'The same price feels smaller when you split it into days.', m: 'happy', sl: 'open', card: {opts: [{label: '"$365 a year"', bad: true, art: X('$365\n/YEAR')}, {label: '"$1 a day"', good: true, art: X('$1\n/DAY', '#FFD60A')}], source: 'GOURVILLE, 1998'}},
  {shot: 'deskSmall', big: true, text: '2. The Fresh Start Effect', sub: 'People start new habits on fresh dates: Mondays, the 1st, birthdays.', m: 'happy', sl: 'wide', card: {opts: [{label: '"Join any time"', bad: true, art: X('ANY\nTIME')}, {label: '"Start fresh this Monday"', good: true, art: X('THIS\nMONDAY', '#FFD60A')}], source: 'DAI ET AL., 2014'}},
  {shot: 'small', big: true, text: '3. The Decoy Effect', sub: 'A plan nobody wants makes the one you want look obvious.', m: 'happy', sl: 'open', card: {opts: [{label: 'two plans', bad: true, art: <div style={{display: 'flex', gap: 10}}><Tier price="$30" /><Tier price="$60" /></div>}, {label: 'add a $55 plan with less', good: true, art: <div style={{display: 'flex', gap: 8}}><Tier price="$30" /><Tier price="$55" /><Tier price="$60" hi /></div>}], source: 'ARIELY, 2008'}},
  {shot: 'small', big: true, text: '4. The Head Start', sub: 'People finish what already feels started.', m: 'happy', sl: 'wide', card: {opts: [{label: '10 visits for a free shake', bad: true, art: <Stamps slots={10} done={0} />}, {label: '12 visits, first 2 on us', good: true, art: <Stamps slots={12} done={2} hi />}], source: 'NUNES & DRÈZE, 2006'}},
  {shot: 'think', text: 'Why would 2 free stamps matter?', big: true, sl: 'open'},
  {shot: 'mentor', text: "Because now they're not starting. They're finishing.", big: true, m: 'happy'},
  {shot: 'small', big: true, text: '5. The Power of Free', sub: 'Free feels like zero risk. A discount still feels like paying.', m: 'happy', sl: 'happy', card: {opts: [{label: '"$10 off your first month"', bad: true, art: X('$10\nOFF')}, {label: '"First week free"', good: true, art: X('WEEK 1\nFREE', '#FFD60A')}], source: 'SHAMPANIER ET AL., 2007'}},
  {shot: 'deskSmall', big: true, text: '6. Loss Aversion', sub: 'Losing hurts more than winning feels good.', m: 'happy', sl: 'open', card: {opts: [{label: '"Get stronger"', bad: true, art: X('GET\nSTRONGER')}, {label: '"Don\'t lose another year"', good: true, art: X('ANOTHER\nYEAR?', '#FFD60A')}], source: 'KAHNEMAN & TVERSKY, 1979'}},
  {shot: 'small', big: true, text: '7. The Default Effect', sub: 'Most people keep whatever is already picked.', m: 'happy', sl: 'wide', card: {opts: [{label: '"Tick to book a free session"', bad: true, art: X('TICK TO\nBOOK')}, {label: '"Free session booked. Untick to skip."', good: true, art: X('ALREADY\nBOOKED', '#FFD60A')}], source: 'JOHNSON & GOLDSTEIN, 2003'}},
  {shot: 'small', big: true, text: '8. Fewer Choices', sub: 'Too many options and people pick nothing.', m: 'happy', sl: 'open', card: {opts: [{label: '"Choose from 12 plans"', bad: true, art: X('12\nPLANS')}, {label: '"Choose from 3 plans"', good: true, art: X('3\nPLANS', '#FFD60A')}], source: 'IYENGAR & LEPPER, 2000'}},
  {shot: 'two', text: "So people don't buy the gym. They buy the easiest yes.", m: 'happy', sl: 'happy'},
  {shot: 'small', text: 'Fix your offer before you fix your ads.', cta: 'fix', m: 'happy', sl: 'happy'},
];
