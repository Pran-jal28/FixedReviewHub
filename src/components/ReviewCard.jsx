import { ThumbsUp, CheckCircle2 } from 'lucide-react';
import StarWidget from './StarWidget';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={review.userAvatar || `https://i.pravatar.cc/150?u=${review.userId}`}
            alt={review.userName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-900">{review.userName}</h4>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              {review.verified && (
                <span className="flex items-center gap-1 text-green-600">
                  <CheckCircle2 size={14} />
                  Verified Purchase
                </span>
              )}
              <span>• {review.date}</span>
            </div>
          </div>
        </div>
        <StarWidget rating={review.rating} size={16} />
      </div>
      
      <h3 className="font-semibold text-gray-900 mb-2">{review.title}</h3>
      <p className="text-gray-600 leading-relaxed mb-4">{review.content}</p>
      
      <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
        <ThumbsUp size={16} />
        Helpful ({review.helpful})
      </button>
    </div>
  );
};

export default ReviewCard;