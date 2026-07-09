import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';

const faqs = [
  { q: 'How long does shipping take?', a: 'Orders within Nigeria typically arrive in 2-5 business days. International shipping takes 7-14 business days depending on destination.' },
  { q: 'Do you offer free shipping?', a: 'Yes — any order over ₦50,000 ships free within Nigeria. Orders below that threshold have a flat ₦2,500 shipping fee.' },
  { q: 'What is your return policy?', a: 'Unopened products can be returned within 30 days of delivery for a full refund. See our Refund Policy for full details.' },
  { q: 'Are your products cruelty-free?', a: 'Yes, every Ifeco Luxe product is formulated and finished without animal testing at any stage.' },
  { q: 'How do I know which products suit my skin type?', a: 'Every product page lists recommended skin types. If you\'re unsure, reach out via Contact and our team will help you build a routine.' },
  { q: 'Can I change or cancel my order after placing it?', a: 'Orders can be modified within 1 hour of placing them. After that, please contact support and we\'ll do our best to help.' },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <div className="container-page py-20 max-w-3xl mx-auto">
      <SectionHeading eyebrow="Support" title="Frequently Asked Questions" align="center" />
      <div className="mt-14 divide-y divide-ink/10 border-t border-b border-ink/10">
        {faqs.map((f, i) => (
          <div key={f.q}>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full flex items-center justify-between py-6 text-left"
            >
              <span className="font-display text-xl text-ink">{f.q}</span>
              <ChevronDown size={18} className={`text-ink/40 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && <p className="text-ink/60 leading-relaxed pb-6 max-w-2xl">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
