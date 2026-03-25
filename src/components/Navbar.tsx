import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
      scrolled ? "bg-background/80 backdrop-blur-md border-white/5 py-4" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="font-display text-3xl tracking-tight hover:opacity-80 transition-opacity">
          Akshay Resu<span className="text-orange-500">®</span>
        </Link>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link to="/" className="text-muted-foreground hover:text-white transition-colors duration-200">Home</Link>
          <a href="/#work" className="text-muted-foreground hover:text-white transition-colors duration-200">Work</a>
          <Link to="/blog" className="text-muted-foreground hover:text-white transition-colors duration-200">Blog</Link>
          <a href="/#about" className="text-muted-foreground hover:text-white transition-colors duration-200">About</a>
          <a href="/#contact" className="text-muted-foreground hover:text-white transition-colors duration-200">Contact</a>
          <button className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95">
            Hire Me
          </button>
        </div>
        <button className="md:hidden text-muted-foreground hover:text-white p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
