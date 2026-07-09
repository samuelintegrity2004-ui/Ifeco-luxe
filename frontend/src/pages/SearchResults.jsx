import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/ui/Loader';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products, loading, meta } = useProducts({ keyword: query, limit: 24 });

  return (
    <div className="container-page py-14">
      <p className="eyebrow mb-3">Search Results</p>
      <h1 className="font-display text-4xl text-ink">
        {query ? `Results for "${query}"` : 'All Products'}
      </h1>
      <p className="text-ink/50 mt-2 mb-12">{meta.total} products found</p>
      {loading ? <Loader label="Searching" /> : <ProductGrid products={products} />}
    </div>
  );
};

export default SearchResults;
