import { useEffect, useState } from 'react';
import { reviewService } from '../api/reviewService';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    const data = await reviewService.getPendingReviews();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleApprove = async (id) => {
    await reviewService.approveReview(id);
    fetchReviews();
  };

  const handleReject = async (id) => {
    await reviewService.rejectReview(id);
    fetchReviews();
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Pending Reviews</h1>

      {reviews.length === 0 && <p>No pending reviews</p>}

      {reviews.map((r) => (
        <div key={r.reviewId} className="border p-4 mb-4 rounded">
          <p><strong>{r.user?.firstName} {r.user?.lastName}</strong></p>
          <p>{r.reviewText}</p>
          <p>Rating: {r.rating}</p>

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => handleApprove(r.reviewId)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Approve
            </button>

            <button
              onClick={() => handleReject(r.reviewId)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminReviews;