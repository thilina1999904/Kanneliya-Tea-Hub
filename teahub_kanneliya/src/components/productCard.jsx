function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
      {/* 📸 Image Section */}
      <div className="h-48 bg-gray-200 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <span className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">
          {product.category}
        </span>
      </div>
      
      {/* 📝 Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
        
        <div className="mt-auto flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 line-through">Rs. {(product.price + 200).toFixed(2)}</span>
            <span className="text-xl font-black text-green-700">Rs. {product.price.toFixed(2)}</span>
          </div>
          
          {/* 🛒 Add to Cart Button */}
          <button 
            onClick={onAddToCart}
            className="bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-950 transition-colors active:scale-95 shadow-md"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;