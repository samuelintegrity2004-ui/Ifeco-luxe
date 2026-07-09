import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../../api/orderApi';
import { formatNaira, formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const Dashboard = () => {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    orderApi.myOrders().then(({ data }) => setOrders(data.orders)).catch(() => setOrders([]));
  }, []);

  if (orders === null) return <Loader label="Loading your account" />;

  return (
    <div className="space-y-10">
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display text-ink">{orders.length}</p>
          <p className="text-ink/50 text-sm mt-1">Total Orders</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display text-ink">{orders.filter((o) => o.status === 'delivered').length}</p>
          <p className="text-ink/50 text-sm mt-1">Delivered</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display text-ink">
            {formatNaira(orders.reduce((acc, o) => acc + o.totalPrice, 0))}
          </p>
          <p className="text-ink/50 text-sm mt-1">Lifetime Spend</p>
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl mb-5">Recent Orders</h3>
        {orders.length === 0 ? (
          <p className="text-ink/50">
            No orders yet. <Link to="/shop" className="underline">Start shopping</Link>.
          </p>
        ) : (
          <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
            {orders.slice(0, 5).map((o) => (
              <Link key={o._id} to={`/account/orders/${o._id}`} className="flex items-center justify-between py-4 hover:bg-bone/20 px-2 -mx-2">
                <div>
                  <p className="text-sm font-medium text-ink">{o.orderNumber}</p>
                  <p className="text-xs text-ink/40">{formatDate(o.createdAt)}</p>
                </div>
                <span className="text-xs uppercase tracking-widest2 text-amber-dark">{o.status}</span>
                <span className="text-sm text-ink">{formatNaira(o.totalPrice)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
