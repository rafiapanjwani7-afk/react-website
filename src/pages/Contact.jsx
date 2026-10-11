import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, ChevronDown, Send } from 'lucide-react';
import Swal from 'sweetalert2';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Content Animation
      gsap.fromTo(
        '.contact-hero > *',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out' }
      );

      // 2. Info Cards & Form Section ScrollTrigger
      gsap.fromTo(
        '.contact-grid-item',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-grid-section',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 3. FAQ Section ScrollTrigger
      gsap.fromTo(
        '.faq-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-section',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const faqs = [
    { q: "How can I track my order?", a: "Once your order is shipped, you will receive an email confirmation with a tracking link to monitor your shipment in real-time." },
    { q: "Can I change or cancel an order?", a: "Orders can be modified or canceled within 2 hours of placement. Please contact our support team immediately for assistance." },
    { q: "What is the return policy?", a: "We offer a 14-day return policy for unworn, unwashed items in their original packaging with tags attached." },
    { q: "How can I contact customer support?", a: "You can reach us via email at support@lumora.com or through our contact form below during business hours." }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Please fill in all required fields.',
        confirmButtonColor: '#D6A172'
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Swal.fire({
        icon: 'success',
        title: 'Message Received',
        text: 'Thank you for reaching out! We will get back to you shortly.',
        confirmButtonColor: '#D6A172'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div ref={containerRef} className="w-full bg-light dark:bg-dark text-primary dark:text-secondary min-h-screen transition-colors duration-300 overflow-hidden">
      
      {/* Luxury Hero Header with Background */}
      <section className="relative py-28 md:py-36 overflow-hidden bg-dark text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2000&auto=format&fit=crop" 
            alt="Contact Hero Background" 
            className="w-full h-full object-cover object-center opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#230608]/80 via-dark/70 to-dark"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 contact-hero max-w-4xl text-white">
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase mb-4 px-4 py-1.5 rounded-full border border-accent/40 bg-[#230608]/80 backdrop-blur-md text-accent">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold uppercase tracking-tight mb-6 leading-tight text-white">
            Let's Talk <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-secondary to-accent">Style</span>
          </h1>
          <p className="text-base md:text-xl max-w-lg mx-auto text-secondary/90 font-light leading-relaxed">
            Questions, feedback, or a little help with your order? We're here for you.
          </p>
        </div>
      </section>

      {/* Contact Grid & Info Section */}
      <section className="contact-grid-section container mx-auto px-4 py-20 max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Info Cards */}
        <div className="space-y-6 lg:col-span-1 contact-grid-item">
          <div className="p-8 border border-muted/20 rounded-2xl bg-muted/5 hover:border-accent transition-all duration-300 shadow-sm">
            <Mail className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-bold uppercase mb-1 tracking-wide">Email Support</h3>
            <p className="text-sm text-primary/70 dark:text-secondary/70 font-light">support@lumora.com</p>
          </div>
          <div className="p-8 border border-muted/20 rounded-2xl bg-muted/5 hover:border-accent transition-all duration-300 shadow-sm">
            <Phone className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-bold uppercase mb-1 tracking-wide">Customer Assistance</h3>
            <p className="text-sm text-primary/70 dark:text-secondary/70 font-light">+92 (21) 3000-1234</p>
          </div>
          <div className="p-8 border border-muted/20 rounded-2xl bg-muted/5 hover:border-accent transition-all duration-300 shadow-sm">
            <Clock className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-bold uppercase mb-1 tracking-wide">Support Hours</h3>
            <p className="text-sm text-primary/70 dark:text-secondary/70 font-light">Mon - Sat: 9:00 AM - 6:00 PM (PKT)</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-2 contact-grid-item bg-white/60 dark:bg-neutral-900/60 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-muted/20 shadow-xl">
          <h2 className="text-2xl font-serif font-bold uppercase mb-6 tracking-wide">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Full Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-light dark:bg-dark border border-muted/30 p-3.5 text-sm rounded-lg focus:outline-none focus:border-accent transition-colors"
                  placeholder="jhon deo"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Email Address *</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-light dark:bg-dark border border-muted/30 p-3.5 text-sm rounded-lg focus:outline-none focus:border-accent transition-colors"
                  placeholder="jhon@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Subject</label>
              <input 
                type="text" 
                name="subject" 
                value={formData.subject} 
                onChange={handleChange} 
                className="w-full bg-light dark:bg-dark border border-muted/30 p-3.5 text-sm rounded-lg focus:outline-none focus:border-accent transition-colors"
                placeholder="Order Inquiry / Feedback"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Message *</label>
              <textarea 
                name="message" 
                rows="5" 
                value={formData.message} 
                onChange={handleChange} 
                required 
                className="w-full bg-light dark:bg-dark border border-muted/30 p-3.5 text-sm rounded-lg focus:outline-none focus:border-accent transition-colors"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="bg-accent text-dark hover:bg-primary hover:text-light dark:hover:bg-secondary dark:hover:text-dark px-8 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300 w-full md:w-auto flex items-center justify-center rounded-lg shadow-lg"
            >
              {loading ? 'Sending...' : <>Send Message <Send className="ml-2 w-4 h-4" /></>}
            </button>
            <p className="text-xs text-muted mt-2">
              Frontend Demo Mode: Form submissions display a success message without sending real emails.
            </p>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section container mx-auto px-4 py-20 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block mb-2">Got Questions?</span>
          <h2 className="text-3xl font-serif font-bold uppercase tracking-wider mb-4">Frequently Asked Questions</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item border border-muted/20 rounded-xl overflow-hidden bg-muted/5">
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-6 text-left font-semibold flex justify-between items-center hover:text-accent transition-colors"
              >
                <span className="text-base">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-accent' : ''}`} />
              </button>
              {openFaq === index && (
                <div className="p-6 bg-light/50 dark:bg-dark/50 text-sm text-primary/80 dark:text-secondary/80 font-light border-t border-muted/10 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 text-center py-20 max-w-4xl border-t border-muted/20 mb-10">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-tight mb-4">Ready to Refresh Your Wardrobe?</h2>
        <p className="text-primary/70 dark:text-secondary/70 font-light mb-8">
          Explore our exclusive catalog and elevate your signature everyday style.
        </p>
        <Link 
          to="/shop" 
          className="bg-accent text-dark hover:bg-primary hover:text-light dark:hover:bg-secondary dark:hover:text-dark px-10 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300 inline-block rounded shadow-xl"
        >
          Explore Collection
        </Link>
      </section>
    </div>
  );
};

export default Contact;