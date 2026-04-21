import { Link } from 'react-router-dom';
import StarWidget from './StarWidget';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col">

        <div className="aspect-square bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <span className="text-xs text-primary-600 mb-1">
            {product.category}
          </span>

          <h3 className="font-semibold mb-2">
            {product.name}
          </h3>

          <div className="mb-2 flex items-center gap-2">
            <StarWidget rating={Math.floor(product.rating || 0)} size={14} />
            <span>({product.reviewCount || 0})</span>
          </div>

          <div className="mt-auto font-bold">
            ₹ {product.price}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;