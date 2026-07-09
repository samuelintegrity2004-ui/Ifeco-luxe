import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../../api/orderApi';
import { formatNaira, formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';
import EmptyState from '../../components/ui/EmptyState';

const statusColors = {
  pending: 'text-ink/50',
  processing: 'text-amber-dark',
  shipped: 'text-amber-dark',
  delivered: 'text-moss',
  cancelled: 'text-red-700',
  failed: 'text-red-700',
};

const Orders = () => {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    orderApi.myOrders().then(({ data }) => setOrders(data.orders)).catch(() => setOrders([]));
  }, []);

  if (orders === null) return <Loader label="Loading orders" />;
  if (orders.length === 0) {
    return <EmptyState title="No orders yet" description="Your placed orders will show up here." actionLabel="Start Shopping" actionTo="/shop" />;
  }

  return (
    <div>
      <h2 className="font-display text-2xl mb-6">Order History</h2>
      <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
        {orders.map((o) => (
          <Link key={o._id} to={`/account/orders/${o._id}`} className="flex flex-wrap items-center justify-between gap-3 py-5 hover:bg-bone/20 px-2 -mx-2">
            <div>
              <p className="text-sm font-medium text-ink">{o.orderNumber}</p>
              <p className="text-xs text-ink/40">{formatDate(o.createdAt)} · {o.items.length} item(s)</p>
            </div>
            <span className={`text-xs uppercase tracking-widest2 ${statusColors[o.status] || 'text-ink/50'}`}>{o.status}</span>
            <span className="text-sm text-ink">{formatNaira(o.totalPrice)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Orders;
