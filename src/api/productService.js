import axiosInstance from './axiosInstance';

const mapProduct = (p) => ({
  id: p.productId,
  name: p.productName,
  description: p.description,
  price: p.price,
  rating: p.rating,
  reviewCount: p.totalReviews,
  category: p.category?.name,
  image: "https://via.placeholder.com/300"
});

export const productService = {

  getAllProducts: async () => {
    const response = await axiosInstance.get("/products");
    return response.data.map(mapProduct);
  },

  getProductById: async (id) => {
    const response = await axiosInstance.get(`/products/${id}`);
    return mapProduct(response.data);
  },

  getTrendingProducts: async () => {
    const response = await axiosInstance.get("/products");
    return response.data.map(mapProduct);
  },

  getNewProducts: async () => {
    const response = await axiosInstance.get("/products");
    return response.data.map(mapProduct);
  },

  getBestSellersByYear: async () => {
    const response = await axiosInstance.get("/products");
    return response.data.map(mapProduct);
  },

  getProductsByCategory: async (category) => {
    const response = await axiosInstance.get("/products");
    return response.data
      .filter(p => p.category?.name?.toLowerCase() === category.toLowerCase())
      .map(mapProduct);
  },

};