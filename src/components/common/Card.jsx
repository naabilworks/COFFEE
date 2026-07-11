import { motion } from 'framer-motion';

import { cn } from '../../utils/cn.js';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

const ASPECT_STYLES = {
  square: 'aspect-square',
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/9]',
};

function Card({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  meta,
  aspect = 'portrait',
  layout = 'vertical',
  className,
}) {
  const isHorizontal = layout === 'horizontal';

  return (
    <motion.article
      className={cn(
        'group flex',
        isHorizontal ? 'flex-row items-center gap-6' : 'flex-col gap-5',
        className,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={scrollRevealViewport}
      variants={fadeUp}
    >
      <div
        className={cn(
          'overflow-hidden bg-beige',
          isHorizontal ? 'w-1/3 shrink-0' : 'w-full',
          ASPECT_STYLES[aspect],
        )}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className={cn('flex flex-col gap-2', isHorizontal && 'flex-1')}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            {eyebrow && (
              <span className="text-xs uppercase tracking-widest text-bronze">
                {eyebrow}
              </span>
            )}
            <h3 className="text-2xl text-espresso">{title}</h3>
          </div>
          {meta && (
            <span className="shrink-0 text-sm text-stone">{meta}</span>
          )}
        </div>
        {description && (
          <p className="text-sm leading-relaxed text-stone">{description}</p>
        )}
      </div>
    </motion.article>
  );
}

export default Card;