import { useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/userApi';

const emptyAddress = { label: 'Home', fullName: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: 'Nigeria', isDefault: false };

const Addresses = () => {
  const { user, setUser } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyAddress);
  const [saving, setSaving] = useState(false);

  const addresses = user?.addresses || [];

  const handleAdd = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await userApi.addAddress(form);
      setUser((u) => ({ ...u, addresses: data.addresses }));
      setForm(emptyAddress);
      setShowForm(false);
      toast.success('Address added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add address');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const { data } = await userApi.deleteAddress(id);
      setUser((u) => ({ ...u, addresses: data.addresses }));
      toast.success('Address removed');
    } catch {
      toast.error('Could not remove address');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl">Addresses</h2>
        <button onClick={() => setShowForm((s) => !s)} className="btn-outline !py-2.5 !px-4 text-xs">
          <Plus size={14} /> Add Address
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="grid sm:grid-cols-2 gap-4 border border-ink/10 p-6 mb-8">
          <input required placeholder="Full name" value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} className="input-field" />
          <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="input-field" />
          <input required placeholder="Address line 1" value={form.line1} onChange={(e) => setForm((f) => ({ ...f, line1: e.target.value }))} className="input-field sm:col-span-2" />
          <input required placeholder="City" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className="input-field" />
          <input required placeholder="State" value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} className="input-field" />
          <input required placeholder="Postal code" value={form.postalCode} onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))} className="input-field" />
          <input required placeholder="Country" value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} className="input-field" />
          <button type="submit" disabled={saving} className="btn-primary sm:col-span-2">
            {saving ? 'Saving...' : 'Save Address'}
          </button>
        </form>
      )}

      {addresses.length === 0 ? (
        <p className="text-ink/50">No saved addresses yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map((a) => (
            <div key={a._id} className="border border-ink/10 p-5 relative">
              <button onClick={() => handleDelete(a._id)} className="absolute top-4 right-4 text-ink/30 hover:text-ink">
                <Trash2 size={14} />
              </button>
              <p className="text-xs uppercase tracking-widest2 text-amber-dark mb-2">{a.label}</p>
              <p className="text-sm text-ink/70 leading-relaxed">
                {a.fullName}<br />{a.line1}<br />{a.city}, {a.state}<br />{a.postalCode}, {a.country}<br />{a.phone}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Addresses;
