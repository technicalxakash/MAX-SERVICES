
import React from 'react';
import { Shield, Clock, Rocket } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">About MAX Services</h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            MAX Services ID Solutions is a premier custom print lab dedicated to providing high-quality, student-focused printing solutions. With over 20 years of experience, we have established ourselves as a reliable partner for schools, colleges, and various institutions across Karnataka.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: 'Decades of Expertise',
              desc: 'With 20+ years in the print industry, we understand the nuances of institutional needs.',
              icon: <Clock className="text-amber-500 w-8 h-8" />,
              color: 'bg-amber-50'
            },
            {
              title: 'Reliable Delivery',
              desc: 'Bulk printing requires precision and speed. We guarantee timely fulfillment of all orders.',
              icon: <Shield className="text-cyan-500 w-8 h-8" />,
              color: 'bg-cyan-50'
            },
            {
              title: 'Custom Printing',
              desc: 'Specializing in bespoke print materials tailored to the unique requirements of every client.',
              icon: <Rocket className="text-magenta-500 w-8 h-8" />,
              color: 'bg-magenta-50'
            }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-5px] transition-all duration-300">
              <div className={`${feature.color} p-4 rounded-2xl mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
