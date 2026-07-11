import { Helmet } from 'react-helmet-async';

import Hero from '../components/sections/Hero.jsx';
import FeaturedCollection from '../components/sections/FeaturedCollection.jsx';
import SignatureMenu from '../components/sections/SignatureMenu.jsx';
import Craftsmanship from '../components/sections/Craftsmanship.jsx';
import Gallery from '../components/sections/Gallery.jsx';
import Experience from '../components/sections/Experience.jsx';
import VisitUs from '../components/sections/VisitUs.jsx';
import CTA from '../components/common/CTA.jsx';
import { ROUTES } from '../constants/routes.js';

function Home() {
  return (
    <>
      <Helmet>
        <title>SelfBrew Reserve — Luxury Specialty Coffee</title>
        <meta
          name="description"
          content="SelfBrew Reserve is a specialty coffee house rooted in Japanese minimalism and quiet craftsmanship."
        />
        <meta property="og:title" content="SelfBrew Reserve" />
        <meta
          property="og:description"
          content="A specialty coffee house built on restraint and craft."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <Hero />
      <FeaturedCollection />
      <SignatureMenu />
      <Craftsmanship />
      <Gallery />
      <Experience />
      <VisitUs />
      <CTA
        eyebrow="Reserve a Visit"
        title="Come sit with us a while"
        description="A table, a slow pour, and nowhere else to be. We'll hold a seat for you."
        buttonLabel="Get in Touch"
        buttonTo={ROUTES.contact}
        tone="dark"
      />
    </>
  );
}

export default Home;