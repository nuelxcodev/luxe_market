import React, { useEffect, useState, useRef } from 'react';
import { Search, SlidersHorizontal, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import { Product } from '../types';

const ITEMS_PER_PAGE = 8;

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  // Autocomplete state
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      setFilteredProducts(data);
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    let result = products;

    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    setFilteredProducts(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchQuery, selectedCategory, products]);

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 0) {
      const lowerQuery = query.toLowerCase();
      const matches = new Set<string>();

      // Prioritize categories matching the query
      products.forEach(p => {
        if (p.category.toLowerCase().includes(lowerQuery)) {
          matches.add(p.category);
        }
      });
      
      // Then matching titles
      products.forEach(p => {
        if (p.title.toLowerCase().includes(lowerQuery)) {
          matches.add(p.title);
        }
      });

      setSuggestions(Array.from(matches).slice(0, 5));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <div className="flex flex-col gap-10">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">The Collection</h1>
          <p className="text-zinc-500 dark:text-zinc-400 font-light">Explore our latest arrivals, designed to elevate your everyday with unmatched quality and style.</p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-y border-zinc-200 dark:border-zinc-800 py-6 gap-6 sticky top-20 bg-white/95 dark:bg-dark-bg/95 backdrop-blur z-40 transition-colors duration-300">
            {/* Search Bar with Autocomplete */}
            <div className="relative w-full md:w-96" ref={searchContainerRef}>
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-8 pr-4 py-2 bg-transparent border-none focus:ring-0 text-zinc-900 dark:text-white placeholder-zinc-400 text-sm border-b border-zinc-200 dark:border-zinc-700"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={() => {
                        if (suggestions.length > 0) setShowSuggestions(true);
                    }}
                    autoComplete="off"
                />
                
                {/* Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg shadow-xl overflow-hidden z-50 animate-fade-in">
                        {suggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="w-full text-left px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-brand-600 dark:hover:text-white transition-colors flex items-center"
                            >
                                <Search className="w-3 h-3 mr-3 text-zinc-400" />
                                {/* Highlight matching part could go here, but keeping it simple for now */}
                                {suggestion}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex items-center gap-4">
                 <div className="relative group">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="appearance-none pl-4 pr-10 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white text-sm font-medium focus:outline-none focus:border-brand-600 cursor-pointer w-full md:w-48 uppercase tracking-wide"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
                 </div>
            </div>
        </div>

        {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {[1,2,3,4,5,6,7,8].map(i => (
                    <div key={i} className="animate-pulse">
                        <div className="bg-zinc-100 dark:bg-zinc-800 aspect-[4/5] w-full mb-4"></div>
                        <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded w-1/4"></div>
                    </div>
                ))}
            </div>
        ) : (
            <>
                {filteredProducts.length === 0 ? (
                    <div className="text-center py-24">
                        <p className="text-zinc-500 dark:text-zinc-400 text-lg font-light">No products found matching your criteria.</p>
                        <button 
                            onClick={() => {setSearchQuery(''); setSelectedCategory('All')}}
                            className="mt-6 text-brand-600 hover:text-brand-500 font-medium uppercase tracking-wide text-sm border-b border-brand-600 pb-1"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                            {paginatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center mt-16 gap-2">
                                <button
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-md disabled:opacity-30 disabled:cursor-not-allowed hover:border-brand-600 hover:text-brand-600 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => goToPage(page)}
                                        className={`w-10 h-10 flex items-center justify-center text-sm font-bold rounded-md transition-colors ${
                                            currentPage === page 
                                            ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900' 
                                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-md disabled:opacity-30 disabled:cursor-not-allowed hover:border-brand-600 hover:text-brand-600 transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </>
        )}
      </div>
    </div>
  );
};

export default ProductList;