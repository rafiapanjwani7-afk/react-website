import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { login } from '../features/auth/authSlice';
import Swal from 'sweetalert2';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email.';
    if (!formData.password) newErrors.password = 'Password is required.';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters.';
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);

      // LocalStorage mein all registered users save karein
      const existingUsers = JSON.parse(localStorage.getItem('lumora_registered_users')) || [];
      const newUser = {
        name: formData.name,
        email: formData.email,
        password: formData.password, // Frontend demo storage
      };

      existingUsers.push(newUser);
      localStorage.setItem('lumora_registered_users', JSON.stringify(existingUsers));

      // Redux aur localStorage mein current session dispatch karein
      dispatch(login({ email: formData.email, name: formData.name }));

      Swal.fire({
        title: 'Account Created & Saved!',
        text: `Welcome to LUMORA, ${formData.name}! Aapka account local storage mein save ho chuka hai.`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        background: '#230608',
        color: '#FAF7F2',
        iconColor: '#D6A172',
      }).then(() => navigate('/checkout'));
    }, 1200);
  };

  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[80vh]">
      <div className="bg-[#FAF7F2] dark:bg-[#111111] border border-[#E0C9B2]/30 dark:border-[#230608] shadow-xl p-8 md:p-12 rounded-xl w-full max-w-md transition-colors">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-serif font-bold tracking-widest uppercase text-[#230608] dark:text-[#FAF7F2] block mb-4">
            LUMORA
          </Link>
          <h1 className="text-3xl font-serif font-bold uppercase tracking-wider mb-1 text-[#230608] dark:text-[#FAF7F2]">Create Account</h1>
          <p className="text-sm text-neutral-500 dark:text-[#E0C9B2]/70">Order place karne ke liye apna account banayein.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Jane Doe"
              className={`w-full border bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none transition-colors rounded ${
                errors.name ? 'border-red-400' : 'border-[#E0C9B2]/50 dark:border-[#230608] focus:border-[#D6A172]'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="signup-email" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`w-full border bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none transition-colors rounded ${
                errors.email ? 'border-red-400' : 'border-[#E0C9B2]/50 dark:border-[#230608] focus:border-[#D6A172]'
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="signup-password" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Min. 6 characters"
                className={`w-full border bg-transparent px-4 py-3 pr-11 text-[#230608] dark:text-[#FAF7F2] focus:outline-none transition-colors rounded ${
                  errors.password ? 'border-red-400' : 'border-[#E0C9B2]/50 dark:border-[#230608] focus:border-[#D6A172]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-neutral-400 hover:text-[#230608] dark:hover:text-[#FAF7F2]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                className={`w-full border bg-transparent px-4 py-3 pr-11 text-[#230608] dark:text-[#FAF7F2] focus:outline-none transition-colors rounded ${
                  errors.confirmPassword ? 'border-red-400' : 'border-[#E0C9B2]/50 dark:border-[#230608] focus:border-[#D6A172]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-3.5 text-neutral-400 hover:text-[#230608] dark:hover:text-[#FAF7F2]"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-[#230608] text-[#FAF7F2] dark:bg-[#D6A172] dark:text-[#111111] py-4 uppercase tracking-widest text-sm font-semibold rounded hover:bg-[#D6A172] hover:text-[#111111] dark:hover:bg-[#FAF7F2] transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <UserPlus size={16} /> Create Account & Proceed
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400 border-t border-[#E0C9B2]/20 dark:border-neutral-800 pt-6">
          Pehle se account hai?{' '}
          <Link to="/login" className="text-[#230608] dark:text-[#E0C9B2] hover:text-[#D6A172] font-semibold underline transition-colors">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;