import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, HeartHandshake, ArrowRight, Award, Globe2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Content Animation on Load
      gsap.fromTo(
        '.about-hero-content > *',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out' }
      );

      // 2. ScrollTrigger for Brand Story Section
      gsap.fromTo(
        '.story-fade',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-section',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 3. ScrollTrigger for Mission & Vision Cards
      gsap.fromTo(
        '.mission-card',
        { opacity: 0, scale: 0.95, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.mission-section',
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 4. ScrollTrigger for Why Choose Us Cards
      gsap.fromTo(
        '.feature-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-section',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 5. ScrollTrigger for Final CTA Section
      gsap.fromTo(
        '.cta-section > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-light dark:bg-dark text-primary dark:text-secondary min-h-screen transition-colors duration-300 overflow-hidden">
      
      {/* Luxury Hero Section with Background Image */}
      <section className="relative py-28 md:py-36 overflow-hidden bg-dark">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2000&auto=format&fit=crop" 
            alt="About Hero Background" 
            className="w-full h-full object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#230608]/80 via-dark/70 to-dark"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center about-hero-content max-w-4xl text-white">
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase mb-4 px-4 py-1.5 rounded-full border border-accent/40 bg-[#230608]/80 backdrop-blur-md text-accent">
            OUR HERITAGE & VISION
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold uppercase tracking-tight mb-6 leading-tight text-white">
            More Than Fashion. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-secondary to-accent">
              A Way of Life.
            </span>
          </h1>
          <p className="text-base md:text-xl max-w-2xl mx-auto mb-10 text-secondary/90 font-light leading-relaxed">
            Welcome to LUMORA, where contemporary design meets timeless elegance. We craft curated pieces that empower your individuality and style narrative.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/shop" 
              className="bg-accent hover:bg-white text-dark px-8 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300 rounded shadow-2xl hover:scale-105"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story Editorial Section */}
      <section className="story-section container mx-auto px-4 py-20 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="story-fade relative h-[450px] sm:h-[550px] overflow-hidden rounded-2xl shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop" 
              alt="LUMORA Fashion Editorial" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          </div>
          <div className="story-fade space-y-6 lg:pl-6">
            <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block">The Inspiration</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-tight leading-snug">
              Crafted for the Modern Wardrobe
            </h2>
            <p className="text-primary/80 dark:text-secondary/80 leading-relaxed font-light text-base sm:text-lg">
              Founded with a passion for exceptional design, LUMORA bridges the gap between runway sophistication and everyday wearability. Every silhouette is thoughtfully curated using premium fabrics that feel as exquisite as they look.
            </p>
            <p className="text-primary/80 dark:text-secondary/80 leading-relaxed font-light text-base">
              We believe that true style is effortless, sustainable, and deeply personal. Our collections reflect a harmonious balance between classic tailoring and modern minimalism.
            </p>
            
            {/* Mini Stats Grid */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-muted/20">
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-accent">100%</p>
                <p className="text-[11px] uppercase tracking-wider text-muted mt-1">Premium Fabric</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-primary dark:text-secondary">50+</p>
                <p className="text-[11px] uppercase tracking-wider text-muted mt-1">Artisans</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-accent">24/7</p>
                <p className="text-[11px] uppercase tracking-wider text-muted mt-1">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="mission-section bg-[#230608] dark:bg-black/90 text-white py-24 my-12 relative overflow-hidden border-y border-accent/20">
        <div className="absolute inset-0 bg-[radial-gradient(#D6A172_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="container mx-auto px-4 max-w-7xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="mission-card p-10 border border-accent/30 rounded-2xl bg-black/40 backdrop-blur-md shadow-xl hover:border-accent transition-colors">
            <Award className="w-10 h-10 text-accent mb-6" />
            <h3 className="text-2xl font-serif font-bold uppercase mb-4 text-secondary">Our Mission</h3>
            <p className="text-secondary/80 leading-relaxed font-light text-base">
              To redefine contemporary fashion standards by delivering exceptional quality, luxurious comfort, and distinct designs that inspire confidence in every individual.
            </p>
          </div>
          <div className="mission-card p-10 border border-accent/30 rounded-2xl bg-black/40 backdrop-blur-md shadow-xl hover:border-accent transition-colors">
            <Globe2 className="w-10 h-10 text-accent mb-6" />
            <h3 className="text-2xl font-serif font-bold uppercase mb-4 text-secondary">Our Vision</h3>
            <p className="text-secondary/80 leading-relaxed font-light text-base">
              To become a globally recognized destination for modern luxury fashion, championed for our dedication to craftsmanship, elegance, and customer experience.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose LUMORA */}
      <section className="features-section container mx-auto px-4 py-20 max-w-7xl">
        <div className="text-center mb-16 feature-card">
          <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block mb-2">Excellence Guaranteed</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-wider mb-4">Why Choose LUMORA</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="feature-card p-8 border border-muted/20 rounded-2xl text-center bg-muted/5 hover:border-accent hover:shadow-lg transition-all duration-300">
            <Sparkles className="w-12 h-12 mx-auto mb-6 text-accent" />
            <h3 className="text-xl font-bold uppercase mb-3 tracking-wide">Timeless Style</h3>
            <p className="text-primary/70 dark:text-secondary/70 text-sm font-light leading-relaxed">
              Pieces designed to transcend seasonal trends, ensuring enduring elegance in your wardrobe.
            </p>
          </div>
          <div className="feature-card p-8 border border-muted/20 rounded-2xl text-center bg-muted/5 hover:border-accent hover:shadow-lg transition-all duration-300">
            <ShieldCheck className="w-12 h-12 mx-auto mb-6 text-accent" />
            <h3 className="text-xl font-bold uppercase mb-3 tracking-wide">Curated Collections</h3>
            <p className="text-primary/70 dark:text-secondary/70 text-sm font-light leading-relaxed">
              Meticulously selected fabrics and flawless stitching for unmatched comfort and polish.
            </p>
          </div>
          <div className="feature-card p-8 border border-muted/20 rounded-2xl text-center bg-muted/5 hover:border-accent hover:shadow-lg transition-all duration-300">
            <HeartHandshake className="w-12 h-12 mx-auto mb-6 text-accent" />
            <h3 className="text-xl font-bold uppercase mb-3 tracking-wide">Customer First</h3>
            <p className="text-primary/70 dark:text-secondary/70 text-sm font-light leading-relaxed">
              Dedicated support and a seamless shopping experience tailored to your complete satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="cta-section container mx-auto px-4 text-center py-20 max-w-4xl border-t border-muted/20 mb-10">
        <h2 className="text-3xl sm:text-5xl font-serif font-bold uppercase tracking-tight mb-6">Your Style. Your Story.</h2>
        <p className="text-primary/70 dark:text-secondary/70 font-light mb-8 max-w-lg mx-auto">
          Begin your journey into sophisticated luxury today and redefine your wardrobe aesthetics.
        </p>
        <Link 
          to="/shop" 
          className="bg-accent text-dark hover:bg-primary hover:text-light dark:hover:bg-secondary dark:hover:text-dark px-10 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300 inline-flex items-center rounded shadow-xl"
        >
          Shop the Collection <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </section>

    </div>
  );
};

export default About;