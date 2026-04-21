import { useState } from 'react';
import { Send } from 'lucide-react';
import StarWidget from './StarWidget';
import { reviewService } from '../api/reviewService';
import { useAuth } from '../context/AuthContext';

const ReviewForm = ({ productId, onReviewSubmitted }) => {
  const { user } = useAuth();

  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user.id) {
      alert("User not found. Please login again.");
      return;
    }

    if (rating === 0) {
      alert("Please select rating");
      return;
    }

    setSubmitting(true);
    try {
      await reviewService.createReview({
        productId,
        userId: user.id,
        rating,
        reviewText
      });

      onReviewSubmitted();
      setRating(0);
      setReviewText('');
    } catch (error) {
      console.error(error);
      alert("Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Write a Review</h3>

      <div className="mb-4">
        <StarWidget
          rating={rating}
          interactive={true}
          onRatingChange={setRating}
          size={32}
        />
      </div>

      <div className="mb-4">
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Write your review..."
          rows={4}
          className="w-full px-4 py-2 border rounded-lg outline-none"
          required
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg"
      >
        {submitting ? "Submitting..." : (
          <>
            <Send size={18} />
            Submit Review
          </>
        )}
      </button>
    </form>
  );
};

export default ReviewForm;