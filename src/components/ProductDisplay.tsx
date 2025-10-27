import React from "react";


// types/index.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}
 
export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}


const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = true,
  showStockStatus = true,
  onAddToCart,
  children,
}) => {
  return (
    <div className="bg-stone-800 text-white p-5 rounded-lg shadow-md w-80 flex flex-col items-center">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-40 h-40 object-cover rounded-md mb-3"
        />
      )}

      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-green-600 font-medium mt-1">${product.price.toFixed(2)}</p>

      {showDescription && (
        <p className="text-sm text-gray-600 text-center mt-2">
          {product.description}
        </p>
      )}

      {showStockStatus && (
        <p
          className={`mt-2 text-sm font-medium ${
            product.inStock ? "text-green-400" : "text-red-500"
          }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
      )}

      {children && <div className="mt-3 w-full">{children}</div>}

      {onAddToCart && (
        <button
          onClick={() => onAddToCart(product.id)}
          disabled={!product.inStock}
          className={`mt-4 px-4 py-2 rounded-md text-sm transition-colors ${
            product.inStock
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-gray-500 cursor-not-allowed"
          }`}
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};




export default ProductDisplay;