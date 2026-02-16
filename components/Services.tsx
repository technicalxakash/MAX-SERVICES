
import React from 'react';
import { SERVICES } from '../constants.tsx';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-sm font-bold tracking-widest text-slate-400 uppercase">What We Offer</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2">Comprehensive Printing Solutions</h2>
            <p className="text-slate-600 mt-4">From identification to graduation, we provide every physical asset an institution needs to function smoothly.</p>
          </div>
          <div className="h-1 flex-grow border-b border-slate-200 mb-2 ml-4 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative bg-white rounded-3xl shadow-sm border border-slate-100 hover:border-slate-900 hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="p-8 flex flex-col h-full transition-transform duration-500 group-hover:-translate-y-4">
                <div className="text-slate-400 group-hover:text-slate-900 group-hover:scale-110 transition-all duration-500 mb-6 inline-block">
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-black transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed transition-all duration-500 line-clamp-2 group-hover:line-clamp-none">
                  {service.description}
                </p>
                
                {/* Invisible spacer that pushes the button content */}
                <div className="mt-auto pt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="flex items-center gap-2 text-sm font-bold text-slate-900 group/btn">
                    Get a Quote 
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Decorative accent that appears on hover */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              {/* Background Glow */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-slate-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
