# Woodberry: Design 2 (clean corporate, lots of motion)

Same products, cart, quick view, search and shop page as Design 1, with a corporate look and scroll-driven animation.

- `index.html`: film-style hero, moving text bands, a statement that lights up word by word,
  a sideways "Shop by room" gallery, a pinned product spotlight, the sale, featured furniture,
  brands, the showroom, stories, and a closing call to action
- `assets/css/d2.css`: Design 2 colours, fonts (Manrope + Inter) and sections, loaded after `style.css`
- `assets/js/motion.js`: all animation, using GSAP 3.12.5 + ScrollTrigger from cdnjs. If GSAP doesn't load,
  or the visitor prefers reduced motion, every section still shows without animation.
- Product photos were adjusted so their backgrounds are pure white.
