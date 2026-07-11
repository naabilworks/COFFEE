import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Divider from '../ui/Divider.jsx';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

const VALUES = [
  {
    number: '01',
    title: 'Restraint over spectacle',
    description:
      'We remove before we add. A room, a menu, a label, each is finished when nothing more can be taken away.',
  },
  {
    number: '02',
    title: 'Origin integrity',
    description:
      'Every lot is traceable to a farm we know by name. If we cannot stand behind the source, we do not serve it.',
  },
  {
    number: '03',
    title: 'Craft over convenience',
    description:
      'Some methods take twelve minutes when three would do. We keep the twelve, because the difference is the point.',
  },
  {
    number: '04',
    title: 'Hospitality as ritual',
    description:
      'A seat here is an invitation to slow down, not a transaction. We measure service in attention, not speed.',
  },
];

function Values() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionTitle
          eyebrow="What We Hold To"
          title="Four principles"
          description="The standards that don't move, regardless of season or city."
        />

        <div className="flex flex-col">
          {VALUES.map((value, index) => (
            <div key={value.number}>
              <motion.div
                className="grid grid-cols-1 gap-4 py-10 md:grid-cols-[100px_1fr] md:gap-10"
                initial="hidden"
                whileInView="visible"
                viewport={scrollRevealViewport}
                variants={fadeUp}
              >
                <span className="font-display text-4xl text-bronze">
                  {value.number}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl text-espresso">{value.title}</h3>
                  <p className="max-w-lg text-sm leading-relaxed text-stone">
                    {value.description}
                  </p>
                </div>
              </motion.div>
              {index < VALUES.length - 1 && (
                <Divider className="border-stone/20" />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Values;