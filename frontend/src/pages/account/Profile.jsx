import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/userApi';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await userApi.updateProfile(form);
      setUser((u) => ({ ...u, ...data.user }));
      toast.success('Profile updated');
      setForm((f) => ({ ...f, password: '' }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg">
      <h2 className="font-display text-2xl mb-6">Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-widest2 text-ink/40 mb-2 block">Email</label>
          <input disabled value={user?.email} className="input-field opacity-50 cursor-not-allowed" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest2 text-ink/40 mb-2 block">Full name</label>
          <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest2 text-ink/40 mb-2 block">Phone</label>
          <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest2 text-ink/40 mb-2 block">New password</label>
          <input type="password" placeholder="Leave blank to keep current password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} className="input-field" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
