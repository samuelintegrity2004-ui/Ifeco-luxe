import { useEffect, useState } from 'react';
import { productApi } from '../api/productApi';

export const useProducts = (params = {}) => {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ total: 0, pages: 1, page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    productApi
      .getAll(params)
      .then(({ data }) => {
        if (!active) return;
        setProducts(data.products);
        setMeta({ total: data.total, pages: data.pages, page: data.page });
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || 'Could not load products');
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  return { products, meta, loading, error };
};
