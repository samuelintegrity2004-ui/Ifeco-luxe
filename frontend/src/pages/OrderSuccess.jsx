import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { orderApi } from '../api/orderApi';
import { formatNaira, formatDate } from '../utils/format';
import Loader from '../components/ui/Loader';

const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    orderApi.getOne(id).then(({ data }) => setOrder(data.order)).catch(() => {});
  }, [id]);

  if (!order) return <Loader label="Loading confirmation" />;

  return (
    <div className="container-page py-24 max-w-lg mx-auto text-center">
      <CheckCircle2 size={52} className="text-amber mx-auto mb-6" strokeWidth={1.2} />
      <h1 className="font-display text-4xl text-ink mb-3">Order Confirmed</h1>
      <p className="text-ink/60 mb-8">
        Thank you — your order <span className="text-ink font-medium">{order.orderNumber}</span> was placed on {formatDate(order.createdAt)}.
        A confirmation has been sent to your email.
      </p>
      <div className="border border-ink/10 p-8 text-left mb-10">
        {order.items.map((item) => (
          <div key={item.product} className="flex justify-between text-sm py-2 border-b border-ink/5 last:border-0">
            <span className="text-ink/70">{item.name} × {item.quantity}</span>
            <span className="text-ink">{formatNaira(item.price * item.quantity)}</span>
          </div>
        ))}
        <div className="flex justify-between font-medium text-ink pt-4 mt-2 border-t border-ink/10">
          <span>Total Paid</span>
          <span>{formatNaira(order.totalPrice)}</span>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/account/orders" className="btn-outline">View Order History</Link>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
