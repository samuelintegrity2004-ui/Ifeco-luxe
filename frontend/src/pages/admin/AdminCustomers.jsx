import { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';
import { formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const AdminCustomers = () => {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    axiosClient.get('/users').then(({ data }) => setUsers(data.users)).catch(() => setUsers([]));
  }, []);

  if (users === null) return <Loader label="Loading customers" />;

  return (
    <div>
      <h3 className="font-display text-2xl mb-6">Customers ({users.length})</h3>
      <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
        {users.map((u) => (
          <div key={u._id} className="flex items-center justify-between py-4">
            <div>
              <p className="text-sm font-medium">{u.name}</p>
              <p className="text-xs text-ink/40">{u.email}</p>
            </div>
            <span className="text-xs uppercase tracking-widest2 text-ink/50">{u.role}</span>
            <span className="text-xs text-ink/40">Joined {formatDate(u.createdAt)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCustomers;
