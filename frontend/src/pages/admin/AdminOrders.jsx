import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import { formatNaira, formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState(null);

  const load = () => {
    axiosClient.get('/orders').then(({ data }) => setOrders(data.orders)).catch(() => setOrders([]));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    try {
      await axiosClient.put(`/orders/${id}/status`, { status });
      toast.success('Order status updated');
      load();
    } catch {
      toast.error('Could not update order');
    }
  };

  if (orders === null) return <Loader label="Loading orders" />;

  return (
    <div>
      <h3 className="font-display text-2xl mb-6">Orders ({orders.length})</h3>
      <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
        {orders.map((o) => (
          <div key={o._id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="text-sm font-medium">{o.orderNumber}</p>
              <p className="text-xs text-ink/40">{o.user?.name} · {formatDate(o.createdAt)}</p>
            </div>
            <span className="text-sm">{formatNaira(o.totalPrice)}</span>
            <select
              value={o.status}
              onChange={(e) => updateStatus(o._id, e.target.value)}
              className="border border-ink/15 bg-transparent px-3 py-2 text-xs uppercase tracking-wide"
            >
              {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;
