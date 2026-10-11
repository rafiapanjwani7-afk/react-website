import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container mx-auto px-4 py-32 text-center min-h-[70vh] flex flex-col justify-center items-center">
      <h1 className="text-8xl md:text-9xl font-bold text-accent mb-4">404</h1>
      <h2 className="text-3xl uppercase tracking-wider font-bold mb-6">Page Not Found</h2>
      <p className="text-muted mb-10 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link 
        to="/" 
        className="bg-primary text-white dark:bg-secondary dark:text-dark px-10 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-accent transition-colors"
      >
        Back to Homepage
      </Link>
    </div>
  );
};

export default NotFound;
