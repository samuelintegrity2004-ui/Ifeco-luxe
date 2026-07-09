import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import { formatNaira, formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axiosClient.get('/admin/dashboard').then(({ data }) => setStats(data.stats)).catch(() => setStats(false));
  }, []);

  if (stats === null) return <Loader label="Loading dashboard" />;
  if (stats === false) return <p className="text-ink/50">Could not load dashboard. Are you signed in as an admin?</p>;

  return (
    <div className="space-y-10">
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display">{stats.totalOrders}</p>
          <p className="text-ink/50 text-sm mt-1">Total Orders</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display">{stats.totalProducts}</p>
          <p className="text-ink/50 text-sm mt-1">Products</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display">{stats.totalCustomers}</p>
          <p className="text-ink/50 text-sm mt-1">Customers</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-3xl font-display">{formatNaira(stats.totalRevenue)}</p>
          <p className="text-ink/50 text-sm mt-1">Revenue</p>
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl mb-4">Recent Orders</h3>
        <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
          {stats.recentOrders.map((o) => (
            <Link key={o._id} to="/admin/orders" className="flex items-center justify-between py-4 hover:bg-bone/20 px-2 -mx-2">
              <div>
                <p className="text-sm font-medium">{o.orderNumber}</p>
                <p className="text-xs text-ink/40">{o.user?.name} · {formatDate(o.createdAt)}</p>
              </div>
              <span className="text-sm">{formatNaira(o.totalPrice)}</span>
            </Link>
          ))}
        </div>
      </div>

      {stats.lowStock.length > 0 && (
        <div>
          <h3 className="font-display text-2xl mb-4">Low Stock Alerts</h3>
          <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
            {stats.lowStock.map((p) => (
              <div key={p._id} className="flex items-center justify-between py-3">
                <span className="text-sm">{p.name} <span className="text-ink/40">({p.sku})</span></span>
                <span className="text-xs text-red-700">{p.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
