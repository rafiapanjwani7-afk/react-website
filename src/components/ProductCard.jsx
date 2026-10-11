import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import Swal from 'sweetalert2';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items || []);
  const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

  if (!product) return null;

  const handleWishlist = (e) => {
    e.preventDefault(); // Prevent navigating to product details
    dispatch(toggleWishlist(product));
    
    if (!isWishlisted) {
      Swal.fire({
        title: 'Added to Wishlist!',
        text: `${product.title} has been added to your wishlist.`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'bottom-end',
        background: '#230608',
        color: '#FAF7F2',
        iconColor: '#D6A172',
      });
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to product details
    
    // Default to first size if available
    const selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
    
    dispatch(addToCart({ ...product, quantity: 1, selectedSize }));
    
    Swal.fire({
      title: 'Added to Cart!',
      text: `${product.title} has been added to your cart.`,
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'bottom-end',
      background: '#230608',
      color: '#FAF7F2',
      iconColor: '#D6A172',
    });
  };

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group relative flex flex-col bg-[#FAF7F2] dark:bg-[#111111] border border-[#E0C9B2]/30 dark:border-[#230608] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 block"
    >
      {/* Image Container with 3/4 Aspect Ratio */}
      <div className="relative w-full overflow-hidden aspect-[3/4] bg-[#E0C9B2]/10">
        <img
          src={product.image || 'https://via.placeholder.com/400x500?text=LUMORA'}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          style={{ imageRendering: '-webkit-optimize-contrast' }}
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.isNew && (
            <span className="bg-[#230608] text-[#FAF7F2] dark:bg-[#D6A172] dark:text-[#111111] text-[10px] font-semibold px-2.5 py-1 uppercase tracking-widest rounded-sm shadow">
              New
            </span>
          )}
          {product.isSale && (
            <span className="bg-[#D6A172] text-[#111111] text-[10px] font-semibold px-2.5 py-1 uppercase tracking-widest rounded-sm shadow">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 bg-[#FAF7F2]/90 dark:bg-[#230608]/90 backdrop-blur-sm rounded-full hover:scale-110 transition-all z-10 shadow"
          aria-label="Add to Wishlist"
        >
          <Heart
            size={16}
            className={`transition-colors ${isWishlisted ? 'fill-[#D6A172] text-[#D6A172]' : 'text-[#230608] dark:text-[#E0C9B2]'}`}
          />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex justify-between items-start mb-1">
            <span className="text-[11px] uppercase tracking-widest text-[#D6A172] font-medium">
              {product.category || 'Collection'}
            </span>
            {product.rating && (
              <div className="flex items-center gap-1 text-xs text-amber-500">
                <Star size={12} className="fill-amber-500" />
                <span>{product.rating.rate}</span>
              </div>
            )}
          </div>
          
          <h3 className="text-sm md:text-base font-serif font-medium text-[#111111] dark:text-[#FAF7F2] group-hover:text-[#D6A172] transition-colors line-clamp-1">
            {product.title}
          </h3>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E0C9B2]/20 dark:border-[#230608] flex items-center justify-between">
          <span className="text-base font-serif font-bold text-[#230608] dark:text-[#E0C9B2]">
            Rs. {product.price ? product.price.toLocaleString() : '0'}
          </span>
          
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#230608] text-[#FAF7F2] dark:bg-[#D6A172] dark:text-[#111111] text-xs uppercase tracking-wider font-semibold rounded hover:bg-[#D6A172] hover:text-[#111111] dark:hover:bg-[#FAF7F2] transition-colors"
          >
            <ShoppingBag size={13} /> Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;