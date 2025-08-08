import { useState } from "react";

export const ProductCard = ({ product }) => {
  const firstStockVariant = product.variants.find((v) => v.inStock);
  const defaultVariantLabel = firstStockVariant
    ? firstStockVariant.label
    : product.variants[0].label;
    
  const [selectedVariant, setSelectedVariant] = useState(defaultVariantLabel);
  const [showToast, setShowToast] = useState(false);

  const selectedVariantData = product.variants.find(
    (v) => v.label === selectedVariant
  );
  const isProductAvailable = selectedVariantData?.inStock;

  const handleAddToCart = () => {
    if (!isProductAvailable) return;
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="relative group bg-card border-border py-5 px-2 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:bg-card-hover">
      <div className="aspect-square bg-secondary/20 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product info */}
      <div className="py-5 px-2 space-y-2">
        <h2 className="text-lg font-semibold text-gray-800 mb-1 truncate">
          {product.name}
        </h2>

        {!isProductAvailable && (
          <span className="inline-block bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-2xl mb-2 absolute right-5">
            Out of Stock
          </span>
        )}

        <div className="space-y-2">
          <label className="block text-sm text-gray-500">Variant</label>
          <select
            className="w-full border border-gray-300 rounded-md p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
          >
            {product.variants.map((variant) => (
              <option key={variant.label} value={variant.label}>
                {variant.label} &euro; {product.price.toFixed(2)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xl font-semibold px-2 text-gray-900 mb-4">
          &euro;{product.price.toFixed(2)}
          {!isProductAvailable && (
            <span className="ml-2 text-sm text-red-500 font-medium">
              Unavailable
            </span>
          )}
        </p>
      </div>

      <div>
        <button
          className={`w-full py-2 px-4 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition duration-300 ${
            isProductAvailable
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          onClick={handleAddToCart}
          disabled={!isProductAvailable}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835L5.91 7.607m0 0l1.358 5.43c.13.52.603.886 1.14.886h9.622c.693 0 1.21-.638 1.056-1.315l-1.222-5.508a1.125 1.125 0 00-1.096-.886H6.321M5.91 7.607H18.75M10.5 21a.75.75 0 100-1.5.75.75 0 000 1.5zm7.5 0a.75.75 0 100-1.5.75.75 0 000 1.5z"
            />
          </svg>
          {isProductAvailable ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>

      {showToast && (
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-md shadow-md">
          Added to Cart!
        </div>
      )}
    </div>
  );
};

export default ProductCard;
