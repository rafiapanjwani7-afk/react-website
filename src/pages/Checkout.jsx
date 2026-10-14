import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../features/cart/cartSlice';
import Swal from 'sweetalert2';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    phone: '',
  });

  // Auto-fill form fields if user is logged in
  useEffect(() => {
    if (user) {
      const nameParts = user.name ? user.name.trim().split(' ') : ['', ''];
      setFormData((prev) => ({
        ...prev,
        email: user.email || prev.email,
        firstName: nameParts[0] || prev.firstName,
        lastName: nameParts.slice(1).join(' ') || prev.lastName,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (Object.values(formData).some((val) => val.trim() === '')) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all fields to place your order.',
        background: '#230608',
        color: '#FAF7F2',
        confirmButtonColor: '#D6A172',
      });
      return;
    }

    const orderId = `#LUM-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalTotal = totalAmount + 500;

    // Order payload object
    const newOrder = {
      orderId,
      customer: formData,
      items,
      subtotal: totalAmount,
      shipping: 500,
      totalAmount: finalTotal,
      date: new Date().toISOString(),
    };

    // Simulate order placement
    Swal.fire({
      title: 'Processing Order...',
      html: 'Please wait while we confirm your details.',
      timer: 2000,
      timerProgressBar: true,
      background: '#230608',
      color: '#FAF7F2',
      didOpen: () => {
        Swal.showLoading();
      },
    }).then(() => {
      // LocalStorage mein order history save karein
      const existingOrders = JSON.parse(localStorage.getItem('lumora_orders')) || [];
      localStorage.setItem('lumora_orders', JSON.stringify([newOrder, ...existingOrders]));

      // Cart clear karein
      dispatch(clearCart());

      Swal.fire({
        icon: 'success',
        title: 'Order Placed Successfully!',
        text: `Thank you for shopping with LUMORA, ${formData.firstName}. Your order number is ${orderId}.`,
        background: '#230608',
        color: '#FAF7F2',
        iconColor: '#D6A172',
        confirmButtonColor: '#D6A172',
      }).then(() => {
        navigate('/');
      });
    });
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-serif font-bold uppercase tracking-wider mb-4 text-[#230608] dark:text-[#FAF7F2]">
          No items to checkout
        </h1>
        <p className="text-neutral-500 dark:text-[#E0C9B2]/70 mb-8">
          Please add some items to your cart first.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-[#230608] text-[#FAF7F2] dark:bg-[#D6A172] dark:text-[#111111] px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-[#D6A172] hover:text-[#111111] transition-colors rounded shadow"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-serif font-bold uppercase tracking-wider mb-12 text-center text-[#230608] dark:text-[#FAF7F2]">
        Checkout
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Shipping Form */}
        <div className="lg:w-2/3">
          <h2 className="text-xl font-serif font-semibold uppercase tracking-wider mb-6 pb-2 border-b border-[#E0C9B2]/30 dark:border-neutral-800 text-[#230608] dark:text-[#FAF7F2]">
            Shipping Information
          </h2>
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border border-[#E0C9B2]/50 dark:border-[#230608] bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none focus:border-[#D6A172] transition-colors rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border border-[#E0C9B2]/50 dark:border-[#230608] bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none focus:border-[#D6A172] transition-colors rounded"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-[#E0C9B2]/50 dark:border-[#230608] bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none focus:border-[#D6A172] transition-colors rounded"
                required
              />
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder='enter your address'
                className="w-full border border-[#E0C9B2]/50 dark:border-[#230608] bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none focus:border-[#D6A172] transition-colors rounded"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder='enter your city'
                  className="w-full border border-[#E0C9B2]/50 dark:border-[#230608] bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none focus:border-[#D6A172] transition-colors rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder='enter your phonenumber'
                  className="w-full border border-[#E0C9B2]/50 dark:border-[#230608] bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none focus:border-[#D6A172] transition-colors rounded"
                  required
                />
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-[#FAF7F2] dark:bg-[#111111] border border-[#E0C9B2]/30 dark:border-[#230608] p-8 rounded-xl shadow-xl transition-colors">
            <h2 className="text-xl font-serif font-bold uppercase tracking-wider mb-6 pb-4 border-b border-[#E0C9B2]/30 dark:border-neutral-800 text-[#230608] dark:text-[#FAF7F2]">
              Your Order
            </h2>
            
            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-center text-sm border-b border-[#E0C9B2]/20 dark:border-neutral-800/50 pb-3">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-16 object-cover rounded" />
                    <div>
                      <p className="font-semibold line-clamp-1 max-w-[150px] text-[#230608] dark:text-[#FAF7F2]">{item.name}</p>
                      <p className="text-neutral-500 dark:text-[#E0C9B2]/70 text-xs">
                        Qty: {item.quantity} {item.selectedSize ? `| Size: ${item.selectedSize}` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="font-medium text-right text-[#230608] dark:text-[#FAF7F2]">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 pt-2 text-sm text-[#230608] dark:text-[#FAF7F2]">
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-[#E0C9B2]/70">Subtotal</span>
                <span>Rs. {totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-[#E0C9B2]/70">Shipping (Flat Rate)</span>
                <span>Rs. 500</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-[#E0C9B2]/30 dark:border-neutral-800 pt-6 mt-4 mb-8">
              <span className="font-serif font-bold uppercase tracking-wider text-[#230608] dark:text-[#FAF7F2]">Total</span>
              <span className="text-xl font-bold text-[#D6A172]">
                Rs. {(totalAmount + 500).toLocaleString()}
              </span>
            </div>
            
            <button 
              type="submit"
              form="checkout-form"
              className="w-full bg-[#230608] text-[#FAF7F2] dark:bg-[#D6A172] dark:text-[#111111] py-4 uppercase tracking-widest text-sm font-semibold rounded hover:bg-[#D6A172] hover:text-[#111111] dark:hover:bg-[#FAF7F2] transition-colors shadow"
            >
              Place Order
            </button>
            <p className="text-[11px] text-center text-neutral-400 dark:text-neutral-500 mt-4">
              This is a demonstration. No real payments will be processed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;