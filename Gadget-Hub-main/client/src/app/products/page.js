'use client';

import { useState, useEffect, Suspense, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { fetchProducts } from '@/services/api';
import ProductCard from '@/components/ProductCard';
import { Filter, RefreshCw } from 'lucide-react';

const DEFAULT_MAX_PRICE = '300000';

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [filters, setFilters] = useState({
    brand: '',
    category: categoryParam || '',
    ram: '',
    storage: '',
    priceMax: DEFAULT_MAX_PRICE,
  });

  useEffect(() => {
    setFilters((previous) => ({
      ...previous,
      category: categoryParam || '',
    }));
  }, [categoryParam]);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const { data } = await fetchProducts(filters);
      setProducts(Array.isArray(data) ? data : []);
    } catch (requestError) {
      console.error('Error fetching products:', requestError);
      setProducts([]);
      setError('Products could not be loaded. Please check the API connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts, reloadKey]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((previous) => ({ ...previous, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      brand: '',
      category: '',
      ram: '',
      storage: '',
      priceMax: DEFAULT_MAX_PRICE,
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <aside className="w-full md:w-64 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Filter size={20} /> Filters
          </h2>
          <button onClick={clearFilters} className="text-sm text-blue-500 hover:underline">
            Clear All
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400" htmlFor="brand">Brand</label>
          <select
            id="brand"
            name="brand"
            value={filters.brand}
            onChange={handleFilterChange}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
          >
            <option value="">All Brands</option>
            <option value="Apple">Apple</option>
            <option value="Samsung">Samsung</option>
            <option value="Google">Google</option>
            <option value="OnePlus">OnePlus</option>
            <option value="HP">HP</option>
            <option value="Dell">Dell</option>
            <option value="Lenovo">Lenovo</option>
            <option value="Logitech">Logitech</option>
            <option value="Anker">Anker</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400" htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
          >
            <option value="">All Categories</option>
            <option value="Mobile">Mobile</option>
            <option value="Laptop">Laptop</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400" htmlFor="ram">RAM</label>
          <select
            id="ram"
            name="ram"
            value={filters.ram}
            onChange={handleFilterChange}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
          >
            <option value="">All</option>
            <option value="8GB">8GB</option>
            <option value="12GB">12GB</option>
            <option value="16GB">16GB</option>
            <option value="32GB">32GB</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400" htmlFor="priceMax">
            Max Price (৳{Number(filters.priceMax).toLocaleString()})
          </label>
          <input
            id="priceMax"
            type="range"
            name="priceMax"
            min="10000"
            max="300000"
            step="5000"
            value={filters.priceMax}
            onChange={handleFilterChange}
            className="w-full"
          />
        </div>
      </aside>

      <div className="flex-grow min-w-0">
        {loading ? (
          <div className="flex justify-center py-20" role="status" aria-label="Loading products">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-red-900/60">
            <h3 className="text-xl font-bold mb-2">Unable to load products</h3>
            <p className="text-slate-400 mb-6">{error}</p>
            <button
              onClick={() => setReloadKey((value) => value + 1)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <RefreshCw size={18} /> Try Again
            </button>
          </div>
        ) : products.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800">
            <h3 className="text-xl font-bold mb-2">No products found</h3>
            <p className="text-slate-400">Try changing or clearing the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={(
        <div className="flex justify-center py-40">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
        </div>
      )}
    >
      <ProductsContent />
    </Suspense>
  );
}
