import axiosInstance from './axiosInstance';

export const reviewService = {

  getReviewsByProductId: async (productId) => {
    const res = await axiosInstance.get(`/reviews/product/${productId}`);
    return res.data || [];
  },

  createReview: async ({ productId, userId, rating, reviewText }) => {
    const res = await axiosInstance.post(`/reviews`, {
      product: { productId },
      user: { userId },
      rating,
      reviewText
    });
    return res.data;
  },

  getPendingReviews: async () => {
    const res = await axiosInstance.get(`/reviews/pending`);
    return res.data || [];
  },

  approveReview: async (id) => {
    const res = await axiosInstance.put(`/reviews/${id}/approve`);
    return res.data;
  },

  rejectReview: async (id) => {
    const res = await axiosInstance.put(`/reviews/${id}/reject`);
    return res.data;
  }

};