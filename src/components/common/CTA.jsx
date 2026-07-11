import { motion } from 'framer-motion';

import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

function CTA({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonTo,
  buttonHref,
  tone = 'dark',
}) {
  const isDark = tone === 'dark';

  return (
    <section className={isDark ? 'bg-espresso' : 'bg-beige'}>
      <Container className="py-24 md:py-32">
        <motion.div
          className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={scrollRevealViewport}
          variants={fadeUp}
        >
          {eyebrow && (
            <span
              className={
                isDark
                  ? 'text-xs uppercase tracking-ultra text-gold'
                  : 'text-xs uppercase tracking-ultra text-bronze'
              }
            >
              {eyebrow}
            </span>
          )}
          <h2
            className={
              isDark
                ? 'text-4xl leading-tight text-ivory md:text-5xl'
                : 'text-4xl leading-tight text-espresso md:text-5xl'
            }
          >
            {title}
          </h2>
          {description && (
            <p
              className={
                isDark
                  ? 'text-base leading-relaxed text-beige md:text-lg'
                  : 'text-base leading-relaxed text-stone md:text-lg'
              }
            >
              {description}
            </p>
          )}
          <div className="mt-2">
            <Button
              variant={isDark ? 'primary' : 'secondary'}
              size="lg"
              to={buttonTo}
              href={buttonHref}
              className={
                isDark ? 'border-ivory text-ivory hover:text-espresso hover:bg-ivory' : ''
              }
            >
              {buttonLabel}
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default CTA;