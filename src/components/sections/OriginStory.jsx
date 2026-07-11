import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import Quote from '../common/Quote.jsx';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

function OriginStory() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <Container className="flex flex-col gap-20">
        <motion.div
          className="mx-auto flex max-w-2xl flex-col gap-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={scrollRevealViewport}
          variants={fadeUp}
        >
          <span className="text-xs uppercase tracking-ultra text-bronze">
            Where It Started
          </span>
          <p className="text-base leading-loose text-stone md:text-lg">
            The first room opened in Kita-Aoyama with four seats and no
            signage. We wanted people to arrive because someone told them,
            not because a window caught their eye. That instinct, toward
            quiet over spectacle, still shapes every room we build.
          </p>
          <p className="text-base leading-loose text-stone md:text-lg">
            We work with a small number of growers we visit ourselves, and we
            turn away lots that don&apos;t meet the standard, even in years
            when supply runs thin. Consistency, to us, means consistency of
            values, not of flavor.
          </p>
        </motion.div>

        <Quote
          text="We are not trying to be everywhere. We are trying to be exactly here."
          attribution="Founding note, 2016"
        />
      </Container>
    </section>
  );
}

export default OriginStory;