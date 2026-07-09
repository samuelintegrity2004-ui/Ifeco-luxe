import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All Products', to: '/shop' },
      { label: 'Categories', to: '/categories' },
      { label: 'Best Sellers', to: '/shop?bestSeller=true' },
      { label: 'New Arrivals', to: '/shop?newArrival=true' },
      { label: 'Gift Sets', to: '/shop?category=Gift+Set' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign In', to: '/login' },
      { label: 'Create Account', to: '/register' },
      { label: 'Order History', to: '/account/orders' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Track My Order', to: '/account/orders' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Journal', to: '/blog' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Shipping Policy', to: '/shipping-policy' },
      { label: 'Refund Policy', to: '/refund-policy' },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-ink text-parchment mt-32">
      <div className="container-page py-20 grid grid-cols-2 lg:grid-cols-6 gap-10">
        <div className="col-span-2">
          <Link to="/" className="font-display text-2xl">
            Ifeco <span className="italic text-amber-light">Luxe</span>
          </Link>
          <p className="mt-4 text-parchment/50 text-sm leading-relaxed max-w-xs">
            Thoughtfully formulated skincare, poured slowly and tested patiently. Made for
            everyday rituals that feel a little more considered.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href="#" aria-label="Facebook" className="text-parchment/50 hover:text-amber-light"><Facebook size={17} /></a>
            <a href="#" aria-label="Instagram" className="text-parchment/50 hover:text-amber-light"><Instagram size={17} /></a>
            <a href="#" aria-label="Twitter" className="text-parchment/50 hover:text-amber-light"><Twitter size={17} /></a>
            <a href="#" aria-label="YouTube" className="text-parchment/50 hover:text-amber-light"><Youtube size={17} /></a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="eyebrow !text-parchment/40 mb-4">{col.title}</h4>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-parchment/70 hover:text-parchment transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-parchment/10">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-parchment/40">
          <p>© {new Date().getFullYear()} Ifeco Luxe. All rights reserved.</p>
          <p>Lagos &amp; Benin City, Nigeria</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
