import React from 'react';

const ProductCard = ({ product, onEdit, onDelete, onAddToCart,
  productNumber,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-green-900 ">
      <div className="relative h-48 bg-yellow-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-lime-300 text-gray-800 px-3 py-1 rounded-full font-bold text-sm">
          #{productNumber}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-green-600 mb-4">
          ${product.price}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-amber-200 hover:bg-yellow-500 text-gray-800 px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="flex-1 bg-red-700 hover:bg-red-400 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            Delete
          </button>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-white-500 hover:bg-white-600 text-blaack-500 px-4 py-2 rounded-lg font-semibold transmition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
export default ProductCard;