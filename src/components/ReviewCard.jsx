import { ThumbsUp } from 'lucide-react';
import StarWidget from './StarWidget';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">

      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-gray-900">
          {review.user?.firstName || "User"} {review.user?.lastName || ""}
        </h4>

        <StarWidget rating={review.rating || 0} size={16} />
      </div>

      <p className="text-gray-600 mb-4">
        {review.reviewText || "No review text"}
      </p>

      <button className="flex items-center gap-2 text-sm text-gray-500">
        <ThumbsUp size={16} />
        Helpful
      </button>

    </div>
  );
};

export default ReviewCard;