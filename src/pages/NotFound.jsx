import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found — SelfBrew Reserve</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="mx-auto flex min-h-screen max-w-container flex-col items-center justify-center px-6 text-center">
        <span className="text-xs uppercase tracking-widest text-stone">
          404
        </span>
        <h1 className="mt-4 text-4xl text-espresso md:text-5xl">
          This page has wandered off.
        </h1>
        <Link
          to="/"
          className="mt-8 text-sm uppercase tracking-widest text-bronze underline underline-offset-4"
        >
          Return home
        </Link>
      </section>
    </>
  );
}

export default NotFound;