import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productApi } from '../../api/productApi';
import axiosClient from '../../api/axiosClient';
import Loader from '../../components/ui/Loader';

const CATEGORIES = ['Face Cream', 'Body Lotion', 'Serum', 'Cleanser', 'Hand Care', 'Bath & Body', 'Sun Care', 'Gift Set'];
const SKIN_TYPES = ['All', 'Dry', 'Oily', 'Combination', 'Sensitive', 'Mature'];

const emptyForm = {
  name: '',
  category: CATEGORIES[0],
  sku: '',
  shortDescription: '',
  description: '',
  ingredients: '',
  skinType: [],
  benefits: '',
  usage: '',
  price: '',
  discountPrice: '',
  images: '',
  stock: '',
  volume: '50ml',
  tags: '',
  isFeatured: false,
  isBestSeller: false,
  isNewArrival: false,
};

// Convert a saved product (arrays) into flat form state (comma-joined strings)
const toFormState = (product) => ({
  name: product.name || '',
  category: product.category || CATEGORIES[0],
  sku: product.sku || '',
  shortDescription: product.shortDescription || '',
  description: product.description || '',
  ingredients: (product.ingredients || []).join(', '),
  skinType: product.skinType || [],
  benefits: (product.benefits || []).join(', '),
  usage: product.usage || '',
  price: product.price ?? '',
  discountPrice: product.discountPrice ?? '',
  images: (product.images || []).join(', '),
  stock: product.stock ?? '',
  volume: product.volume || '50ml',
  tags: (product.tags || []).join(', '),
  isFeatured: !!product.isFeatured,
  isBestSeller: !!product.isBestSeller,
  isNewArrival: !!product.isNewArrival,
});

// Convert flat form state back into the shape the API expects
const toPayload = (form) => ({
  name: form.name.trim(),
  category: form.category,
  sku: form.sku.trim(),
  shortDescription: form.shortDescription.trim(),
  description: form.description.trim(),
  ingredients: form.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
  skinType: form.skinType,
  benefits: form.benefits.split(',').map((s) => s.trim()).filter(Boolean),
  usage: form.usage.trim(),
  price: Number(form.price),
  discountPrice: form.discountPrice === '' ? null : Number(form.discountPrice),
  images: form.images.split(',').map((s) => s.trim()).filter(Boolean),
  stock: Number(form.stock),
  volume: form.volume.trim(),
  tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
  isFeatured: form.isFeatured,
  isBestSeller: form.isBestSeller,
  isNewArrival: form.isNewArrival,
});

const AdminProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== 'new';
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    productApi
      .getOne(id)
      .then(({ data }) => setForm(toFormState(data.product)))
      .catch(() => toast.error('Could not load product'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const toggleSkinType = (type) => {
    setForm((f) => ({
      ...f,
      skinType: f.skinType.includes(type)
        ? f.skinType.filter((t) => t !== type)
        : [...f.skinType, type],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.skinType.length === 0) {
      toast.error('Select at least one skin type');
      return;
    }
    const payload = toPayload(form);
    if (!payload.images.length) {
      toast.error('Add at least one image path');
      return;
    }

    setSaving(true);
    try {
      if (isEdit) {
        await axiosClient.put(`/products/${id}`, payload);
        toast.success('Product updated');
      } else {
        await axiosClient.post('/products', payload);
        toast.success('Product created');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save product');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const data = new FormData();
    files.forEach((file) => data.append('images', file));

    setUploading(true);
    try {
      const response = await axiosClient.post('/uploads/images', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploadedUrls = response.data.images.map((image) => image.url);
      setForm((current) => {
        const existingUrls = current.images.split(',').map((s) => s.trim()).filter(Boolean);
        return { ...current, images: [...existingUrls, ...uploadedUrls].join(', ') };
      });
      toast.success(`${uploadedUrls.length} image${uploadedUrls.length === 1 ? '' : 's'} uploaded`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not upload images');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (loading) return <Loader label="Loading product" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h3 className="font-display text-2xl">{isEdit ? 'Edit Product' : 'New Product'}</h3>
        <button onClick={() => navigate('/admin/products')} className="btn-ghost text-xs">
          ← Back to Products
        </button>
      </div>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-10">
        <section>
          <h4 className="eyebrow mb-4">Basics</h4>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Product name" value={form.name} onChange={(e) => update('name', e.target.value)} className="input-field sm:col-span-2" />
            <select value={form.category} onChange={(e) => update('category', e.target.value)} className="input-field">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input required placeholder="SKU (e.g. IFL-FC-029)" value={form.sku} onChange={(e) => update('sku', e.target.value)} className="input-field" />
            <input required placeholder="Short description" value={form.shortDescription} onChange={(e) => update('shortDescription', e.target.value)} className="input-field sm:col-span-2" />
            <textarea required rows={4} placeholder="Full description" value={form.description} onChange={(e) => update('description', e.target.value)} className="input-field sm:col-span-2" />
          </div>
        </section>

        <section>
          <h4 className="eyebrow mb-4">Formula Details</h4>
          <div className="grid sm:grid-cols-2 gap-4">
            <input placeholder="Ingredients (comma-separated)" value={form.ingredients} onChange={(e) => update('ingredients', e.target.value)} className="input-field sm:col-span-2" />
            <input placeholder="Benefits (comma-separated)" value={form.benefits} onChange={(e) => update('benefits', e.target.value)} className="input-field sm:col-span-2" />
            <textarea required rows={3} placeholder="Usage instructions" value={form.usage} onChange={(e) => update('usage', e.target.value)} className="input-field sm:col-span-2" />
          </div>
          <div className="mt-4">
            <p className="text-xs text-ink/50 mb-2">Skin type (select all that apply)</p>
            <div className="flex flex-wrap gap-2">
              {SKIN_TYPES.map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => toggleSkinType(type)}
                  className={`label-chip transition-colors ${form.skinType.includes(type) ? '!bg-ink !text-parchment !border-ink' : ''}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h4 className="eyebrow mb-4">Pricing &amp; Inventory</h4>
          <div className="grid sm:grid-cols-3 gap-4">
            <input required type="number" min="0" placeholder="Price (₦)" value={form.price} onChange={(e) => update('price', e.target.value)} className="input-field" />
            <input type="number" min="0" placeholder="Discount price (optional)" value={form.discountPrice} onChange={(e) => update('discountPrice', e.target.value)} className="input-field" />
            <input required type="number" min="0" placeholder="Stock quantity" value={form.stock} onChange={(e) => update('stock', e.target.value)} className="input-field" />
            <input placeholder="Volume (e.g. 50ml)" value={form.volume} onChange={(e) => update('volume', e.target.value)} className="input-field" />
            <input placeholder="Tags (comma-separated)" value={form.tags} onChange={(e) => update('tags', e.target.value)} className="input-field sm:col-span-2" />
          </div>
        </section>

        <section>
          <h4 className="eyebrow mb-4">Images</h4>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            disabled={uploading}
            className="input-field mb-3"
          />
          {uploading && <p className="text-xs text-ink/50 mb-3">Uploading images...</p>}
          <input
            required
            placeholder="/images/products/cream-1.jpg, /images/products/cream-5.jpg"
            value={form.images}
            onChange={(e) => update('images', e.target.value)}
            className="input-field"
          />
          <p className="text-xs text-ink/40 mt-2">
            Comma-separated paths. Product photography already on disk is at
            <code className="mx-1">/images/products/cream-1.jpg</code> through
            <code className="mx-1">cream-33.jpg</code>.
          </p>
          {form.images && (
            <div className="flex flex-wrap gap-3 mt-4">
              {form.images.split(',').map((s) => s.trim()).filter(Boolean).map((src) => (
                <img key={src} src={src} alt="" className="h-16 w-16 object-cover bg-bone/30 border border-ink/10" />
              ))}
            </div>
          )}
        </section>

        <section>
          <h4 className="eyebrow mb-4">Placement</h4>
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm text-ink/70">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => update('isFeatured', e.target.checked)} />
              Featured Product
            </label>
            <label className="flex items-center gap-2 text-sm text-ink/70">
              <input type="checkbox" checked={form.isBestSeller} onChange={(e) => update('isBestSeller', e.target.checked)} />
              Best Seller
            </label>
            <label className="flex items-center gap-2 text-sm text-ink/70">
              <input type="checkbox" checked={form.isNewArrival} onChange={(e) => update('isNewArrival', e.target.checked)} />
              New Arrival
            </label>
          </div>
        </section>

        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
          </button>
          <button type="button" onClick={() => navigate('/admin/products')} className="btn-outline">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
