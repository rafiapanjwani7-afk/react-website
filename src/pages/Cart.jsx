import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, Minus, Plus, ArrowRight, Lock } from 'lucide-react';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../features/cart/cartSlice';
import Swal from 'sweetalert2';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleRemove = (id, selectedSize) => {
    Swal.fire({
      title: 'Remove Item?',
      text: "Are you sure you want to remove this item from your cart?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#230608',
      cancelButtonColor: '#8A8178',
      confirmButtonText: 'Yes, remove it!'
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(removeFromCart({ id, selectedSize }));
        Swal.fire({
          title: 'Removed!',
          text: 'Item has been removed from cart.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <div className="w-24 h-24 bg-muted/10 rounded-full flex items-center justify-center mb-6">
          <Trash2 size={40} className="text-muted" />
        </div>
        <h1 className="text-3xl font-bold uppercase tracking-wider mb-4">Your Cart is Empty</h1>
        <p className="text-muted mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Discover our latest collections.</p>
        <Link to="/shop" className="bg-primary text-white dark:bg-secondary dark:text-dark px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-accent transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-4">Shopping Cart</h1>
        <div className="w-16 h-1 bg-accent mx-auto"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="hidden md:grid grid-cols-6 gap-4 border-b border-muted/20 pb-4 mb-6 text-sm uppercase tracking-wider font-semibold text-muted">
            <div className="col-span-3">Product</div>
            <div className="col-span-1 text-center">Price</div>
            <div className="col-span-1 text-center">Quantity</div>
            <div className="col-span-1 text-right">Total</div>
          </div>

          <div className="space-y-6">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex flex-col md:grid md:grid-cols-6 gap-4 items-center border-b border-muted/10 pb-6 relative">
                
                {/* Mobile Remove Button */}
                <button 
                  onClick={() => handleRemove(item.id, item.selectedSize)}
                  className="md:hidden absolute top-0 right-0 text-muted hover:text-red-500"
                >
                  <Trash2 size={18} />
                </button>

                <div className="col-span-3 flex items-center w-full gap-4">
                  <div className="w-24 h-32 flex-shrink-0 bg-muted/10 rounded overflow-hidden">
                    <img src={item.image} alt={(item.title || item.name)} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <Link to={`/product/${item.id}`} className="font-semibold uppercase hover:text-accent transition-colors line-clamp-1 mb-1">
                      {(item.title || item.name)}
                    </Link>
                    {item.selectedSize && <span className="text-sm text-muted mb-2">Size: {item.selectedSize}</span>}
                    {/* Desktop Remove Button */}
                    <button 
                      onClick={() => handleRemove(item.id, item.selectedSize)}
                      className="hidden md:flex items-center text-xs text-muted hover:text-red-500 transition-colors uppercase tracking-wider"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="col-span-1 md:text-center w-full md:w-auto flex justify-between md:block">
                  <span className="md:hidden text-muted text-sm">Price:</span>
                  <span className="font-medium">Rs. {item.price.toLocaleString()}</span>
                </div>

                <div className="col-span-1 flex justify-center w-full md:w-auto">
                  <div className="flex items-center border border-muted/30 h-10 w-28 justify-between px-3">
                    <button onClick={() => dispatch(decreaseQuantity({ id: item.id, selectedSize: item.selectedSize }))} className="text-muted hover:text-primary dark:hover:text-secondary">
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => dispatch(increaseQuantity({ id: item.id, selectedSize: item.selectedSize }))} className="text-muted hover:text-primary dark:hover:text-secondary">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="col-span-1 md:text-right w-full md:w-auto flex justify-between md:block">
                  <span className="md:hidden text-muted text-sm">Subtotal:</span>
                  <span className="font-semibold">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex justify-between items-center">
            <Link to="/shop" className="text-sm uppercase tracking-widest font-semibold hover:text-accent transition-colors flex items-center">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-muted/5 dark:bg-muted/10 p-8 rounded-lg sticky top-24">
            <h2 className="text-xl font-bold uppercase tracking-wider mb-6 pb-4 border-b border-muted/20">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">Rs. {totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span className="font-medium">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-muted/20 pt-6 mb-8">
              <span className="font-bold uppercase tracking-wider">Total</span>
              <span className="text-xl font-bold text-accent">Rs. {totalAmount.toLocaleString()}</span>
            </div>
            
            {!isAuthenticated && (
              <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded p-3 mb-4 text-sm text-yellow-700 dark:text-yellow-300">
                <Lock size={14} className="flex-shrink-0" />
                <span>
                  <Link to="/login" className="font-semibold underline hover:text-accent">Sign in</Link> to proceed to checkout.
                </span>
              </div>
            )}

            {isAuthenticated ? (
              <Link
                to="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-primary text-light dark:bg-secondary dark:text-dark py-4 uppercase tracking-widest text-sm font-semibold hover:bg-accent dark:hover:bg-accent hover:text-white transition-colors"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
            ) : (
              <Link
                to="/login"
                state={{ from: { pathname: '/checkout' } }}
                className="w-full flex items-center justify-center gap-2 bg-primary text-light dark:bg-secondary dark:text-dark py-4 uppercase tracking-widest text-sm font-semibold hover:bg-accent dark:hover:bg-accent hover:text-white transition-colors"
              >
                <Lock size={16} /> Login to Checkout
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
