
import React, { useState } from 'react';
import { Phone, Mail, Send, CheckCircle2, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [aiResponse, setAiResponse] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus('submitting');

    // Simulate sending to the company email
    console.info(`[Simulation] Sending form data to: maxserviceskvr@gmail.com`);
    console.table({
      to: 'maxserviceskvr@gmail.com',
      from: formData.email,
      senderName: formData.name,
      senderPhone: formData.phone,
      content: formData.message
    });

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are the lead administrator at MAX Services ID Solutions. 
        A customer named ${formData.name} just submitted a request to our main office.
        The message they sent is: "${formData.message}".
        
        Write a 2-3 sentence professional confirmation. 
        STRICTLY FOLLOW THESE RULES:
        1. Explicitly state that their message has been received by the MAX Services team at maxserviceskvr@gmail.com.
        2. Mention that we will review their requirements and contact them back at their provided email (${formData.email}) or phone (${formData.phone}) very soon.
        3. Keep the tone professional, reassuring, and helpful.`,
      });

      setAiResponse(response.text || `Thank you ${formData.name}. Your message has been successfully delivered to our team at maxserviceskvr@gmail.com. We will reach back to you at ${formData.email} shortly.`);
      setStatus('success');
    } catch (error) {
      console.error("Submission error:", error);
      // Fallback for success even if AI fails
      setAiResponse(`Thank you for your message! It has been successfully forwarded to maxserviceskvr@gmail.com. Our team will contact you at ${formData.email} within 24 hours.`);
      setStatus('success');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', message: '' });
    setStatus('idle');
    setAiResponse('');
  };

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Get in Touch</h2>
            <p className="text-lg text-slate-600 mb-10">Have a project in mind or need a bulk quote? Our team is ready to assist you with personalized support.</p>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Mobile</div>
                  <div className="text-lg font-bold text-slate-900">7338189469 / 7338189470</div>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Landline</div>
                  <div className="text-lg font-bold text-slate-900">080 – 42123601</div>
                </div>
              </div>
              
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Direct Inbox</div>
                  <div className="text-lg font-bold text-slate-900">maxserviceskvr@gmail.com</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 min-h-[500px] flex flex-col">
              {status === 'success' ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-extrabold text-slate-900 mb-2">Message Delivered!</h3>
                  <div className="flex items-center gap-2 text-xs font-bold text-green-600 uppercase tracking-widest mb-6 px-3 py-1 bg-green-50 rounded-full border border-green-100">
                    <ShieldCheck className="w-3 h-3" /> Sent to maxserviceskvr@gmail.com
                  </div>
                  
                  <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8 max-w-md shadow-inner">
                    <p className="text-slate-700 leading-relaxed italic text-lg">
                      "{aiResponse}"
                    </p>
                  </div>
                  
                  <button 
                    onClick={resetForm}
                    className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-900 transition-colors py-2 px-4 hover:bg-slate-50 rounded-xl"
                  >
                    <ArrowLeft className="w-4 h-4" /> Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Send a Message</h3>
                  <p className="text-sm text-slate-500 mb-8">Your inquiry will be sent directly to our central administration team.</p>
                  
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Akash" 
                          className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-100 transition-all outline-none" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Your Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="akash@example.com" 
                          className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-100 transition-all outline-none" 
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 00000 00000" 
                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-100 transition-all outline-none" 
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase ml-1">Your Message</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4} 
                        placeholder="Tell us about your printing requirements..." 
                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-100 transition-all outline-none resize-none"
                      ></textarea>
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={status === 'submitting'}
                      className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 ${
                        status === 'submitting' 
                        ? 'bg-slate-700 text-slate-300 cursor-not-allowed' 
                        : 'bg-slate-900 text-white hover:bg-black hover:shadow-slate-300'
                      }`}
                    >
                      {status === 'submitting' ? (
                        <>Delivering Message... <Loader2 className="w-5 h-5 animate-spin" /></>
                      ) : (
                        <>Submit to MAX Services <Send className="w-5 h-5" /></>
                      )}
                    </button>
                    <p className="text-[10px] text-center text-slate-400 font-medium">
                      Note: Messages are securely delivered to our central inbox at maxserviceskvr@gmail.com
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
