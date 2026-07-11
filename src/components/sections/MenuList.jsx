import Container from '../ui/Container.jsx';
import Card from '../common/Card.jsx';
import Divider from '../ui/Divider.jsx';
import { MENU_ITEMS, MENU_CATEGORIES } from '../../data/menu.js';

function MenuList() {
  return (
    <section className="bg-cream pb-24 md:pb-32">
      <Container className="flex flex-col gap-20">
        {MENU_CATEGORIES.map((category) => {
          const items = MENU_ITEMS.filter((item) => item.category === category);

          return (
            <div key={category} className="flex flex-col gap-10">
              <Divider label={category} />
              <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
                {items.map((item) => (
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
            </div>
          );
        })}
      </Container>
    </section>
  );
}

export default MenuList;