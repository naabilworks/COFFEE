import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

import Container from '../ui/Container.jsx';
import { NAV_LINKS, ROUTES } from '../../constants/routes.js';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll.js';
import { cn } from '../../utils/cn.js';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const linkListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const linkItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Deteksi apakah di hero (home page + belum scroll)
  const isHomePage = location.pathname === ROUTES.home;
  const isLight = isHomePage && !isScrolled && !isMenuOpen;

  useLockBodyScroll(isMenuOpen);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // cek posisi awal
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-nav transition-all duration-500 ease-out',
        isScrolled || isMenuOpen
          ? 'bg-cream/95 shadow-subtle backdrop-blur-sm text-espresso'
          : 'bg-transparent text-ivory'
      )}
    >
      <Container>
        <nav
          className="flex h-20 items-center justify-between"
          aria-label="Primary"
        >
          <Link
            to={ROUTES.home}
            className="font-display text-2xl tracking-wide"
          >
            SelfBrew Reserve
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={cn(
                      'relative text-xs uppercase tracking-widest transition-all duration-300',
                      'after:absolute after:-bottom-1 after:left-0 after:h-px after:transition-all after:duration-400',
                      isLight
                        ? 'text-ivory/90 after:bg-ivory hover:text-ivory'
                        : 'text-espresso/80 after:bg-bronze hover:text-espresso',
                      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Reserve button — inline Link agar warna bisa switch otomatis */}
          <div className="hidden md:block">
            <Link
              to={ROUTES.contact}
              className={cn(
                'inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-widest transition-colors duration-400',
                isLight
                  ? 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-espresso'
                  : 'border border-espresso text-espresso hover:bg-espresso hover:text-ivory'
              )}
            >
              Reserve a Visit
            </Link>
          </div>

          <button
            type="button"
            className={cn(
              'rounded-sm md:hidden',
              'focus:outline-none focus:ring-2 focus:ring-bronze focus:ring-offset-2 focus:ring-offset-cream',
              isLight ? 'text-ivory' : 'text-espresso'
            )}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-20 bottom-0 z-nav flex flex-col justify-between bg-cream px-6 py-10 md:hidden"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={overlayVariants}
          >
            <motion.ul
              className="flex flex-col gap-8"
              initial="hidden"
              animate="visible"
              variants={linkListVariants}
            >
              {NAV_LINKS.map((link) => (
                <motion.li key={link.path} variants={linkItemVariants}>
                  <Link
                    to={link.path}
                    className="font-display text-3xl text-espresso"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <Link
              to={ROUTES.contact}
              className="inline-flex items-center justify-center border border-espresso bg-espresso px-5 py-4 text-center text-xs uppercase tracking-widest text-ivory transition-colors duration-300 hover:bg-transparent hover:text-espresso"
            >
              Reserve a Visit
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;