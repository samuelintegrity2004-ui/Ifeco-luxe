import { Link } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';

const values = [
  { title: 'Formulated with restraint', text: 'We would rather ship fewer, better products than chase every trending ingredient.' },
  { title: 'Small batches', text: 'Every formula is mixed and bottled in runs small enough to stay fresh and accountable.' },
  { title: 'Honest labelling', text: 'Full ingredient lists, always — no proprietary blends hiding what you\'re putting on your skin.' },
];

const About = () => (
  <div>
    <section className="relative">
      <div className="aspect-[16/7] overflow-hidden">
        <img src="/images/products/cream-23.jpg" alt="Ifeco Luxe studio flatlay" className="h-full w-full object-cover" />
      </div>
    </section>

    <div className="container-page py-20">
      <SectionHeading
        eyebrow="Our Story"
        title="Started in a kitchen. Still made with the same care."
        description="Ifeco Luxe began as a handful of formulas mixed on a kitchen counter, made because we couldn't find skincare that respected both our skin and our time. Years later, the batches are bigger, but the standard hasn't moved."
      />

      <div className="grid sm:grid-cols-3 gap-8 mt-16">
        {values.map((v) => (
          <div key={v.title} className="border-t border-ink/15 pt-6">
            <h3 className="font-display text-2xl text-ink mb-2">{v.title}</h3>
            <p className="text-ink/60 text-sm leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-10 mt-24 items-center">
        <div className="aspect-[4/5] overflow-hidden">
          <img src="/images/products/cream-13.jpg" alt="Hands applying a treatment oil" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow mb-4">How We Formulate</p>
          <h2 className="font-display text-4xl text-ink leading-tight mb-5">
            Clinical actives. Botanical instincts.
          </h2>
          <p className="text-ink/60 leading-relaxed mb-4">
            Every product starts with a single question: what is this skin actually asking for?
            From there, we pair proven actives — hyaluronic acid, niacinamide, peptides — with
            botanical extracts chosen for how they feel, not just how they test.
          </p>
          <p className="text-ink/60 leading-relaxed mb-8">
            We test on real skin, in real bathrooms, for months before anything reaches a shelf.
          </p>
          <Link to="/shop" className="btn-primary">Shop the Collection</Link>
        </div>
      </div>
    </div>
  </div>
);

export default About;
