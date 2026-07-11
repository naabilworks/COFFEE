import Container from '../ui/Container.jsx';
import Quote from '../common/Quote.jsx';

function Experience() {
  return (
    <section className="bg-espresso py-24 md:py-32">
      <Container>
        <Quote
          className="[&_blockquote]:text-ivory [&_svg]:text-gold"
          text="You don't notice the hour pass until the cup is already empty."
          attribution="A regular, Kita-Aoyama"
        />
      </Container>
    </section>
  );
}

export default Experience;