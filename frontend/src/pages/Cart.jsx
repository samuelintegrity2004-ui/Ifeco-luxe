import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import QuantityStepper from '../components/ui/QuantityStepper';
import EmptyState from '../components/ui/EmptyState';
import { formatNaira } from '../utils/format';

const Cart = () => {
  const { items, subtotal, updateQuantity, removeItem, applyCoupon, couponCode } = useCart();
  const { user } = useAuth();
  const [coupon, setCoupon] = useState('');
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your bag is empty"
        description="Looks like you haven't added anything yet. Explore the collection to find your next favourite."
        actionLabel="Continue Shopping"
        actionTo="/shop"
      />
    );
  }

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (coupon.trim()) await applyCoupon(coupon.trim());
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="container-page py-14">
      <h1 className="font-display text-4xl text-ink mb-12">Shopping Bag</h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-16">
        <div className="divide-y divide-ink/10">
          {items.map(({ product, quantity }) => (
            <div key={product._id} className="flex gap-6 py-6">
              <Link to={`/product/${product.slug}`} className="h-28 w-28 shrink-0 bg-bone/30 overflow-hidden">
                <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
              </Link>
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest2 text-ink/40">{product.category}</p>
                  <Link to={`/product/${product.slug}`} className="font-display text-xl text-ink hover:text-amber-dark">
                    {product.name}
                  </Link>
                  <p className="text-ink/50 text-sm mt-1">{formatNaira(product.discountPrice || product.price)}</p>
                </div>
                <div className="flex items-center gap-6">
                  <QuantityStepper
                    quantity={quantity}
                    onChange={(q) => updateQuantity(product._id, q)}
                    max={product.stock}
                  />
                  <button onClick={() => removeItem(product._id)} aria-label="Remove item" className="text-ink/40 hover:text-ink">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-ink/10 p-8 h-fit sticky top-28">
          <h3 className="font-display text-2xl mb-6">Order Summary</h3>
          <div className="flex justify-between text-sm text-ink/60 mb-3">
            <span>Subtotal</span>
            <span>{formatNaira(subtotal)}</span>
          </div>
          <p className="text-xs text-ink/40 mb-6">Shipping and taxes calculated at checkout.</p>

          {user && (
            <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-6">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="flex-1 border border-ink/15 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-ink"
              />
              <button type="submit" className="btn-outline !py-2.5 !px-4 text-xs">Apply</button>
            </form>
          )}
          {couponCode && <p className="text-xs text-amber-dark mb-4">Coupon "{couponCode}" applied</p>}

          <button onClick={handleCheckout} className="btn-primary w-full">
            Proceed to Checkout
          </button>
          <Link to="/shop" className="btn-ghost mt-4 justify-center flex">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
