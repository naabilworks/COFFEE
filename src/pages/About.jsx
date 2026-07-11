import { Helmet } from 'react-helmet-async';

import AboutHero from '../components/sections/AboutHero.jsx';
import OriginStory from '../components/sections/OriginStory.jsx';
import Values from '../components/sections/Values.jsx';
import CTA from '../components/common/CTA.jsx';
import { ROUTES } from '../constants/routes.js';

function About() {
  return (
    <>
      <Helmet>
        <title>About — SelfBrew Reserve</title>
        <meta
          name="description"
          content="The philosophy behind SelfBrew Reserve, a specialty coffee house built on restraint and craft."
        />
        <meta property="og:title" content="About — SelfBrew Reserve" />
        <meta
          property="og:description"
          content="The philosophy behind SelfBrew Reserve, a specialty coffee house built on restraint and craft."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <AboutHero />
      <OriginStory />
      <Values />
      <CTA
        eyebrow="Taste the Difference"
        title="Some things are easier to pour than explain"
        description="Visit a room, order what looks unfamiliar, and let the cup make the argument."
        buttonLabel="View the Menu"
        buttonTo={ROUTES.menu}
        tone="light"
      />
    </>
  );
}

export default About;