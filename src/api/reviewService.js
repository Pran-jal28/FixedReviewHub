import axiosInstance from './axiosInstance';

const mockReviews = [
  {
    id: 1,
    productId: 1,
    userId: 101,
    userName: "Sarah Johnson",
    userAvatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    title: "Best headphones I've ever owned!",
    content: "The noise cancellation is absolutely incredible. I can't hear anything when I'm on the subway. Battery life is amazing too - lasts me a full week of commutes.",
    date: "2024-03-15",
    helpful: 234,
    verified: true,
  },
  {
    id: 2,
    productId: 1,
    userId: 102,
    userName: "Michael Chen",
    userAvatar: "https://i.pravatar.cc/150?img=3",
    rating: 4,
    title: "Great sound, slightly uncomfortable",
    content: "Sound quality is top notch but they get a bit warm after extended use. Still, the best in class for ANC.",
    date: "2024-03-10",
    helpful: 89,
    verified: true,
  },
  {
    id: 3,
    productId: 2,
    userName: "Emily Rodriguez",
    userAvatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    title: "Worth every penny",
    content: "This machine is an absolute beast. Rendering 8K video is smooth as butter. If you're a creative professional, this is a no-brainer.",
    date: "2024-03-20",
    helpful: 156,
    verified: true,
  },
];

export const reviewService = {
  getReviewsByProductId: async (productId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockReviews.filter(r => r.productId === parseInt(productId)));
      }, 400);
    });
  },

  createReview: async (reviewData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now(),
          ...reviewData,
          date: new Date().toISOString().split('T')[0],
          helpful: 0,
          verified: true,
        });
      }, 600);
    });
  },

  markHelpful: async (reviewId) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true }), 300);
    });
  },
};