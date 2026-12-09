import Section from '../../shared/components/Section/Section';
import css from './AboutMaker.module.css';
import * as images from './img';

export default function AboutMaker() {
  return (
    <Section>
      <div className={css.content}>
        <h2 className={`headingSection ${css.heading}`}>About the maker</h2>

        <picture className={css.portrait}>
          <source
            media="(min-width: 1440px)"
            srcSet={`${images.desktop} 1x, ${images.desktop2x} 2x`}
          />
          <source
            media="(min-width: 744px)"
            srcSet={`${images.tablet} 1x, ${images.tablet2x} 2x`}
          />
          <img
            src={images.mobile}
            srcSet={`${images.mobile} 1x, ${images.mobile2x} 2x`}
            alt="Portrait of Maxym"
            loading="lazy"
          />
        </picture>

        <div className={css.description}>
          <p>Hi! I'm Maxym — a craftsman, designer, and photographer.</p>
          <p>
            I design and handcraft industrial lamps, pipe furniture, shelving,
            and home décor from black steel pipes, reclaimed wood, and vintage
            camera parts.
          </p>
          <p>
            Every piece is individually handmade with great attention to detail.
            My goal is to transform industrial materials into functional objects
            with warmth, character, and timeless design.
          </p>
          <p>
            I believe that light is more than illumination — it creates
            atmosphere, tells a story, and brings personality into every space.
          </p>
        </div>
      </div>
    </Section>
  );
}
