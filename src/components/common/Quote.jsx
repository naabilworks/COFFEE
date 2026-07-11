import { motion } from 'framer-motion';
import { Quote as QuoteIcon } from 'lucide-react';

import { cn } from '../../utils/cn.js';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

function Quote({ text, attribution, className }) {
  return (
    <motion.figure
      className={cn('mx-auto flex max-w-2xl flex-col items-center gap-6 text-center', className)}
      initial="hidden"
      whileInView="visible"
      viewport={scrollRevealViewport}
      variants={fadeUp}
    >
      <QuoteIcon
        size={28}
        strokeWidth={1.25}
        className="text-bronze"
        aria-hidden="true"
      />
      <blockquote className="font-display text-3xl italic leading-snug text-espresso md:text-4xl">
        {text}
      </blockquote>
      {attribution && (
        <figcaption className="text-xs uppercase tracking-widest text-stone">
          {attribution}
        </figcaption>
      )}
    </motion.figure>
  );
}

export default Quote;