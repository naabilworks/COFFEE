import { MapPin, Clock } from 'lucide-react';

import Container from '../ui/Container.jsx';
import Card from '../common/Card.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Button from '../ui/Button.jsx';
import { LOCATIONS } from '../../data/locations.js';
import { ROUTES } from '../../constants/routes.js';

function VisitUs() {
  return (
    <section className="bg-beige py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            align="left"
            eyebrow="Visit Us"
            title="Three rooms, one standard"
            description="Each location keeps its own character, built around the same quiet counter."
            className="mx-0"
          />
          <Button variant="ghost" to={ROUTES.locations}>
            View All Locations
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {LOCATIONS.map((location) => (
            <Card
              key={location.id}
              aspect="landscape"
              image={location.image}
              imageAlt={`${location.name} location interior`}
              eyebrow={location.area}
              title={location.name}
              description={
                <span className="flex flex-col gap-1.5">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
                    {location.address}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
                    {location.hours}
                  </span>
                </span>
              }
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default VisitUs;