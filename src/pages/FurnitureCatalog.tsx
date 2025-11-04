import React, { useEffect, useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductGrid } from '../components/Furniture/ProductGrid';
import { CategorySlider } from '../components/Furniture/CategorySlider';
import { QuickViewModal } from '../components/Furniture/QuickViewModal';
import { StickyTopBar } from '../components/Furniture/StickyTopBar';
import { FurnitureCategoryNav } from '../components/Furniture/FurnitureCategoryNav';
import { SectionNav } from '../components/Furniture/SectionNav';
import { ChevronRightIcon, HelpCircleIcon } from 'lucide-react';
// Mock data
const categories = [{
  id: 'new-arrivals',
  title: 'New Arrivals',
  description: 'Our latest pieces, crafted with exceptional materials and timeless design'
}, {
  id: 'living-room',
  title: 'Living Room',
  description: 'Elegant sofas, coffee tables, and accent pieces for your main living space'
}, {
  id: 'bedroom',
  title: 'Bedroom',
  description: 'Restful beds, nightstands, and dressers for your personal sanctuary'
}, {
  id: 'dining',
  title: 'Dining',
  description: 'Sophisticated dining tables, chairs, and sideboards for memorable gatherings'
}, {
  id: 'storage',
  title: 'Storage & Cabinets',
  description: 'Functional yet beautiful storage solutions for an organized home'
}, {
  id: 'lighting',
  title: 'Lighting',
  description: 'Statement lighting pieces that transform your space with ambiance'
}, {
  id: 'outdoor',
  title: 'Outdoor',
  description: 'Weather-resistant furniture that brings indoor comfort to outdoor spaces'
}, {
  id: 'office',
  title: 'Office',
  description: 'Ergonomic desks, chairs, and storage for a productive workspace'
}, {
  id: 'accessories',
  title: 'Accessories',
  description: 'Finishing touches that complete your interior design vision'
}];
// Section navigation data
const sectionNavItems = [{
  id: 'all',
  label: 'All'
}, {
  id: 'furniture',
  label: 'Furniture'
}, {
  id: 'homedesign',
  label: 'Homedesign'
}, {
  id: 'new',
  label: 'New'
}, {
  id: 'awesome',
  label: 'Awesome'
}, {
  id: 'deco',
  label: 'Deco'
}];
export default function FurnitureCatalog() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeView, setActiveView] = useState('grid');
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [sortOption, setSortOption] = useState('popularity');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const openQuickView = product => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
    document.body.style.overflow = 'hidden';
  };
  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    document.body.style.overflow = 'auto';
  };
  return <div className="min-h-screen bg-white w-full">
      {/* Hero Section */}
      <section id="all" className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <motion.div initial={{
        scale: 1.05
      }} animate={{
        scale: 1
      }} transition={{
        duration: 1.5,
        ease: 'easeOut'
      }} className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')"
      }}></motion.div>
        <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center relative z-20">
          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="text-4xl md:text-6xl font-serif text-white mb-4 text-center">
            Furniture
          </motion.h1>
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="text-lg md:text-xl text-white/90 max-w-2xl text-center">
            Handcrafted masterpieces that elevate your living space. Each piece
            is meticulously created with premium materials and can be customized
            to your exact specifications.
          </motion.p>
        </div>
      </section>
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm">
            <Link to="/" className="text-gray-600 hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRightIcon size={16} className="mx-2 text-gray-400" />
            <span className="text-gray-900 font-medium">Furniture</span>
          </div>
        </div>
      </div>
      {/* Category Navigation Header */}
      <FurnitureCategoryNav />
      {/* Section Navigation */}
      <SectionNav sections={sectionNavItems} />
      {/* Sticky Top Bar */}
      <StickyTopBar isScrolled={isScrolled} sortOption={sortOption} setSortOption={setSortOption} activeView={activeView} setActiveView={setActiveView} itemsPerPage={itemsPerPage} setItemsPerPage={setItemsPerPage} />
      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Furniture Section */}
        <div id="furniture" className="pt-16 mt-4">
          <h2 className="text-3xl font-serif text-primary mb-8">
            Popular Furniture
          </h2>
          <CategorySlider title="Living Room" description="Elegant sofas, coffee tables, and accent pieces for your main living space" onQuickView={openQuickView} />
        </div>
        {/* Homedesign Section */}
        <div id="homedesign" className="pt-16 mt-12">
          <h2 className="text-3xl font-serif text-primary mb-8">Home Design</h2>
          <CategorySlider title="Bedroom" description="Restful beds, nightstands, and dressers for your personal sanctuary" onQuickView={openQuickView} />
        </div>
        {/* New Section */}
        <div id="new" className="pt-16 mt-12">
          <h2 className="text-3xl font-serif text-primary mb-8">
            New Arrivals
          </h2>
          <CategorySlider title="New Arrivals" description="Our latest pieces, crafted with exceptional materials and timeless design" onQuickView={openQuickView} />
        </div>
        {/* Awesome Section */}
        <div id="awesome" className="pt-16 mt-12">
          <h2 className="text-3xl font-serif text-primary mb-8">
            Awesome Collections
          </h2>
          <CategorySlider title="Dining" description="Sophisticated dining tables, chairs, and sideboards for memorable gatherings" onQuickView={openQuickView} />
        </div>
        {/* Deco Section */}
        <div id="deco" className="pt-16 mt-12">
          <h2 className="text-3xl font-serif text-primary mb-8">
            Decorative Pieces
          </h2>
          <CategorySlider title="Accessories" description="Finishing touches that complete your interior design vision" onQuickView={openQuickView} />
        </div>
        {/* All Products Grid Section */}
        <div className="border-t border-gray-100 pt-16 mt-16">
          <h2 className="text-3xl font-serif text-primary mb-8">
            All Furniture
          </h2>
          <ProductGrid columns={activeView === 'grid' ? 4 : 1} onQuickView={openQuickView} itemsPerPage={itemsPerPage} />
          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <button className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-md">
              Load More
            </button>
          </div>
        </div>
        {/* SEO Content */}
        <div className="mt-24 mb-16 border-t border-gray-100 pt-12">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-serif text-primary mb-4">
              Handcrafted Luxury Furniture
            </h2>
            <p className="text-gray-700 mb-4">
              At Mahogany Masterpieces, we believe that exceptional furniture is
              more than just functional—it's an expression of your personal
              style and a foundation for life's most cherished moments. Each
              piece in our collection is meticulously handcrafted by master
              artisans using traditional techniques passed down through
              generations.
            </p>
            <p className="text-gray-700 mb-4">
              We source only the finest materials—premium hardwoods, natural
              stone, and top-grain leathers—ensuring that every item meets our
              exacting standards for quality and durability. Our furniture is
              designed to become family heirlooms, growing more beautiful with
              age and telling the story of your home for generations to come.
            </p>
            <p className="text-gray-700">
              Beyond our standard collection, we offer bespoke customization
              services to create furniture that perfectly fits your space and
              reflects your unique vision. From custom dimensions to special
              finishes, our design team works closely with you to bring your
              ideas to life with uncompromising craftsmanship.
            </p>
          </div>
        </div>
      </div>
      {/* Quick View Modal */}
      {isQuickViewOpen && <QuickViewModal product={quickViewProduct} isOpen={isQuickViewOpen} onClose={closeQuickView} />}
      {/* Help Chat Bubble */}
      <div className="fixed bottom-6 right-6 z-30">
        <button onClick={() => setIsHelpOpen(!isHelpOpen)} className="bg-white shadow-lg w-12 h-12 rounded-full flex items-center justify-center hover:shadow-xl transition-shadow duration-300" aria-label="Get help">
          <HelpCircleIcon size={24} className="text-primary" />
        </button>
        <AnimatePresence>
          {isHelpOpen && <motion.div initial={{
          opacity: 0,
          y: 10,
          scale: 0.95
        }} animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }} exit={{
          opacity: 0,
          y: 10,
          scale: 0.95
        }} transition={{
          duration: 0.2
        }} className="absolute bottom-16 right-0 bg-white shadow-xl rounded-md p-4 w-64">
              <h3 className="font-medium text-gray-900 mb-2">
                Need assistance?
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Our design consultants are here to help with your furniture
                selection.
              </p>
              <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors">
                Chat with us
              </button>
            </motion.div>}
        </AnimatePresence>
      </div>
    </div>;
}