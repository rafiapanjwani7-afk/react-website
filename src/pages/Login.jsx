import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { login } from '../features/auth/authSlice';
import Swal from 'sweetalert2';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email.';
    if (!formData.password) newErrors.password = 'Password is required.';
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

      // LocalStorage se registered users ki list fetch karein
      const registeredUsers = JSON.parse(localStorage.getItem('lumora_registered_users')) || [];

      // Check karein ke email exist karti hai ya nahi
      const userFound = registeredUsers.find(
        (u) => u.email.toLowerCase() === formData.email.trim().toLowerCase()
      );

      if (!userFound) {
        // User signup nahi hai
        Swal.fire({
          title: 'Account Not Found!',
          text: 'Aap ne is email se pehle account nahi banaya. Login karne ke liye pehle Signup karein.',
          icon: 'error',
          confirmButtonText: 'Go to Signup',
          confirmButtonColor: '#D6A172',
          background: '#230608',
          color: '#FAF7F2',
          iconColor: '#f87171',
        }).then((result) => {
          if (result.isConfirmed) {
            navigate('/signup');
          }
        });
        return;
      }

      // Check karein ke password correct hai ya nahi
      if (userFound.password !== formData.password) {
        setErrors({ password: 'Password Incorrect. Dobara try karein.' });
        return;
      }

      // Successful Login
      dispatch(login({ email: userFound.email, name: userFound.name }));

      Swal.fire({
        title: 'Welcome Back!',
        text: `Logged in successfully as ${userFound.name}.`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        background: '#230608',
        color: '#FAF7F2',
        iconColor: '#D6A172',
      }).then(() => navigate(from, { replace: true }));
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[80vh]">
      <div className="bg-[#FAF7F2] dark:bg-[#111111] border border-[#E0C9B2]/30 dark:border-[#230608] shadow-xl p-8 md:p-12 rounded-xl w-full max-w-md transition-colors">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-serif font-bold tracking-widest uppercase text-[#230608] dark:text-[#FAF7F2] block mb-4">
            LUMORA
          </Link>
          <h1 className="text-3xl font-serif font-bold uppercase tracking-wider mb-1 text-[#230608] dark:text-[#FAF7F2]">
            Sign In
          </h1>
          <p className="text-sm text-neutral-500 dark:text-[#E0C9B2]/70">
            Please sign in to place your order.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              className={`w-full border bg-transparent px-4 py-3 text-[#230608] dark:text-[#FAF7F2] focus:outline-none transition-colors rounded ${
                errors.email ? 'border-red-400' : 'border-[#E0C9B2]/50 dark:border-[#230608] focus:border-[#D6A172]'
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="login-password" className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                autoComplete="current-password"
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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-[#230608] text-[#FAF7F2] dark:bg-[#D6A172] dark:text-[#111111] py-4 uppercase tracking-widest text-sm font-semibold rounded hover:bg-[#D6A172] hover:text-[#111111] dark:hover:bg-[#FAF7F2] transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <LogIn size={16} /> Sign In
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400 border-t border-[#E0C9B2]/20 dark:border-neutral-800 pt-6">
          Account nahi hai?{' '}
          <Link to="/signup" className="text-[#230608] dark:text-[#E0C9B2] hover:text-[#D6A172] font-semibold underline transition-colors">
            Pehle Yahan Signup karein
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;