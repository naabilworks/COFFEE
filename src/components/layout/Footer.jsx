import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Container from '../ui/Container.jsx';
import Divider from '../ui/Divider.jsx';
import { NAV_LINKS, ROUTES } from '../../constants/routes.js';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Youtube', href: 'https://youtube.com' },
];

function Footer() {
  const [email, setEmail] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setEmail('');
  }

  return (
    <footer className="bg-charcoal">
      <Container className="py-20">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-4 md:gap-8">
          <div className="flex flex-col gap-4 md:col-span-2">
            <Link
              to={ROUTES.home}
              className="font-display text-2xl tracking-wide text-ivory"
            >
              SelfBrew Reserve
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-stone">
              A quiet study in specialty coffee, shaped by restraint and the
              rhythm of a slow pour.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest text-stone">
              Explore
            </span>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-beige transition-colors duration-300 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest text-stone">
              Stay Informed
            </span>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="flex items-center border-b border-stone/40 pb-2">
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full bg-transparent text-sm text-ivory placeholder:text-stone focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-bronze transition-transform duration-300 hover:translate-x-1"
                >
                  <ArrowRight size={18} strokeWidth={1.5} />
                </button>
              </div>
            </form>

            <div className="mt-2 flex items-center gap-5">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-stone transition-colors duration-300 hover:text-ivory"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Divider className="my-10 border-stone/20" />

        <p className="text-xs text-stone">
          &copy; {new Date().getFullYear()} SelfBrew Reserve. All rights
          reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;