import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Filter, X, Search, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import {
  setSearchQuery,
  setCategoryFilter,
  setSortOption,
  applyFilters,
} from '../features/products/productsSlice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'Men', 'Women', 'Accessories'];

const Shop = () => {
  const containerRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { category: urlCategory } = useParams();

  const { filteredItems, searchQuery, categoryFilter, sortOption } =
    useSelector((state) => state.products);

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Sync URL parameter (/shop/:category) to Redux state
  useEffect(() => {
    if (urlCategory) {
      const formattedCategory =
        urlCategory.charAt(0).toUpperCase() + urlCategory.slice(1).toLowerCase();
      dispatch(setCategoryFilter(formattedCategory));
    } else {
      dispatch(setCategoryFilter('All'));
    }
  }, [urlCategory, dispatch]);

  // Re-apply filters whenever search, category, or sort state changes
  useEffect(() => {
    dispatch(applyFilters());
  }, [searchQuery, categoryFilter, sortOption, dispatch]);

  // GSAP Animations & ScrollTriggers
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Load Animation
      gsap.fromTo(
        '.shop-header > *',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );

      // 2. Filter Tabs Animation
      gsap.fromTo(
        '.filter-tab-item',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
      );

      // 3. Sidebar & Product Grid ScrollTrigger Animation
      gsap.fromTo(
        '.shop-content-anim',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.shop-main-section',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [categoryFilter]);

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleCategory = (category) => {
    if (category === 'All') {
      navigate('/shop');
    } else {
      navigate(`/shop/${category.toLowerCase()}`);
    }
    setIsFilterOpen(false);
  };

  const clearFilters = () => {
    dispatch(setSearchQuery(''));
    navigate('/shop');
  };

  const isFiltering =
    searchQuery || (categoryFilter && categoryFilter !== 'All');

  return (
    <div ref={containerRef} className="w-full bg-light dark:bg-dark text-primary dark:text-secondary min-h-screen py-12 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-8 shop-header">
          <span className="text-xs font-bold tracking-[0.25em] uppercase mb-2 text-accent block">HAUTE COUTURE</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold uppercase tracking-wider mb-4">
            Collection
          </h1>
          <div className="w-16 h-1 bg-accent mx-auto mb-3 rounded-full"></div>
        </div>

        {/* Quick Category Buttons / Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`filter-tab-item px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                categoryFilter.toLowerCase() === cat.toLowerCase()
                  ? 'bg-accent text-dark shadow-md scale-105'
                  : 'border border-muted/30 hover:border-accent hover:text-accent'
              }`}
            >
              {cat === 'All' ? 'All Collections' : cat}
            </button>
          ))}
        </div>

        <div className="shop-main-section flex flex-col lg:flex-row gap-8 items-start">
          {/* Mobile Filter Toggle */}
          <button
            className="lg:hidden shop-content-anim w-full flex items-center justify-center gap-2 border border-accent py-3 uppercase tracking-widest text-sm font-semibold rounded-lg bg-muted/5 text-primary dark:text-secondary"
            onClick={() => setIsFilterOpen(true)}
          >
            <Filter size={18} /> Filters &amp; Sorting
          </button>

          {/* Sidebar / Filter Panel (Scrollbar Removed on Desktop) */}
          <aside
            className={`fixed inset-0 z-50 bg-light dark:bg-dark p-6 transition-transform duration-300
              lg:static lg:translate-x-0 lg:p-6 lg:w-64 lg:block lg:z-auto lg:border lg:border-muted/20 lg:rounded-2xl lg:bg-muted/5
              ${isFilterOpen ? 'translate-x-0 overflow-y-auto' : '-translate-x-full lg:overflow-visible'}`}
          >
            <div className="flex justify-between items-center lg:hidden mb-6">
              <h2 className="text-xl font-bold uppercase tracking-wider">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)} aria-label="Close filters">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6 shop-content-anim">
              {/* Search Input */}
              <div>
                <h3 className="text-[11px] font-bold mb-2 uppercase tracking-wider text-accent">Search</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products…"
                    value={searchQuery}
                    onChange={handleSearch}
                    className="w-full border border-muted/30 bg-light dark:bg-dark px-3.5 py-2 pl-9 focus:outline-none focus:border-accent text-xs rounded-lg transition-colors"
                  />
                  <Search size={15} className="absolute left-3 top-2.5 text-muted" />
                </div>
              </div>

              {/* Categories List */}
              <div>
                <h3 className="text-[11px] font-bold mb-2 uppercase tracking-wider text-accent">Category</h3>
                <ul className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => handleCategory(cat)}
                        className={`text-xs uppercase tracking-widest transition-colors block py-0.5 ${
                          categoryFilter.toLowerCase() === cat.toLowerCase()
                            ? 'text-accent font-bold pl-2 border-l-2 border-accent'
                            : 'hover:text-accent text-primary/80 dark:text-secondary/80'
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sort Dropdown */}
              <div>
                <h3 className="text-[11px] font-bold mb-2 uppercase tracking-wider text-accent">Sort By</h3>
                <select
                  value={sortOption}
                  onChange={(e) => dispatch(setSortOption(e.target.value))}
                  className="w-full border border-muted/30 bg-light dark:bg-dark px-3 py-2 focus:outline-none focus:border-accent appearance-none cursor-pointer text-xs rounded-lg transition-colors"
                >
                  <option value="newest" className="dark:bg-dark">Newest First</option>
                  <option value="price-low" className="dark:bg-dark">Price: Low → High</option>
                  <option value="price-high" className="dark:bg-dark">Price: High → Low</option>
                </select>
              </div>

              {/* Clear Filters */}
              {isFiltering && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-[11px] text-muted hover:text-accent transition-colors uppercase tracking-wider font-semibold underline pt-1"
                >
                  <RefreshCw size={13} /> Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1 min-w-0 shop-content-anim w-full">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-2 border-b border-muted/20 pb-4">
              <p className="text-xs uppercase tracking-widest text-muted font-medium">
                Showing <span className="font-bold text-primary dark:text-secondary">{filteredItems.length}</span> luxury product{filteredItems.length !== 1 ? 's' : ''}
              </p>
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {filteredItems.name ? null : filteredItems.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-muted/5 rounded-2xl border border-muted/20">
                <div className="text-5xl mb-4">🔍</div>
                <h2 className="text-xl font-serif font-bold uppercase mb-2">No products found</h2>
                <p className="text-muted text-sm mb-8 font-light">
                  Try adjusting your search query or removing active category filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-accent text-dark px-8 py-3.5 uppercase tracking-widest text-xs font-bold hover:bg-primary hover:text-light dark:hover:bg-secondary dark:hover:text-dark transition-all rounded shadow-lg"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;