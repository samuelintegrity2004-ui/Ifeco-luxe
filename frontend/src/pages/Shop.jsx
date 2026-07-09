import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/ui/Loader';
import { useProducts } from '../hooks/useProducts';

const CATEGORIES = ['Face Cream', 'Body Lotion', 'Serum', 'Cleanser', 'Hand Care', 'Bath & Body', 'Sun Care', 'Gift Set'];
const SKIN_TYPES = ['All', 'Dry', 'Oily', 'Combination', 'Sensitive', 'Mature'];
const SORTS = [
  { label: 'Newest', value: '' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Name A-Z', value: 'name_asc' },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const category = searchParams.get('category') || '';
  const skinType = searchParams.get('skinType') || '';
  const sort = searchParams.get('sort') || '';
  const featured = searchParams.get('featured') || '';
  const bestSeller = searchParams.get('bestSeller') || '';
  const newArrival = searchParams.get('newArrival') || '';

  const params = useMemo(
    () => ({
      category: category || undefined,
      skinType: skinType || undefined,
      sort: sort || undefined,
      featured: featured || undefined,
      bestSeller: bestSeller || undefined,
      newArrival: newArrival || undefined,
      page,
      limit: 12,
    }),
    [category, skinType, sort, featured, bestSeller, newArrival, page]
  );

  const { products, meta, loading } = useProducts(params);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
    setPage(1);
  };

  const clearFilters = () => {
    setSearchParams({});
    setPage(1);
  };

  const hasFilters = category || skinType || featured || bestSeller || newArrival;

  return (
    <div className="container-page py-14">
      <div className="mb-10">
        <p className="eyebrow mb-3">The Full Collection</p>
        <h1 className="font-display text-4xl sm:text-5xl text-ink">Shop All Products</h1>
        <p className="text-ink/50 mt-2">{meta.total} products</p>
      </div>

      <div className="flex items-center justify-between mb-8 lg:hidden">
        <button onClick={() => setFiltersOpen(true)} className="btn-outline !py-2.5 !px-5 text-xs">
          <SlidersHorizontal size={14} /> Filters
        </button>
        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="border border-ink/15 bg-transparent px-3 py-2.5 text-xs uppercase tracking-wide"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-12">
        {/* Sidebar filters - desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-10">
            <div>
              <h4 className="eyebrow mb-4">Category</h4>
              <ul className="space-y-2.5">
                {CATEGORIES.map((c) => (
                  <li key={c}>
                    <button
                      onClick={() => updateParam('category', category === c ? '' : c)}
                      className={`text-sm transition-colors ${category === c ? 'text-amber-dark font-medium' : 'text-ink/60 hover:text-ink'}`}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="eyebrow mb-4">Skin Type</h4>
              <ul className="space-y-2.5">
                {SKIN_TYPES.map((s) => (
                  <li key={s}>
                    <button
                      onClick={() => updateParam('skinType', skinType === s ? '' : s)}
                      className={`text-sm transition-colors ${skinType === s ? 'text-amber-dark font-medium' : 'text-ink/60 hover:text-ink'}`}
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {hasFilters && (
              <button onClick={clearFilters} className="btn-ghost text-xs">
                <X size={12} /> Clear all filters
              </button>
            )}
          </div>
        </aside>

        <div>
          <div className="hidden lg:flex justify-end mb-8">
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="border border-ink/15 bg-transparent px-4 py-2.5 text-xs uppercase tracking-wide outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          {loading ? <Loader label="Loading products" /> : <ProductGrid products={products} />}

          {meta.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-16">
              {Array.from({ length: meta.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`h-9 w-9 text-sm border ${p === page ? 'bg-ink text-parchment border-ink' : 'border-ink/15 text-ink/60 hover:border-ink/40'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" onClick={() => setFiltersOpen(false)}>
          <div className="absolute top-0 right-0 h-full w-[85%] max-w-xs bg-parchment p-8 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <span className="font-display text-xl">Filters</span>
              <button onClick={() => setFiltersOpen(false)}><X size={20} /></button>
            </div>
            <h4 className="eyebrow mb-4">Category</h4>
            <ul className="space-y-3 mb-8">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button onClick={() => updateParam('category', category === c ? '' : c)} className={`text-sm ${category === c ? 'text-amber-dark font-medium' : 'text-ink/60'}`}>
                    {c}
                  </button>
                </li>
              ))}
            </ul>
            <h4 className="eyebrow mb-4">Skin Type</h4>
            <ul className="space-y-3">
              {SKIN_TYPES.map((s) => (
                <li key={s}>
                  <button onClick={() => updateParam('skinType', skinType === s ? '' : s)} className={`text-sm ${skinType === s ? 'text-amber-dark font-medium' : 'text-ink/60'}`}>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
