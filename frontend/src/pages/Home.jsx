import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/ui/Loader';
import { useProducts } from '../hooks/useProducts';

const features = [
  { icon: Leaf, label: 'Clean, considered formulas' },
  { icon: ShieldCheck, label: 'Dermatologist reviewed' },
  { icon: PackageCheck, label: 'Free shipping over ₦50,000' },
  { icon: Sparkles, label: 'Cruelty-free, always' },
];

const Home = () => {
  const { products: featured, loading: loadingFeatured } = useProducts({ featured: true, limit: 4 });
  const { products: bestSellers, loading: loadingBest } = useProducts({ bestSeller: true, limit: 4 });
  const { products: newArrivals, loading: loadingNew } = useProducts({ newArrival: true, limit: 4 });

  return (
    <div>
      {/* HERO — cream-33 reserved exclusively for this section */}
      <section className="relative -mt-20 overflow-hidden bg-ink pt-20">
        <div
          className="absolute inset-0 bg-cover bg-[position:62%_top] sm:bg-center"
          style={{ backgroundImage: "url('/images/products/cream-33.jpg')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 amber-pour opacity-70" />
        <div className="container-page relative grid lg:grid-cols-2 items-center min-h-[86vh] py-20 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <p className="eyebrow !text-amber-light mb-5">Poured slowly, tested patiently</p>
            <h1 className="font-display text-parchment text-5xl sm:text-6xl lg:text-[4.2rem] leading-[1.05]">
              Skincare that behaves like a <span className="italic text-amber-light">ritual</span>,
              not a routine.
            </h1>
            <p className="mt-6 text-parchment/60 text-lg max-w-md leading-relaxed">
              Ifeco Luxe blends time-tested botanicals with clinical actives — formulated in
              small batches, and finished by hand.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/shop" className="btn-primary !bg-amber !text-ink hover:!bg-parchment">
                Shop the collection <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-ghost !text-parchment/80 hover:!text-parchment">
                Our story
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block order-1 lg:order-2 relative aspect-[4/5] lg:aspect-auto lg:h-[70vh]"
          >
            <div className="absolute -bottom-6 -left-6 hidden sm:block bg-parchment px-6 py-5 shadow-card max-w-[220px]">
              <p className="font-display text-3xl text-ink">4.9<span className="text-lg text-ink/40">/5</span></p>
              <p className="text-xs text-ink/50 mt-1">from 2,400+ verified reviews</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="container-page py-14 grid grid-cols-2 lg:grid-cols-4 gap-6 border-b border-ink/10">
        {features.map((f) => (
          <div key={f.label} className="flex items-center gap-3">
            <f.icon size={20} className="text-amber shrink-0" strokeWidth={1.5} />
            <span className="text-sm text-ink/70">{f.label}</span>
          </div>
        ))}
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-page py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <SectionHeading
            eyebrow="Editor's Pick"
            title="Featured Products"
            description="A tightly-edited selection of what we reach for first, in our own bathrooms."
          />
          <Link to="/shop?featured=true" className="btn-ghost hidden sm:inline-flex">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {loadingFeatured ? <Loader label="Loading featured products" /> : <ProductGrid products={featured} />}
      </section>

      {/* PROMO SECTION — cream-17 reserved for this section */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto">
            <img
              src="/images/products/cream-17.jpg"
              alt="Aromatic hand wash styled on a marble washstand"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="bg-moss flex items-center">
            <div className="px-8 py-16 sm:px-16 lg:py-0 max-w-lg">
              <p className="eyebrow !text-bone mb-4">The Everyday Ritual</p>
              <h2 className="font-display text-parchment text-4xl sm:text-5xl leading-tight">
                A countertop worth lingering at.
              </h2>
              <p className="mt-5 text-parchment/70 leading-relaxed">
                Our hand care edit is designed to be seen as much as used — quietly elegant
                bottles that turn a five-second habit into a small daily pleasure.
              </p>
              <Link to="/shop?category=Hand+Care" className="btn-outline !border-parchment/40 !text-parchment hover:!bg-parchment hover:!text-ink mt-8 inline-flex">
                Shop Hand Care <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="container-page py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <SectionHeading
            eyebrow="Most Loved"
            title="Best Sellers"
            description="The formulas our customers reorder before the bottle is even empty."
          />
          <Link to="/shop?bestSeller=true" className="btn-ghost hidden sm:inline-flex">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {loadingBest ? <Loader label="Loading best sellers" /> : <ProductGrid products={bestSellers} />}
      </section>

      {/* PROMO SECTION 2 — cream-3 reserved for this section */}
      <section className="container-page py-8">
        <div className="relative overflow-hidden bg-bone/40">
          <div className="grid lg:grid-cols-5">
            <div className="lg:col-span-2 relative aspect-[4/3] lg:aspect-auto">
              <img
                src="/images/products/cream-3.jpg"
                alt="Facial oil styled beside a warm towel and soap dish"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-3 flex items-center">
              <div className="px-8 py-14 sm:px-16">
                <p className="eyebrow mb-4">Five Minutes, Twice a Day</p>
                <h2 className="font-display text-4xl sm:text-5xl leading-tight text-ink">
                  Slow down. Your skin is listening.
                </h2>
                <p className="mt-5 text-ink/60 leading-relaxed max-w-xl">
                  Great skincare is less about more steps and more about the right ones,
                  applied with a little intention. Explore the edit built around that idea.
                </p>
                <Link to="/shop" className="btn-primary mt-8 inline-flex">
                  Explore the ritual <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container-page py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <SectionHeading
            eyebrow="Just Landed"
            title="New Arrivals"
            description="Fresh off the bench — the latest formulas to join the Ifeco Luxe library."
          />
          <Link to="/shop?newArrival=true" className="btn-ghost hidden sm:inline-flex">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {loadingNew ? <Loader label="Loading new arrivals" /> : <ProductGrid products={newArrivals} />}
      </section>

      {/* NEWSLETTER */}
      <section className="bg-ink">
        <div className="container-page py-20 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-display text-3xl sm:text-4xl text-parchment">
              Join the list for early access &amp; <span className="italic text-amber-light">10% off</span>
            </h3>
            <p className="text-parchment/50 mt-3">No spam — just new formulas and quiet restocks.</p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="flex-1 bg-parchment/5 border border-parchment/20 px-5 py-4 text-parchment placeholder:text-parchment/40 outline-none focus:border-amber"
            />
            <button type="submit" className="btn-primary !bg-amber !text-ink hover:!bg-parchment whitespace-nowrap">
              Sign up
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
