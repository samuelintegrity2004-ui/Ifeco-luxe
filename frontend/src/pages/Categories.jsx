import { Link } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';

const categories = [
  { name: 'Face Cream', image: '/images/products/cream-1.jpg', description: 'Water-creams, night creams, and barrier-repair moisturisers.' },
  { name: 'Serum', image: '/images/products/cream-9.jpg', description: 'Targeted treatments for brightening, hydration, and renewal.' },
  { name: 'Body Lotion', image: '/images/products/cream-31.jpg', description: 'Fast-absorbing lotions for soft, hydrated skin from neck to toe.' },
  { name: 'Cleanser', image: '/images/products/cream-19.jpg', description: 'Gentle daily cleansers that never strip the skin barrier.' },
  { name: 'Hand Care', image: '/images/products/cream-15.jpg', description: 'Hand washes, creams, and balms for countertops worth showing off.' },
  { name: 'Bath & Body', image: '/images/products/cream-10.jpg', description: 'Body washes and oils that turn a shower into a small ritual.' },
  { name: 'Gift Set', image: '/images/products/cream-22.jpg', description: 'Thoughtfully paired sets, ready to give or keep for yourself.' },
];

const Categories = () => (
  <div className="container-page py-14">
    <SectionHeading
      eyebrow="Shop by Concern"
      title="Categories"
      description="Every formula in the Ifeco Luxe library, organised the way you actually shop."
    />

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
      {categories.map((cat) => (
        <Link key={cat.name} to={`/shop?category=${encodeURIComponent(cat.name)}`} className="group block">
          <div className="aspect-[4/5] overflow-hidden bg-bone/30">
            <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 ease-silk group-hover:scale-105" />
          </div>
          <h3 className="font-display text-2xl text-ink mt-5">{cat.name}</h3>
          <p className="text-ink/50 text-sm mt-1.5 max-w-xs">{cat.description}</p>
        </Link>
      ))}
    </div>
  </div>
);

export default Categories;
