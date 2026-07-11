import { Helmet } from 'react-helmet-async';

import LocationsHero from '../components/sections/LocationsHero.jsx';
import LocationsList from '../components/sections/LocationsList.jsx';
import CTA from '../components/common/CTA.jsx';
import { ROUTES } from '../constants/routes.js';

function Locations() {
  return (
    <>
      <Helmet>
        <title>Locations — SelfBrew Reserve</title>
        <meta
          name="description"
          content="Find SelfBrew Reserve across Ginza, Kita-Aoyama, and Kyoto."
        />
        <meta property="og:title" content="Locations — SelfBrew Reserve" />
        <meta
          property="og:description"
          content="Find SelfBrew Reserve across Ginza, Kita-Aoyama, and Kyoto."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <LocationsHero />
      <LocationsList />
      <CTA
        eyebrow="Plan Your Visit"
        title="We'll hold a seat"
        description="Have a question before you arrive? We're glad to help."
        buttonLabel="Contact Us"
        buttonTo={ROUTES.contact}
        tone="light"
      />
    </>
  );
}

export default Locations;