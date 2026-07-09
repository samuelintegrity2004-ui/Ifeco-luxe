import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CreditCard } from 'lucide-react';
import { orderApi } from '../api/orderApi';
import { formatNaira } from '../utils/format';
import Loader from '../components/ui/Loader';
import { useCart } from '../context/CartContext';

const Payment = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' });
  const navigate = useNavigate();
  const { refreshCart } = useCart();

  useEffect(() => {
    orderApi
      .getOne(id)
      .then(({ data }) => setOrder(data.order))
      .catch(() => toast.error('Order not found'));
  }, [id]);

  if (!order) return <Loader label="Loading order" />;

  const handlePay = async (e) => {
    e.preventDefault();
    setProcessing(true);
    try {
      // Simulated payment gateway — in production this calls Paystack/Stripe/Flutterwave.
      await new Promise((resolve) => setTimeout(resolve, 1200));
      await orderApi.pay(order._id, { id: `SIM-${Date.now()}` });
      await refreshCart();
      navigate(`/order-success/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed. Please try again.');
      navigate(`/order-failed/${order._id}`);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="container-page py-14 max-w-lg mx-auto">
      <h1 className="font-display text-4xl text-ink mb-3 text-center">Payment</h1>
      <p className="text-ink/50 text-center mb-10">Order {order.orderNumber} · {formatNaira(order.totalPrice)}</p>

      {order.paymentMethod === 'card' ? (
        <form onSubmit={handlePay} className="space-y-5 border border-ink/10 p-8">
          <div className="flex items-center gap-2 text-ink/50 mb-2">
            <CreditCard size={16} /> <span className="text-xs uppercase tracking-widest2">Card Details (Simulated)</span>
          </div>
          <input
            required
            placeholder="Card number"
            value={card.number}
            onChange={(e) => setCard((c) => ({ ...c, number: e.target.value }))}
            className="input-field"
            maxLength={19}
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              required
              placeholder="MM/YY"
              value={card.expiry}
              onChange={(e) => setCard((c) => ({ ...c, expiry: e.target.value }))}
              className="input-field"
            />
            <input
              required
              placeholder="CVC"
              value={card.cvc}
              onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value }))}
              className="input-field"
            />
          </div>
          <button type="submit" disabled={processing} className="btn-primary w-full">
            {processing ? 'Processing payment...' : `Pay ${formatNaira(order.totalPrice)}`}
          </button>
          <p className="text-[11px] text-ink/40 text-center">
            This is a demo checkout. No real payment is processed. Wire a real gateway (Paystack, Flutterwave, Stripe) in production.
          </p>
        </form>
      ) : (
        <div className="border border-ink/10 p-8 text-center">
          <p className="text-ink/70 mb-6">
            {order.paymentMethod === 'bank_transfer'
              ? 'Please transfer the total amount to the account details sent to your email, then confirm below.'
              : 'Your order will be paid for in cash upon delivery. Confirm to place your order.'}
          </p>
          <button onClick={handlePay} disabled={processing} className="btn-primary w-full">
            {processing ? 'Confirming...' : 'Confirm Order'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Payment;
