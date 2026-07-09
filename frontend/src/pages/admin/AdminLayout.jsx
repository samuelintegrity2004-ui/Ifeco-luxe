import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Tag } from 'lucide-react';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/coupons', label: 'Coupons', icon: Tag },
];

const AdminLayout = () => (
  <div className="container-page py-14">
    <p className="eyebrow mb-2">Admin</p>
    <h1 className="font-display text-4xl text-ink mb-12">Store Management</h1>
    <div className="grid lg:grid-cols-[220px_1fr] gap-12">
      <aside className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                isActive ? 'bg-ink text-parchment' : 'text-ink/60 hover:bg-bone/40'
              }`
            }
          >
            <link.icon size={16} /> {link.label}
          </NavLink>
        ))}
      </aside>
      <div><Outlet /></div>
    </div>
  </div>
);

export default AdminLayout;
