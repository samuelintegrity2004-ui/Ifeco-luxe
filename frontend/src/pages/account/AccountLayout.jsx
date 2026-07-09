import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, User, MapPin, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

const links = [
  { to: '/account', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/account/orders', label: 'Order History', icon: Package },
  { to: '/account/profile', label: 'Profile', icon: User },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
];

const AccountLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out');
    navigate('/');
  };

  return (
    <div className="container-page py-14">
      <p className="eyebrow mb-2">My Account</p>
      <h1 className="font-display text-4xl text-ink mb-12">Hello, {user?.name?.split(' ')[0]}</h1>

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
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-sm text-ink/60 hover:bg-bone/40 w-full text-left mt-4 border-t border-ink/10 pt-5">
            <LogOut size={16} /> Sign Out
          </button>
        </aside>
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AccountLayout;
