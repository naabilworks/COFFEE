import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { cn } from '../../utils/cn.js';

const VARIANT_STYLES = {
  primary:
    'bg-espresso text-ivory border border-espresso hover:bg-transparent hover:text-espresso',
  secondary:
    'bg-transparent text-espresso border border-espresso hover:bg-espresso hover:text-ivory',
  ghost:
    'bg-transparent text-espresso border border-transparent underline-offset-4 hover:underline px-0',
};

const SIZE_STYLES = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-7 py-3.5 text-sm',
  lg: 'px-9 py-4 text-sm',
};

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    to,
    href,
    type = 'button',
    className,
    disabled = false,
    icon: Icon,
    iconPosition = 'right',
    ...props
  },
  ref,
) {
  const baseStyles = cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'uppercase tracking-widest transition-colors duration-400 ease-out',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
    /* ========== REVISI: disabled state ========== */
    disabled && 'cursor-not-allowed opacity-50',
    /* ========== END REVISI ========== */
    VARIANT_STYLES[variant],
    variant !== 'ghost' && SIZE_STYLES[size],
    className,
  );

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
      )}
    </>
  );

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02, y: -1 },
    whileTap: disabled ? {} : { scale: 0.98 },
    transition: { duration: 0.3, ease: 'easeOut' },
  };

  if (to) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link ref={ref} to={to} className={baseStyles} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <a
          ref={ref}
          href={href}
          className={baseStyles}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      className={baseStyles}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
});

export default Button;