import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-col',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#230608] text-[#FAF7F2] dark:bg-[#111111] dark:text-[#C0B5AE] pt-16 pb-8 border-t border-[#E0C9B2]/20 dark:border-[#453737] transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Brand & Socials */}
          <div className="footer-col sm:col-span-2 lg:col-span-1 space-y-4">
            <Link to="/" className="text-2xl font-serif font-bold tracking-widest uppercase block text-[#D6A172]">
              LUMORA
            </Link>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/80 dark:text-[#C0B5AE]/80 max-w-xs font-light leading-relaxed">
              Discover your signature style with our premium collection of fashion and haute couture accessories.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col space-y-4">
            <h3 className="font-semibold text-[#D6A172] uppercase tracking-widest text-xs">Quick Links</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link to="/" className="hover:text-[#D6A172] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#D6A172] transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-[#D6A172] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#D6A172] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-col space-y-4">
            <h3 className="font-semibold text-[#D6A172] uppercase tracking-widest text-xs">Customer Care</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link to="/contact" className="hover:text-[#D6A172] transition-colors">FAQ</Link></li>
              <li><a href="#" className="hover:text-[#D6A172] transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-[#D6A172] transition-colors">Returns &amp; Exchanges</a></li>
              <li><a href="#" className="hover:text-[#D6A172] transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col space-y-4 sm:col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-[#D6A172] uppercase tracking-widest text-xs">Stay Connected</h3>
            <p className="text-xs text-[#FAF7F2]/70 dark:text-[#C0B5AE]/70">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 text-xs px-3.5 py-2.5 rounded border border-white/20 focus:outline-none focus:border-[#D6A172] w-full text-white placeholder:text-gray-400"
              />
              <button className="bg-[#D6A172] text-[#230608] font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded hover:bg-white transition-colors whitespace-nowrap">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-col border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-[#FAF7F2]/60 gap-4 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} LUMORA. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[#D6A172] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D6A172] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;