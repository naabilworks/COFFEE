import Container from '../ui/Container.jsx';
import Card from '../common/Card.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Button from '../ui/Button.jsx';
import { MENU_ITEMS } from '../../data/menu.js';
import { ROUTES } from '../../constants/routes.js';

const FEATURED_IDS = ['ethiopia', 'kyoto-cold-brew', 'honey-colombia', 'signature-latte'];

function SignatureMenu() {
  const featuredItems = MENU_ITEMS.filter((item) => FEATURED_IDS.includes(item.id));

  return (
    <section className="bg-beige py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            align="left"
            eyebrow="Signature Menu"
            title="Four pours, considered"
            description="A short list, held to a high standard. Each one changes with the season's harvest."
            className="mx-0"
          />
          <Button variant="ghost" to={ROUTES.menu}>
            View Full Menu
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {featuredItems.map((item) => (
            <Card
              key={item.id}
              layout="horizontal"
              aspect="square"
              image={item.image}
              imageAlt={`${item.name}, ${item.origin}`}
              eyebrow={item.origin}
              title={item.name}
              description={item.notes}
              meta={item.price}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default SignatureMenu;