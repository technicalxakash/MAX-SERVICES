
import React from 'react';

const Footer: React.FC = () => {
  // Programmatic scroll handler to ensure offset and smooth behavior match the header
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
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-black text-white p-2 rounded-lg font-bold text-xl tracking-tighter">
                MAX
              </div>
              <div>
                <h1 className="text-lg font-bold leading-none text-slate-900 uppercase">Services</h1>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-slate-500 uppercase">ID Solutions</p>
              </div>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-6">
              Professional custom print lab solutions for educational institutions and corporate clients across India. Your trusted partner for high-volume ID card and collateral production.
            </p>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Head Office</div>
            <p className="text-sm text-slate-600">Rajajinagar, Bengaluru – 560010</p>
          </div>
          
          <div>
            <h4 className="text-slate-900 font-bold mb-8 text-xl">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => scrollToSection(e, 'about')}
                  className="text-blue-600 hover:text-blue-800 font-medium transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => scrollToSection(e, 'services')}
                  className="text-blue-600 hover:text-blue-800 font-medium transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="#locations" 
                  onClick={(e) => scrollToSection(e, 'locations')}
                  className="text-blue-600 hover:text-blue-800 font-medium transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                  Our Locations
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="text-blue-600 hover:text-blue-800 font-medium transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                  Get Quote
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-slate-900 font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li>
                <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-widest mb-1">Email Support</span> 
                <span className="text-slate-700">maxserviceskvr@gmail.com</span>
              </li>
              <li>
                <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-widest mb-1">Mobile</span> 
                <span className="text-slate-700">7338189469</span>
              </li>
              <li>
                <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-widest mb-1">Landline</span> 
                <span className="text-slate-700">080 – 42123601</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-200">
          <p className="text-slate-400 text-xs mb-4 md:mb-0">
            © {new Date().getFullYear()} MAX Services ID Solutions. All rights reserved.
          </p>
          <div className="flex gap-4">
             <div className="w-4 h-1 bg-cyan-400 rounded-full" />
             <div className="w-4 h-1 bg-magenta-400 rounded-full" />
             <div className="w-4 h-1 bg-yellow-400 rounded-full" />
             <div className="w-4 h-1 bg-slate-900 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
