
import React from 'react';
import { MapPin, Navigation, Phone } from 'lucide-react';

const Locations: React.FC = () => {
  return (
    <div className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Our Presence</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Strategically located to serve students and institutions across major educational hubs in Karnataka.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Head Office */}
          <div className="lg:col-span-1 bg-white p-8 rounded-3xl border-2 border-slate-900 shadow-xl relative">
            <div className="absolute -top-4 left-8 bg-slate-900 text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest">
              Head Office
            </div>
            <div className="mb-6 bg-slate-100 w-14 h-14 rounded-2xl flex items-center justify-center text-slate-900">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-extrabold mb-2">Bengaluru</h3>
            <p className="text-slate-500 mb-2 font-medium"># 738, Bhashyam Circle, 5th Block, Rajajinagar, Bengaluru – 560010</p>
            <div className="flex items-center gap-2 text-slate-600 mb-6 text-sm">
              <Phone className="w-4 h-4" /> 080 – 42123601
            </div>
            <a href="https://www.google.com/maps/search/?api=1&query=MAX+Services+Bhashyam+Circle+Rajajinagar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-900 font-bold hover:underline">
              <Navigation className="w-4 h-4" /> Get Directions
            </a>
          </div>

          {/* Mysore Branch */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all">
            <div className="mb-6 bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-slate-400">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Mysore</h3>
            <p className="text-slate-500 mb-4">Serving the heart of educational heritage in Mysore.</p>
            <div className="flex items-center gap-2 text-slate-700 font-bold mb-2">
              <Phone className="w-4 h-4" /> 7338189467
            </div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Branch Office</div>
          </div>

          {/* Udupi Branch */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all">
            <div className="mb-6 bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-slate-400">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Udupi</h3>
            <p className="text-slate-500 mb-4">Expert printing services for coastal institutions.</p>
            <div className="flex items-center gap-2 text-slate-700 font-bold mb-2">
              <Phone className="w-4 h-4" /> 7338189465
            </div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Branch Office</div>
          </div>
        </div>

        {/* Live Google Map Iframe Container */}
        <div className="mt-12 w-full h-[450px] bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31103.45488004028!2d77.53555575227408!3d12.976210019377843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3df3bd22e4bf%3A0x90da95d8f76652ec!2sMax%20Services!5e0!3m2!1sen!2sin!4v1771247357669!5m2!1sen!2sin" 
            width="100%"
            height="100%"
            className="w-full h-full border-0"
            style={{ border: 0 }}
            allowFullScreen
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            title="MAX Services Location Map"
          />
        </div>
      </div>
    </div>
  );
};

export default Locations;
