
import React from 'react';
import { Database, Zap, Repeat } from 'lucide-react';

const VDPSection: React.FC = () => {
  return (
    <div className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-magenta-500 to-yellow-500" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-extrabold mb-8">Powering Bulk Personalization with VDP</h2>
          <p className="text-xl text-slate-400 mb-10 leading-relaxed">
            Variable Data Printing (VDP) allows us to change elements such as text, graphics, and images from one printed piece to the next, without stopping or slowing down the printing process.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-cyan-400">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Dynamic Data Integration</h4>
                <p className="text-slate-400">Import student databases seamlessly for automated field population.</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-magenta-400">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">High-Speed Processing</h4>
                <p className="text-slate-400">Process thousands of unique records in a fraction of the time compared to traditional methods.</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-yellow-400">
                <Repeat className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">100% Accuracy</h4>
                <p className="text-slate-400">Eliminate manual entry errors with automated data-to-print mapping.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl relative z-10">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Dynamic Preview System</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { name: 'Rahul Sharma', id: 'STUD001', dept: 'Science' },
                { name: 'Priya Patel', id: 'STUD002', dept: 'Arts' },
                { name: 'Aditya Kumar', id: 'STUD003', dept: 'Commerce' },
              ].map((record, i) => (
                <div key={i} className={`p-4 rounded-xl border ${i === 1 ? 'bg-slate-700 border-cyan-500 shadow-lg scale-105' : 'bg-slate-900/50 border-slate-700 opacity-50'} transition-all duration-500 flex items-center gap-4`}>
                   <div className="w-12 h-12 bg-slate-800 rounded-full flex-shrink-0 border border-slate-600" />
                   <div className="flex-grow">
                     <div className="text-xs text-slate-500 font-bold uppercase mb-1">Entry #{i + 1}</div>
                     <div className="text-md font-bold text-white">{record.name}</div>
                     <div className="text-[10px] text-slate-400 font-mono">{record.id} | {record.dept}</div>
                   </div>
                   {i === 1 && <div className="text-[10px] px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-md font-bold animate-pulse">PRINTING...</div>}
                </div>
              ))}
            </div>
          </div>
          
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-magenta-500/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
};

export default VDPSection;
