import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../api/productService';
import { reviewService } from '../api/reviewService';
import { useAuth } from '../context/AuthContext';
import StarWidget from '../components/StarWidget';
import ReviewCard from '../components/ReviewCard';
import ReviewForm from '../components/ReviewForm';

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const productData = await productService.getProductById(id);
      const reviewsData = await reviewService.getReviewsByProductId(id);

      setProduct(productData);
      setReviews(reviewsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleReviewSubmitted = async () => {
    await fetchData();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!product || !product.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-bold">Product Not Found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

          <div>
            <img
              src={"https://via.placeholder.com/400"}
              alt={product.name}
              className="w-full rounded-xl"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

            <div className="flex items-center gap-2 mb-3">
              <StarWidget rating={product.rating || 0} />
              <span>({product.totalReviews || 0} reviews)</span>
            </div>

            <p className="text-2xl font-bold mb-4">₹ {product.price}</p>

            <p className="mb-4 text-gray-600">{product.description}</p>

            <div className="mb-4">
              <p><strong>Category:</strong> {product.category}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-4">
              Reviews ({reviews.length})
            </h2>

            {reviews.length === 0 && <p>No reviews yet</p>}

            {reviews.map((review) => (
              <ReviewCard key={review.reviewId} review={review} />
            ))}
          </div>

          <div>
            {isAuthenticated ? (
              <ReviewForm
                productId={product.id}
                onReviewSubmitted={handleReviewSubmitted}
              />
            ) : (
              <p>Please login to write review</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;