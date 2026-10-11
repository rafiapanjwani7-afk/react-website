import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { removeFromWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import Swal from 'sweetalert2';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.wishlist);

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
    Swal.fire({
      title: 'Removed!',
      text: 'Item has been removed from your wishlist.',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'bottom-end',
    });
  };

  const handleMoveToCart = (product) => {
    if (product.sizes) {
      // If product has sizes, they need to go to details page to select one
      Swal.fire({
        title: 'Size Required',
        text: 'Please select a size before adding to cart.',
        icon: 'info',
        confirmButtonColor: '#230608',
      });
      return;
    }
    
    dispatch(addToCart({ ...product, quantity: 1 }));
    dispatch(removeFromWishlist(product.id));
    
    Swal.fire({
      title: 'Moved to Cart!',
      text: `${(product.title || product.name)} has been added to your cart.`,
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'bottom-end',
    });
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <div className="w-24 h-24 bg-muted/10 rounded-full flex items-center justify-center mb-6">
          <Heart size={40} className="text-muted" />
        </div>
        <h1 className="text-3xl font-bold uppercase tracking-wider mb-4">Your Wishlist is Empty</h1>
        <p className="text-muted mb-8 max-w-md">Save your favorite items here while you shop to easily find them later.</p>
        <Link to="/shop" className="bg-primary text-white dark:bg-secondary dark:text-dark px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-accent transition-colors">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[60vh]">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold uppercase tracking-wider mb-4">Your Wishlist</h1>
        <div className="w-16 h-1 bg-accent mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {items.map((product) => (
          <div key={product.id} className="group relative flex flex-col">
            <Link to={`/product/${product.id}`} className="block relative overflow-hidden rounded-lg aspect-[3/4] mb-4 bg-muted/10">
              <img
                src={product.image}
                alt={(product.title || product.name)}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
            
            <button
              onClick={() => handleRemove(product.id)}
              className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-dark/80 backdrop-blur-sm rounded-full hover:bg-red-500 hover:text-white transition-colors z-10"
              title="Remove from wishlist"
            >
              <Trash2 size={16} />
            </button>

            <div className="flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-1">
                <Link to={`/product/${product.id}`} className="text-sm md:text-base font-semibold text-primary dark:text-secondary group-hover:text-accent transition-colors line-clamp-1">
                  {(product.title || product.name)}
                </Link>
              </div>
              <span className="text-sm font-medium mb-3">Rs. {product.price.toLocaleString()}</span>
              
              <div className="mt-auto pt-4">
                {product.sizes ? (
                  <Link 
                    to={`/product/${product.id}`}
                    className="w-full flex items-center justify-center gap-2 border border-primary dark:border-secondary py-2 text-sm uppercase tracking-wider font-semibold hover:bg-primary hover:text-white dark:hover:bg-secondary dark:hover:text-dark transition-colors"
                  >
                    Select Size
                  </Link>
                ) : (
                  <button 
                    onClick={() => handleMoveToCart(product)}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-light dark:bg-secondary dark:text-dark py-2 text-sm uppercase tracking-wider font-semibold hover:bg-accent dark:hover:bg-accent transition-colors"
                  >
                    <ShoppingBag size={16} /> Move to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
