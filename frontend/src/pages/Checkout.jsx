import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { orderApi } from '../api/orderApi';
import { formatNaira } from '../utils/format';

const TAX_RATE = 0.075;
const FLAT_SHIPPING = 2500;
const FREE_SHIPPING_THRESHOLD = 50000;

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({
    fullName: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: 'Nigeria',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error('Your bag is empty');
      return;
    }
    setPlacing(true);
    try {
      const { data } = await orderApi.create({ shippingAddress: form, paymentMethod });
      navigate(`/payment/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not place order');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container-page py-14">
      <h1 className="font-display text-4xl text-ink mb-12">Checkout</h1>
      <div className="grid lg:grid-cols-[1fr_380px] gap-16">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <h3 className="eyebrow mb-5">Shipping Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" className="input-field" />
              <input required name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" className="input-field" />
              <input required name="line1" value={form.line1} onChange={handleChange} placeholder="Address line 1" className="input-field sm:col-span-2" />
              <input name="line2" value={form.line2} onChange={handleChange} placeholder="Address line 2 (optional)" className="input-field sm:col-span-2" />
              <input required name="city" value={form.city} onChange={handleChange} placeholder="City" className="input-field" />
              <input required name="state" value={form.state} onChange={handleChange} placeholder="State" className="input-field" />
              <input required name="postalCode" value={form.postalCode} onChange={handleChange} placeholder="Postal code" className="input-field" />
              <input required name="country" value={form.country} onChange={handleChange} placeholder="Country" className="input-field" />
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-5">Payment Method</h3>
            <div className="space-y-3">
              {[
                { value: 'card', label: 'Debit / Credit Card' },
                { value: 'bank_transfer', label: 'Bank Transfer' },
                { value: 'cash_on_delivery', label: 'Cash on Delivery' },
              ].map((m) => (
                <label key={m.value} className="flex items-center gap-3 border border-ink/15 px-4 py-3.5 cursor-pointer has-[:checked]:border-ink">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={m.value}
                    checked={paymentMethod === m.value}
                    onChange={() => setPaymentMethod(m.value)}
                  />
                  <span className="text-sm">{m.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" disabled={placing} className="btn-primary w-full">
            {placing ? 'Placing order...' : 'Place Order'}
          </button>
        </form>

        <div className="border border-ink/10 p-8 h-fit">
          <h3 className="font-display text-2xl mb-6">Order Summary</h3>
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-1">
            {items.map(({ product, quantity }) => (
              <div key={product._id} className="flex justify-between text-sm">
                <span className="text-ink/70">{product.name} × {quantity}</span>
                <span className="text-ink">{formatNaira((product.discountPrice || product.price) * quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-ink/10 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-ink/60"><span>Subtotal</span><span>{formatNaira(subtotal)}</span></div>
            <div className="flex justify-between text-ink/60"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatNaira(shipping)}</span></div>
            <div className="flex justify-between text-ink/60"><span>Tax (VAT 7.5%)</span><span>{formatNaira(tax)}</span></div>
            <div className="flex justify-between font-medium text-ink text-base pt-2 border-t border-ink/10">
              <span>Total</span><span>{formatNaira(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
