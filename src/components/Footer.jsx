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
    <footer ref={footerRef} className="bg-primary text-light dark:bg-dark dark:text-secondary pt-16 pb-8 border-t border-[#E0C9B2]/20 dark:border-[#453737]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Brand & Socials */}
          <div className="footer-col sm:col-span-2 lg:col-span-1 space-y-4">
            <Link to="/" className="text-2xl font-serif font-bold tracking-widest uppercase block text-accent">
              LUMORA
            </Link>
            <p className="text-xs sm:text-sm text-light/80 dark:text-secondary/80 max-w-xs font-light leading-relaxed">
              Discover your signature style with our premium collection of fashion and haute couture accessories.
            </p>
            {/* Social Icons */}
            <div className="flex flex-wrap gap-3 pt-2">
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-accent hover:text-primary rounded-full transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-accent hover:text-primary rounded-full transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.37 14.5 5 15.5 5H18V0h-3.808C10.59 0 9 1.588 9 4.71V8z"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-accent hover:text-primary rounded-full transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-accent hover:text-primary rounded-full transition-colors" aria-label="TikTok">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col space-y-4">
            <h3 className="font-semibold text-accent uppercase tracking-widest text-xs">Quick Links</h3>
            <ul className="space-y-2.5">
              <li><Link to="/" className="hover:text-accent transition-colors text-xs sm:text-sm">Home</Link></li>
              <li><Link to="/shop" className="hover:text-accent transition-colors text-xs sm:text-sm">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors text-xs sm:text-sm">About Us</Link></li>
              <li><Link to="/shop/men" className="hover:text-accent transition-colors text-xs sm:text-sm">Men's Collection</Link></li>
              <li><Link to="/shop/women" className="hover:text-accent transition-colors text-xs sm:text-sm">Women's Collection</Link></li>
              <li><Link to="/shop/accessories" className="hover:text-accent transition-colors text-xs sm:text-sm">Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-col space-y-4">
            <h3 className="font-semibold text-accent uppercase tracking-widest text-xs">Customer Care</h3>
            <ul className="space-y-2.5">
              <li><Link to="/contact" className="hover:text-accent transition-colors text-xs sm:text-sm">Contact Us</Link></li>
              <li><a href="#" className="hover:text-accent transition-colors text-xs sm:text-sm">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors text-xs sm:text-sm">Returns &amp; Exchanges</a></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors text-xs sm:text-sm">FAQ</Link></li>
              <li><a href="#" className="hover:text-accent transition-colors text-xs sm:text-sm">Size Guide</a></li>
            </ul>
          </div>

          {/* Newsletter / Additional Info */}
          <div className="footer-col space-y-4 sm:col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-accent uppercase tracking-widest text-xs">Stay Connected</h3>
            <p className="text-xs text-light/70 dark:text-secondary/70">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 text-xs px-3.5 py-2.5 rounded border border-white/20 focus:outline-none focus:border-accent w-full"
              />
              <button className="bg-accent text-primary font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded hover:bg-light transition-colors whitespace-nowrap">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-col border-t border-light/10 dark:border-secondary/10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-light/60 dark:text-secondary/60 gap-4 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} LUMORA. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;