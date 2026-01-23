import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchProducts } from '@/store/slices/productSlice';
import ProductCard from '@/components/ProductCard';
import Loading from '@/components/Loading';
import type { ProductFilter } from '@/types';

const ProductListPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useAppDispatch();
    const { products, loading } = useAppSelector((state) => state.products);

    const [filters, setFilters] = useState<ProductFilter>({
        searchTerm: searchParams.get('search') || '',
        gender: searchParams.get('gender') || undefined,
        categoryId: searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined,
        minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
        maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
        sortBy: searchParams.get('sortBy') || 'newest',
        page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
        pageSize: 20,
    });

    // Sync filters with URL params when they change
    useEffect(() => {
        const newFilters: ProductFilter = {
            searchTerm: searchParams.get('search') || '',
            gender: searchParams.get('gender') || undefined,
            categoryId: searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined,
            minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
            maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
            sortBy: searchParams.get('sortBy') || 'newest',
            page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
            pageSize: 20,
        };
        console.log('URL params changed:', Object.fromEntries(searchParams.entries()));
        console.log('New filters:', newFilters);
        setFilters(newFilters);
    }, [searchParams]);

    useEffect(() => {
        console.log('Fetching products with filters:', filters);
        dispatch(fetchProducts(filters));
    }, [dispatch, filters]);

    const handleFilterChange = (key: keyof ProductFilter, value: any) => {
        const newFilters = { ...filters, [key]: value, page: 1 };
        setFilters(newFilters);

        // Update URL
        const params = new URLSearchParams();
        Object.entries(newFilters).forEach(([k, v]) => {
            if (v !== undefined && v !== '') {
                params.set(k, String(v));
            }
        });
        setSearchParams(params);
    };

    const handlePageChange = (newPage: number) => {
        setFilters({ ...filters, page: newPage });
        window.scrollTo(0, 0);
    };

    if (loading && !products) {
        return (
            <div className="pt-20">
                <Loading />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-4">
                {/* Page Title */}
                <div className="mb-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-2"
                        style={{
                            textShadow: '0 0 30px #06b6d4, 0 0 60px #06b6d4',
                            WebkitTextStroke: '1px #06b6d4'
                        }}>
                        {filters.gender ? filters.gender.toUpperCase() :
                            filters.categoryId === 3 ? 'SHOES' :
                                filters.categoryId === 4 ? 'CLOTHING' :
                                    'ALL PRODUCTS'}
                    </h1>
                    <p className="text-cyan-300">
                        {products?.totalCount || 0} products found
                    </p>
                </div>

                <div className="flex gap-8">
                    {/* Filters Sidebar */}
                    <aside className="w-64 flex-shrink-0 hidden lg:block">
                        <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/30 rounded-lg p-6 sticky top-24"
                            style={{
                                boxShadow: '0 0 30px rgba(6, 182, 212, 0.2)'
                            }}>
                            <h3 className="text-lg font-black text-white mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">FILTERS</h3>

                            {/* Gender Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold mb-2 text-cyan-300 text-sm">GENDER</h4>
                                <select
                                    value={filters.gender || ''}
                                    onChange={(e) => handleFilterChange('gender', e.target.value || undefined)}
                                    className="w-full px-4 py-2 bg-white/10 border border-cyan-500/30 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                >
                                    <option value="" className="bg-gray-900">All</option>
                                    <option value="Men" className="bg-gray-900">Men</option>
                                    <option value="Women" className="bg-gray-900">Women</option>
                                    <option value="Unisex" className="bg-gray-900">Unisex</option>
                                </select>
                            </div>

                            {/* Price Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold mb-2 text-cyan-300 text-sm">PRICE RANGE</h4>
                                <div className="space-y-2">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={filters.minPrice || ''}
                                        onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                                        className="w-full px-4 py-2 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={filters.maxPrice || ''}
                                        onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                                        className="w-full px-4 py-2 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                                    />
                                </div>
                            </div>

                            {/* Sort By */}
                            <div className="mb-6">
                                <h4 className="font-semibold mb-2">Sort By</h4>
                                <select
                                    value={filters.sortBy || ''}
                                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                    className="input-field"
                                >
                                    <option value="newest">Newest</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="popular">Most Popular</option>
                                </select>
                            </div>

                            <button
                                onClick={() => {
                                    setFilters({ page: 1, pageSize: 20 });
                                    setSearchParams({});
                                }}
                                className="btn-secondary w-full"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <main className="flex-1">
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold mb-2">
                                {filters.gender ? `${filters.gender}'s Products` : 'All Products'}
                            </h1>
                            <p className="text-gray-600">
                                {products?.totalCount || 0} products found
                            </p>
                        </div>

                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
                            </div>
                        ) : products && products.items.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {products.items.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {products.totalPages > 1 && (
                                    <div className="mt-8 flex justify-center gap-2">
                                        <button
                                            onClick={() => handlePageChange(filters.page! - 1)}
                                            disabled={filters.page === 1}
                                            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Previous
                                        </button>
                                        <span className="px-4 py-2">
                                            Page {filters.page} of {products.totalPages}
                                        </span>
                                        <button
                                            onClick={() => handlePageChange(filters.page! + 1)}
                                            disabled={filters.page === products.totalPages}
                                            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-600 text-lg">No products found. Try adjusting your filters.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ProductListPage;
