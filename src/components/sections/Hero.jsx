import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Container from '../ui/Container.jsx';
import { ROUTES } from '../../constants/routes.js';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-espresso">
      {/* Background image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 20, ease: 'linear' }}
      >
        <img
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1920&q=80"
          alt="Coffee preparation"
          className="h-full w-full object-cover"
          loading="eager"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-espresso/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/60" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />

      {/* Content */}
      <Container className="relative flex min-h-screen flex-col justify-end">
        <div className="pb-28 md:pb-36">
          <motion.div
            className="flex max-w-2xl flex-col gap-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.3em] text-bronze">
                Kita-Aoyama, Tokyo
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] text-ivory"
            >
              Coffee, considered
              <br />
              in every quiet detail.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-md text-[15px] leading-[1.7] text-cream/70 md:text-base"
            >
              A specialty coffee house built on restraint — where the pour is
              slow, the room is still, and nothing is rushed.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-5 pt-3"
            >
              <Link
                to={ROUTES.menu}
                className="inline-flex items-center border border-ivory/80 px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-ivory hover:text-espresso"
              >
                View the Menu
              </Link>

              <Link
                to={ROUTES.about}
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition-colors duration-300 hover:text-ivory"
              >
                Our Philosophy
                <ArrowRight
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;