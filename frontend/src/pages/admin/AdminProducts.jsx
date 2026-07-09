import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Trash2, Pencil, Plus } from 'lucide-react';
import { productApi } from '../../api/productApi';
import axiosClient from '../../api/axiosClient';
import { formatNaira } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const AdminProducts = () => {
  const [products, setProducts] = useState(null);

  const load = () => {
    productApi.getAll({ limit: 100 }).then(({ data }) => setProducts(data.products)).catch(() => setProducts([]));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await axiosClient.delete(`/products/${id}`);
      toast.success('Product deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete product');
    }
  };

  if (products === null) return <Loader label="Loading products" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-2xl">Products ({products.length})</h3>
        <Link to="/admin/products/new" className="btn-outline !py-2.5 !px-4 text-xs">
          <Plus size={14} /> Add Product
        </Link>
      </div>
      <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
        {products.map((p) => (
          <div key={p._id} className="flex items-center gap-4 py-4">
            <img src={p.images[0]} alt={p.name} className="h-14 w-14 object-cover bg-bone/30" />
            <div className="flex-1 min-w-0">
              <Link to={`/product/${p.slug}`} className="text-sm font-medium hover:text-amber-dark truncate block">{p.name}</Link>
              <p className="text-xs text-ink/40">{p.sku} · Stock: {p.stock}</p>
            </div>
            <span className="text-sm shrink-0">{formatNaira(p.discountPrice || p.price)}</span>
            <Link to={`/admin/products/${p._id}/edit`} aria-label="Edit product" className="text-ink/40 hover:text-ink shrink-0">
              <Pencil size={15} />
            </Link>
            <button onClick={() => handleDelete(p._id)} aria-label="Delete product" className="text-ink/30 hover:text-red-700 shrink-0">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
