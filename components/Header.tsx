
import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
}

const NAV_LINKS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Locations', href: '#locations', id: 'locations' },
];

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY + 120;

    for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
      const section = document.getElementById(NAV_LINKS[i].id);
      if (section && section.offsetTop <= scrollPosition) {
        setActiveSection(NAV_LINKS[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
    setActiveSection(id);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-md py-5'
      }`}
    >
      <div className="cmyk-strip absolute top-0 left-0 right-0" />
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          className="flex items-center gap-2 group" 
          onClick={(e) => scrollToSection(e, 'home')}
        >
          <div className="bg-black text-white p-2 rounded-lg font-bold text-xl tracking-tighter group-hover:scale-105 transition-transform">
            MAX
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none text-slate-900 uppercase">Services</h1>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-slate-500 uppercase">ID Solutions</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.id}
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.id)}
              className={`transition-all duration-200 border-b-2 py-1 ${
                activeSection === link.id 
                ? 'text-black font-bold border-slate-900' 
                : 'text-slate-500 hover:text-black border-transparent'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, 'contact')}
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 hover:shadow-slate-300 active:scale-95"
          >
            Get Quote
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900 p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-2xl transition-all duration-300 ease-in-out overflow-hidden ${
        isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
      }`}>
        <nav className="container mx-auto px-6 py-8 flex flex-col gap-6 text-lg font-semibold">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.id}
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.id)}
              className={`transition-all ${
                activeSection === link.id 
                ? 'text-slate-900 pl-4 border-l-4 border-slate-900' 
                : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, 'contact')}
            className="bg-slate-900 text-white text-center py-4 rounded-2xl shadow-lg shadow-slate-200 active:scale-95 transition-transform"
          >
            Get Quote
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
