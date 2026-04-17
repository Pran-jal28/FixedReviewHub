import axiosInstance from './axiosInstance';

// Mock data for UI development
const mockProducts = [
  {
    id: 1,
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "Electronics",
    price: 399.99,
    rating: 4.8,
    reviewCount: 2847,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    description: "Industry-leading noise cancellation with two processors controlling eight microphones.",
    salesData: [
      { month: 'Jan', sales: 1200, revenue: 479988 },
      { month: 'Feb', sales: 1350, revenue: 539986 },
      { month: 'Mar', sales: 1100, revenue: 439989 },
      { month: 'Apr', sales: 1450, revenue: 579985 },
      { month: 'May', sales: 1600, revenue: 639984 },
      { month: 'Jun', sales: 1800, revenue: 719982 },
    ],
    seller: "Sony Official Store",
    location: "New York, USA",
    yearBestSeller: 2024,
    isNew: true,
    isTrending: true,
  },
  {
    id: 2,
    name: "MacBook Pro 16-inch M3 Max",
    category: "Electronics",
    price: 3499.00,
    rating: 4.9,
    reviewCount: 1523,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    description: "The most powerful MacBook Pro ever with M3 Max chip.",
    salesData: [
      { month: 'Jan', sales: 450, revenue: 1574550 },
      { month: 'Feb', sales: 520, revenue: 1819480 },
      { month: 'Mar', sales: 480, revenue: 1679520 },
      { month: 'Apr', sales: 600, revenue: 2099400 },
      { month: 'May', sales: 650, revenue: 2274350 },
      { month: 'Jun', sales: 700, revenue: 2449300 },
    ],
    seller: "Apple Store",
    location: "Cupertino, USA",
    yearBestSeller: 2024,
    isNew: true,
    isTrending: true,
  },
  {
    id: 3,
    name: "Nike Air Max 270",
    category: "Fashion",
    price: 150.00,
    rating: 4.6,
    reviewCount: 8921,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    description: "Iconic Air Max style with modern comfort technology.",
    salesData: [
      { month: 'Jan', sales: 3200, revenue: 480000 },
      { month: 'Feb', sales: 3500, revenue: 525000 },
      { month: 'Mar', sales: 3800, revenue: 570000 },
      { month: 'Apr', sales: 4100, revenue: 615000 },
      { month: 'May', sales: 4500, revenue: 675000 },
      { month: 'Jun', sales: 4800, revenue: 720000 },
    ],
    seller: "Nike Official",
    location: "Portland, USA",
    yearBestSeller: 2023,
    isNew: false,
    isTrending: true,
  },
  {
    id: 4,
    name: "Samsung 65-inch QN90C Neo QLED",
    category: "Electronics",
    price: 2799.99,
    rating: 4.7,
    reviewCount: 892,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    description: "Quantum Matrix with Mini LEDs for stunning contrast.",
    salesData: [
      { month: 'Jan', sales: 280, revenue: 783997 },
      { month: 'Feb', sales: 320, revenue: 895997 },
      { month: 'Mar', sales: 290, revenue: 811997 },
      { month: 'Apr', sales: 350, revenue: 979996 },
      { month: 'May', sales: 380, revenue: 1063996 },
      { month: 'Jun', sales: 420, revenue: 1175996 },
    ],
    seller: "Samsung Electronics",
    location: "Seoul, South Korea",
    yearBestSeller: 2024,
    isNew: true,
    isTrending: false,
  },
  {
    id: 5,
    name: "Dyson V15 Detect Vacuum",
    category: "Home",
    price: 749.99,
    rating: 4.8,
    reviewCount: 3421,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&q=80",
    description: "Laser reveals microscopic dust. Scientific proof of a deep clean.",
    salesData: [
      { month: 'Jan', sales: 890, revenue: 667491 },
      { month: 'Feb', sales: 950, revenue: 712490 },
      { month: 'Mar', sales: 920, revenue: 689991 },
      { month: 'Apr', sales: 1100, revenue: 824989 },
      { month: 'May', sales: 1200, revenue: 899988 },
      { month: 'Jun', sales: 1350, revenue: 1012486 },
    ],
    seller: "Dyson Official",
    location: "London, UK",
    yearBestSeller: 2023,
    isNew: false,
    isTrending: true,
  },
  {
    id: 6,
    name: "PlayStation 5 Console",
    category: "Gaming",
    price: 499.99,
    rating: 4.9,
    reviewCount: 12543,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80",
    description: "Experience lightning-fast loading with an ultra-high-speed SSD.",
    salesData: [
      { month: 'Jan', sales: 2100, revenue: 1049979 },
      { month: 'Feb', sales: 2300, revenue: 1149977 },
      { month: 'Mar', sales: 2500, revenue: 1249975 },
      { month: 'Apr', sales: 2800, revenue: 1399972 },
      { month: 'May', sales: 3100, revenue: 1549969 },
      { month: 'Jun', sales: 3400, revenue: 1699966 },
    ],
    seller: "Sony Interactive",
    location: "Tokyo, Japan",
    yearBestSeller: 2022,
    isNew: false,
    isTrending: true,
  },
];

export const productService = {
  getAllProducts: async () => {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockProducts), 500);
    });
  },

  getProductById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === parseInt(id));
        if (product) resolve(product);
        else reject(new Error('Product not found'));
      }, 500);
    });
  },

  getTrendingProducts: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts.filter(p => p.isTrending));
      }, 400);
    });
  },

  getNewProducts: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts.filter(p => p.isNew));
      }, 400);
    });
  },

  getBestSellersByYear: async (year) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts.filter(p => p.yearBestSeller === year));
      }, 400);
    });
  },

  getProductsByCategory: async (category) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts.filter(p => p.category === category));
      }, 400);
    });
  },
};