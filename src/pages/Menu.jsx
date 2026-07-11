import { Helmet } from 'react-helmet-async';

import MenuHero from '../components/sections/MenuHero.jsx';
import MenuList from '../components/sections/MenuList.jsx';
import CTA from '../components/common/CTA.jsx';
import { ROUTES } from '../constants/routes.js';

function Menu() {
  return (
    <>
      <Helmet>
        <title>Menu — SelfBrew Reserve</title>
        <meta
          name="description"
          content="A curated selection of single-origin and signature coffee at SelfBrew Reserve."
        />
        <meta property="og:title" content="Menu — SelfBrew Reserve" />
        <meta
          property="og:description"
          content="A curated selection of single-origin and signature coffee at SelfBrew Reserve."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <MenuHero />
      <MenuList />
      <CTA
        eyebrow="Visit a Room"
        title="Best experienced in person"
        description="Photographs only carry so much. Come taste what the menu describes."
        buttonLabel="Find a Location"
        buttonTo={ROUTES.locations}
        tone="dark"
      />
    </>
  );
}

export default Menu;