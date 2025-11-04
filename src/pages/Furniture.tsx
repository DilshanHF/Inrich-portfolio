import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Furniture/Breadcrumbs';
import { FilterPanel } from '../components/Furniture/FilterPanel';
import { ProductGrid } from '../components/Furniture/ProductGrid';
import { SEOCopyBlock } from '../components/Furniture/SEOCopyBlock';
import { Pagination } from '../components/Furniture/Pagination';
import { QuickViewModal } from '../components/Furniture/QuickViewModal';
import { MobileFilterButton } from '../components/Furniture/MobileFilterButton';
import { MobileCart } from '../components/Furniture/MobileCart';
export default function FurnitureCategoryPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeView, setActiveView] = useState<'three-col' | 'four-col'>('three-col');
  const [sortOption, setSortOption] = useState('default');
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);
  const openQuickView = product => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };
  const closeQuickView = () => {
    setIsQuickViewOpen(false);
  };
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return <div className="min-h-screen bg-white w-full">
      {/* Breadcrumbs */}
      <Breadcrumbs />
      {/* Category Hero Strip */}
      <div className="relative w-full h-[420px] md:h-[260px] bg-white overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1601084881623-cdf9a8ea242c?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')"
      }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E]/10 to-transparent" />
        <div className="container mx-auto px-4 md:px-8 h-full flex flex-col justify-center relative z-10">
          <h1 className="font-serif text-3xl md:text-5xl text-[#0E0E0E] mb-4 tracking-wide">
            BEDS & BEDSIDE TABLES
          </h1>
          <p className="max-w-2xl text-[#0E0E0E]/90 text-base md:text-lg mb-8">
            Handcrafted with precision and care, our beds and bedside tables are
            made from premium solid wood, designed to last generations with
            timeless elegance and unmatched durability.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-[#780202] text-[#F4EEE6] font-medium hover:bg-[#5e0202] transition-colors duration-150">
              All Beds
            </button>
            <button className="px-6 py-3 border border-[#780202] text-[#780202] font-medium hover:bg-[#780202]/5 transition-colors duration-150">
              Bedside Tables
            </button>
          </div>
        </div>
      </div>
      {/* Content Container */}
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden sticky top-4 z-20 mb-4">
            <MobileFilterButton isOpen={isFilterOpen} onClick={toggleFilter} activeFiltersCount={5} />
          </div>
          {/* Left Filter Panel */}
          <FilterPanel isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
          {/* Right Product Section */}
          <div className="flex-1">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
              <div className="text-[#0E0E0E] text-lg font-medium">36 items</div>
              <div className="flex items-center gap-6">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select className="appearance-none bg-transparent border-b border-[#0E0E0E]/30 py-1 pr-8 pl-2 focus:outline-none focus:border-[#C59A48]" value={sortOption} onChange={e => setSortOption(e.target.value)}>
                    <option value="default">Default</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="bestselling">Bestselling</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#0E0E0E]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                </div>
                {/* View Toggle */}
                <div className="hidden md:flex items-center gap-2 border border-[#0E0E0E]/20 rounded p-1">
                  <button className={`p-1 ${activeView === 'three-col' ? 'bg-[#0E0E0E]/10' : ''}`} onClick={() => setActiveView('three-col')} aria-label="Three column view">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="5" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                      <rect x="9.5" y="3" width="5" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                      <rect x="16" y="3" width="5" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                    </svg>
                  </button>
                  <button className={`p-1 ${activeView === 'four-col' ? 'bg-[#0E0E0E]/10' : ''}`} onClick={() => setActiveView('four-col')} aria-label="Four column view">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="3" width="4" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                      <rect x="8" y="3" width="4" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                      <rect x="14" y="3" width="4" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                      <rect x="20" y="3" width="4" height="18" rx="1" stroke="#0E0E0E" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
                {/* In-Stock Toggle */}
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="instock-toggle" checked={showOnlyInStock} onChange={() => setShowOnlyInStock(!showOnlyInStock)} className="h-4 w-4 accent-[#780202]" />
                  <label htmlFor="instock-toggle" className="text-sm text-[#0E0E0E]">
                    Show only in-stock
                  </label>
                </div>
              </div>
            </div>
            {/* Product Grid */}
            <ProductGrid columns={activeView === 'three-col' ? 3 : 4} onQuickView={openQuickView} />
            {/* SEO Copy Block */}
            <SEOCopyBlock />
            {/* Pagination */}
            <Pagination currentPage={1} totalPages={4} />
          </div>
        </div>
      </div>
      {/* Quick View Modal */}
      {isQuickViewOpen && <QuickViewModal product={quickViewProduct} isOpen={isQuickViewOpen} onClose={closeQuickView} />}
      {/* Mobile Cart Bar */}
      <div className="lg:hidden">
        <MobileCart itemCount={3} total="Rs. 745,000" />
      </div>
    </div>;
}