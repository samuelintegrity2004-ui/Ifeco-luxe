import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const navOnHero = isHome && !scrolled && !searchOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || searchOpen
          ? 'bg-parchment/95 backdrop-blur-md shadow-hairline'
          : isHome
            ? 'bg-transparent'
            : 'bg-parchment'
      }`}
    >
      <div className="container-page flex items-center justify-between h-20">
        <button
          className={`lg:hidden ${navOnHero ? 'text-parchment hover:text-amber-light' : 'text-ink'}`}
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <Link
          to="/"
          className={`font-display text-2xl tracking-wide shrink-0 ${
            navOnHero ? 'text-parchment drop-shadow-sm' : 'text-ink'
          }`}
        >
          Ifeco <span className={`italic ${navOnHero ? 'text-amber-light' : 'text-amber'}`}>Luxe</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[13px] uppercase tracking-widest2 transition-colors ${
                  navOnHero
                    ? isActive
                      ? 'text-amber-light'
                      : 'text-parchment/85 hover:text-parchment'
                    : isActive
                      ? 'text-amber'
                      : 'text-ink/70 hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen((s) => !s)}
            className={navOnHero ? 'text-parchment/85 hover:text-amber-light' : 'text-ink/70 hover:text-ink'}
          >
            <Search size={19} />
          </button>
          <Link
            to={user ? '/account' : '/login'}
            aria-label="Account"
            className={`hidden sm:inline-flex ${
              navOnHero ? 'text-parchment/85 hover:text-amber-light' : 'text-ink/70 hover:text-ink'
            }`}
          >
            <User size={19} />
          </Link>
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className={`relative ${navOnHero ? 'text-parchment/85 hover:text-amber-light' : 'text-ink/70 hover:text-ink'}`}
          >
            <Heart size={19} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-amber text-[10px] flex items-center justify-center text-ink font-medium">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            aria-label="Shopping bag"
            className={`relative ${navOnHero ? 'text-parchment/85 hover:text-amber-light' : 'text-ink/70 hover:text-ink'}`}
          >
            <ShoppingBag size={19} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-amber text-[10px] flex items-center justify-center text-ink font-medium">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-ink/10 bg-parchment">
          <form onSubmit={submitSearch} className="container-page py-4 flex items-center gap-3">
            <Search size={18} className="text-ink/40" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search for a product, ingredient, or concern..."
              className="flex-1 bg-transparent outline-none text-lg font-display placeholder:text-ink/30"
            />
            <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
              <X size={18} className="text-ink/50" />
            </button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-ink/40" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute top-0 left-0 h-full w-[82%] max-w-xs bg-parchment p-8 flex flex-col gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl">Menu</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-display text-ink"
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink to={user ? '/account' : '/login'} onClick={() => setMobileOpen(false)} className="text-lg font-display text-ink">
                {user ? 'My Account' : 'Sign In'}
              </NavLink>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
