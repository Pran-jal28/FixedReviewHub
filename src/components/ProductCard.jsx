import { Link } from 'react-router-dom';
import { TrendingUp, Sparkles } from 'lucide-react';
import StarWidget from './StarWidget';

const ProductCard = ({ product, showBadge = true }) => {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {showBadge && product.isNew && (
            <span className="absolute top-3 left-3 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Sparkles size={12} />
              NEW
            </span>
          )}
          {showBadge && product.isTrending && (
            <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <TrendingUp size={12} />
              TRENDING
            </span>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <span className="text-xs font-medium text-primary-600 uppercase tracking-wider mb-1">
            {product.category}
          </span>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <StarWidget rating={Math.floor(product.rating)} size={14} />
            <span className="text-sm text-gray-500">({product.reviewCount})</span>
          </div>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">
              ${product.price.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500">{product.seller}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;