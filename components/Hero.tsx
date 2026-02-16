
import React from 'react';
import { ArrowRight, Star, QrCode } from 'lucide-react';

const IDCard = ({ color, name, title }: { color: string; name: string; title: string }) => (
  <div className={`bg-white rounded-lg shadow-md border-t-8 ${color} overflow-hidden p-3 flex flex-col gap-2 scale-90 hover:scale-100 transition-transform duration-300 cursor-default h-full`}>
    <div className="flex justify-between items-start">
      <div className="w-8 h-8 bg-slate-100 rounded-sm flex items-center justify-center">
        <div className={`w-4 h-4 rounded-full ${color.replace('border-', 'bg-')}`} />
      </div>
      <div className="text-[6px] font-bold text-slate-400 uppercase text-right leading-none">
        Institutional<br />Identity
      </div>
    </div>
    
    <div className="flex gap-3">
      <div className="w-14 h-16 bg-slate-200 rounded-sm flex-shrink-0 flex items-center justify-center overflow-hidden">
        <img src={`https://i.pravatar.cc/150?u=${name}`} alt="profile" className="w-full h-full object-cover grayscale opacity-80" />
      </div>
      <div className="flex flex-col justify-center gap-1 overflow-hidden">
        <h4 className="text-[10px] font-extrabold text-slate-900 truncate">{name}</h4>
        <p className="text-[7px] text-slate-500 font-medium truncate">{title}</p>
        <div className="flex gap-1 mt-1">
          <div className="w-full h-[2px] bg-slate-100" />
          <div className="w-2/3 h-[2px] bg-slate-100" />
        </div>
      </div>
    </div>

    <div className="mt-auto flex justify-between items-end border-t border-slate-50 pt-2">
      <div className="flex flex-col gap-1">
        <div className="w-12 h-2 bg-slate-800" />
        <div className="flex gap-[1px]">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className={`h-2 bg-slate-800 ${Math.random() > 0.5 ? 'w-[1px]' : 'w-[2px]'}`} />
          ))}
        </div>
      </div>
      <QrCode className="w-6 h-6 text-slate-300" />
    </div>
  </div>
);

const Hero: React.FC = () => {
  const cards = [
    { color: 'border-blue-600', name: 'Alex Chen', title: 'Northwood Academy' },
    { color: 'border-rose-800', name: 'Sophia Rodriguez', title: 'Uritioool Univeesity' },
    { color: 'border-green-800', name: 'Euria Neisl', title: 'Riverlwode College' },
    { color: 'border-amber-700', name: 'Raj Patel', title: 'Nortlwood Academy' },
    { color: 'border-orange-600', name: 'Rojt Patsl', title: 'Ttucl floor kion fodopd' },
    { color: 'border-emerald-600', name: 'Tonnwn Kivesn', title: 'Tech Innovate Institute' },
    { color: 'border-cyan-700', name: 'Etrcrp Vorllen', title: 'Riverside College' },
    { color: 'border-purple-800', name: 'Harbot Gekortt', title: 'Sitenside Collegy' },
    { color: 'border-lime-500', name: 'Strtqr Cortatp', title: 'Green Valley College' },
  ];

  return (
    <div className="relative min-h-[90vh] flex items-center bg-white overflow-hidden py-12 lg:py-0">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 translate-x-1/2 z-0" />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-2/5">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full gold-gradient text-white text-sm font-bold shadow-lg mb-8">
            <Star className="w-4 h-4 fill-white" />
            <span>20+ Years of Experience</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Your Premier <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-magenta-500 to-amber-500" style={{ backgroundImage: 'linear-gradient(to right, #0891b2, #db2777, #d97706)' }}>Institutional Print Partner</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
            Professional Custom Print Lab services specializing in student projects and high-quality identification solutions for schools and colleges.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services" 
              className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 hover:translate-y-[-2px] transition-all shadow-xl shadow-slate-200"
            >
              View Our Services <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border-2 border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-slate-50 transition-all text-center"
            >
              Contact Us
            </a>
          </div>
        </div>
        
        <div className="lg:w-3/5 relative group">
          {/* THE ID CARD GRID */}
          <div className="relative z-10 p-8 rounded-[2rem] bg-gradient-to-br from-slate-200 to-slate-100 shadow-2xl overflow-hidden border border-slate-300">
             <div className="grid grid-cols-2 md:grid-cols-3 gap-2 relative z-10">
                {cards.map((card, idx) => (
                  <IDCard key={idx} {...card} />
                ))}
             </div>
             
             {/* The Gold Badge - Matches User Reference */}
             <div className="absolute top-4 left-4 z-20 transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <div className="w-24 h-24 bg-amber-400 rounded-full flex items-center justify-center shadow-2xl border-4 border-dashed border-white/40 p-1">
                   <div className="w-full h-full rounded-full gold-gradient flex flex-col items-center justify-center text-white text-center shadow-inner">
                      <span className="text-lg font-black leading-none">20+</span>
                      <span className="text-[7px] font-bold uppercase tracking-tight">Years<br/>Experience</span>
                   </div>
                </div>
                {/* Badge sunburst effect */}
                <div className="absolute inset-0 gold-gradient rounded-full -z-10 animate-pulse opacity-30 blur-lg" />
             </div>

             {/* Background branding text */}
             <div className="absolute bottom-8 right-8 opacity-5 select-none pointer-events-none">
                <h2 className="text-6xl font-black text-slate-900">MAX SERVICES</h2>
             </div>
          </div>
          
          {/* Outer glows */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-magenta-200 rounded-full blur-[80px] opacity-30 -z-10" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-cyan-200 rounded-full blur-[80px] opacity-30 -z-10" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
