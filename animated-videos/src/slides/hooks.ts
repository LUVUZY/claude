import {Slide} from '../Slideshow';

// Alternate slide-1 hooks per deck, for posting the same deck several times (the compel.marketing method).
// Slide 1 = the hook; the rest of the deck stays the same. Keep the version with the most views and make more like it.
const H = (text: string, sl: Slide['sl'] = 'flat'): Slide => ({text, big: true, m: 'open', sl});
export const HOOKS: Record<string, Slide[]> = {
  deck01: [
    H('Same beef. Different label. One sold way more.', 'wide'),
    H("Your product isn't the problem. The way you say it is."),
    H('3 tricks that make people buy without changing the product.', 'happy'),
  ],
  deck02: [
    H('This is why nobody buys your $30 candle.'),
    H('Nobody picked this option. It still made 84% of people buy the expensive one.', 'wide'),
    H('$39 outsold $34. Here\'s why.', 'wide'),
  ],
  deck03: [
    H("Your product isn't bad. Your buyers just think it is."),
    H('Same wine. $10 vs $90. People swore one tasted better.', 'wide'),
    H('Why cheap products look worse.'),
  ],
  deck04: [
    H("Nobody's booking your call. It's not the price."),
    H('3% bought vs 30% bought. The only difference was this.', 'wide'),
    H('One word got 93% of people to say yes.', 'wide'),
  ],
};
