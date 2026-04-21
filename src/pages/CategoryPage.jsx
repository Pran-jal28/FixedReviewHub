import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../api/productService';
import ProductCard from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

const CategoryPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // ✅ fetch all products first
        const allProducts = await productService.getAllProducts();

        // ✅ filter on frontend (safe)
        const filtered = allProducts.filter(
          (p) => p.category?.toLowerCase() === category.toLowerCase()
        );

        setProducts(filtered);
      } catch (error) {
        console.error('Failed to fetch category products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">

        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <span>Home</span>
          <ChevronRight size={16} />
          <span className="text-gray-900 font-medium">{category}</span>
        </nav>

        <h1 className="text-3xl font-bold mb-2">{category}</h1>
        <p className="mb-6 text-gray-600">{products.length} products found</p>

        {products.length === 0 ? (
          <p>No products found in this category</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default CategoryPage;