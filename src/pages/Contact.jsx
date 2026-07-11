import { Helmet } from 'react-helmet-async';

import ContactHero from '../components/sections/ContactHero.jsx';
import ContactForm from '../components/sections/ContactForm.jsx';
import CTA from '../components/common/CTA.jsx';
import { ROUTES } from '../constants/routes.js';

function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact — SelfBrew Reserve</title>
        <meta
          name="description"
          content="Get in touch with SelfBrew Reserve for reservations, inquiries, and feedback."
        />
        <meta property="og:title" content="Contact — SelfBrew Reserve" />
        <meta
          property="og:description"
          content="Get in touch with SelfBrew Reserve for reservations, inquiries, and feedback."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <ContactHero />
      <ContactForm />
      <CTA
        eyebrow="Prefer to visit?"
        title="Find a room near you"
        description="Sometimes a conversation is better over a cup. Visit one of our three locations."
        buttonLabel="View Locations"
        buttonTo={ROUTES.locations}
        tone="dark"
      />
    </>
  );
}

export default Contact;