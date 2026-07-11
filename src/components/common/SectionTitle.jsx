import { motion } from 'framer-motion';

import { cn } from '../../utils/cn.js';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}) {
  const alignStyles = {
    center: 'items-center text-center mx-auto',
    left: 'items-start text-left',
  };

  return (
    <motion.div
      className={cn('flex max-w-2xl flex-col gap-4', alignStyles[align], className)}
      initial="hidden"
      whileInView="visible"
      viewport={scrollRevealViewport}
      variants={fadeUp}
    >
      {eyebrow && (
        <span className="text-xs uppercase tracking-ultra text-bronze">
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl leading-tight text-espresso md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-stone md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default SectionTitle;