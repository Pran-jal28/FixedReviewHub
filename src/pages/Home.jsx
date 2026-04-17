import { useState, useEffect, useRef } from 'react';
import { productService } from '../api/productService';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { TrendingUp, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Resizable Sidebar State
  const [sidebarWidth, setSidebarWidth] = useState(256); // 256px = w-64
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing || !sidebarRef.current) return;
      const sidebarLeft = sidebarRef.current.getBoundingClientRect().left;
      let newWidth = e.clientX - sidebarLeft;
      if (newWidth < 200) newWidth = 200; // Min width
      if (newWidth > 500) newWidth = 500; // Max width
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const startResizing = (e) => {
    e.preventDefault();
    setIsResizing(true);
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const [all, trending, newArrivals] = await Promise.all([
          productService.getAllProducts(),
          productService.getTrendingProducts(),
          productService.getNewProducts(),
        ]);
        setProducts(all);
        setTrendingProducts(trending);
        setNewProducts(newArrivals);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="flex">
      {/* Desktop Sidebar */}
      <div 
        ref={sidebarRef}
        className="hidden lg:block flex-shrink-0 relative border-r border-gray-100"
        style={{ width: `${sidebarWidth}px` }}
      >
        <div className="sticky top-20">
          <Sidebar isOpen={true} isStatic={true} onClose={() => {}} />
        </div>
        
        {/* Resizer Handle */}
        <div 
          onMouseDown={startResizing}
          className={`absolute top-0 -right-2 w-4 h-full cursor-col-resize z-10 flex flex-col justify-center items-center transition-colors ${isResizing ? 'bg-primary-50' : 'hover:bg-primary-50/50'}`}
        >
          <div className={`h-12 w-1 rounded-full transition-colors ${isResizing ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Hero Carousel */}
        <HeroCarousel products={products.slice(0, 5)} />

        {/* Trending Section */}
        <section id="trending" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <TrendingUp className="text-orange-600" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
                  <p className="text-gray-500">Most popular products this week</p>
                </div>
              </div>
              <Link to="/trending" className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium">
                View All <ChevronRight size={20} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals Section */}
        <section id="new" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <Sparkles className="text-primary-600" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
                  <p className="text-gray-500">Check out the latest products</p>
                </div>
              </div>
              <Link to="/new" className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium">
                View All <ChevronRight size={20} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Categories Preview */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Electronics', 'Fashion', 'Home', 'Gaming'].map((category) => (
                <Link
                  key={category}
                  to={`/category/${category}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-white font-semibold text-lg">{category}</h3>
                    <span className="text-white/80 text-sm group-hover:underline">Explore →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;