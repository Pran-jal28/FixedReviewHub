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

  const [sidebarWidth, setSidebarWidth] = useState(256);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing || !sidebarRef.current) return;
      const sidebarLeft = sidebarRef.current.getBoundingClientRect().left;
      let newWidth = e.clientX - sidebarLeft;
      if (newWidth < 200) newWidth = 200;
      if (newWidth > 500) newWidth = 500;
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

  // ✅ FIXED DATA FETCH (NO FAKE APIs)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const allProducts = await productService.getAllProducts();

        setProducts(allProducts);

        // TEMP: derive trending & new from same data
        setTrendingProducts(allProducts.slice(0, 4));
        setNewProducts(allProducts.slice(4, 8));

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
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className="hidden lg:block flex-shrink-0 relative border-r border-gray-100"
        style={{ width: `${sidebarWidth}px` }}
      >
        <div className="sticky top-20">
          <Sidebar isOpen={true} isStatic={true} onClose={() => {}} />
        </div>

        <div
          onMouseDown={startResizing}
          className={`absolute top-0 -right-2 w-4 h-full cursor-col-resize z-10 flex justify-center items-center ${isResizing ? 'bg-primary-50' : 'hover:bg-primary-50/50'}`}
        >
          <div className={`h-12 w-1 rounded-full ${isResizing ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1">
        <HeroCarousel products={products.slice(0, 5)} />

        {/* Trending */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* New */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">New Arrivals</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;