import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2, Plus } from 'lucide-react';
import axiosClient from '../../api/axiosClient';
import { formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const emptyCoupon = { code: '', discountType: 'percentage', discountValue: 10, minOrderAmount: 0, expiresAt: '', maxUses: 100 };

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyCoupon);

  const load = () => {
    axiosClient.get('/coupons').then(({ data }) => setCoupons(data.coupons)).catch(() => setCoupons([]));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/coupons', form);
      toast.success('Coupon created');
      setForm(emptyCoupon);
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create coupon');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this coupon?')) return;
    await axiosClient.delete(`/coupons/${id}`);
    toast.success('Coupon deleted');
    load();
  };

  if (coupons === null) return <Loader label="Loading coupons" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-2xl">Coupons ({coupons.length})</h3>
        <button onClick={() => setShowForm((s) => !s)} className="btn-outline !py-2.5 !px-4 text-xs">
          <Plus size={14} /> New Coupon
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4 border border-ink/10 p-6 mb-8">
          <input required placeholder="Code (e.g. SAVE20)" value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))} className="input-field" />
          <select value={form.discountType} onChange={(e) => setForm((f) => ({ ...f, discountType: e.target.value }))} className="input-field">
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed Amount</option>
          </select>
          <input required type="number" placeholder="Discount value" value={form.discountValue} onChange={(e) => setForm((f) => ({ ...f, discountValue: Number(e.target.value) }))} className="input-field" />
          <input type="number" placeholder="Minimum order amount" value={form.minOrderAmount} onChange={(e) => setForm((f) => ({ ...f, minOrderAmount: Number(e.target.value) }))} className="input-field" />
          <input required type="date" value={form.expiresAt} onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))} className="input-field" />
          <input type="number" placeholder="Max uses" value={form.maxUses} onChange={(e) => setForm((f) => ({ ...f, maxUses: Number(e.target.value) }))} className="input-field" />
          <button type="submit" className="btn-primary sm:col-span-2">Create Coupon</button>
        </form>
      )}

      <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
        {coupons.map((c) => (
          <div key={c._id} className="flex items-center justify-between py-4">
            <div>
              <p className="text-sm font-medium">{c.code}</p>
              <p className="text-xs text-ink/40">
                {c.discountType === 'percentage' ? `${c.discountValue}% off` : `₦${c.discountValue} off`} · expires {formatDate(c.expiresAt)}
              </p>
            </div>
            <button onClick={() => handleDelete(c._id)} className="text-ink/30 hover:text-red-700">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCoupons;
