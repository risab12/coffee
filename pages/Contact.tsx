
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants.tsx';

const Contact: React.FC = () => {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSent(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  return (
    <div className="pt-24 lg:pt-32">
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-cafe-green text-sm font-bold uppercase tracking-widest mb-4">Get in Touch</h2>
          <h1 className="text-4xl md:text-6xl font-bold serif text-cafe-brown">We'd Love to Hear From You</h1>
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have a question about our menu, interested in an event, or just want to say hi? Reach out using the form below.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Contact Details */}
            <div className="space-y-12">
               <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="p-4 bg-amber-50 rounded-2xl text-amber-900 shrink-0 h-fit">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold serif mb-2">Our Location</h3>
                      <p className="text-gray-600 leading-relaxed">{BUSINESS_INFO.address}</p>
                      <a href="#" className="text-amber-800 text-sm font-bold hover:underline mt-2 inline-block">Get Directions</a>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-900 shrink-0 h-fit">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold serif mb-2">Phone</h3>
                      <p className="text-gray-600 leading-relaxed">{BUSINESS_INFO.phone}</p>
                      <p className="text-gray-400 text-sm mt-1">Available during opening hours</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="p-4 bg-blue-50 rounded-2xl text-blue-900 shrink-0 h-fit">
                      <Mail size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold serif mb-2">Email</h3>
                      <p className="text-gray-600 leading-relaxed">{BUSINESS_INFO.email}</p>
                      <p className="text-gray-400 text-sm mt-1">We typically reply within 24 hours</p>
                    </div>
                  </div>
               </div>

               {/* Business Hours Summary */}
               <div className="p-8 bg-amber-950 text-white rounded-3xl space-y-4">
                  <h3 className="text-xl font-bold serif">Store Hours</h3>
                  <div className="space-y-2">
                    {BUSINESS_INFO.hours.map((h, i) => (
                       <div key={i} className="flex justify-between text-sm text-orange-100/70 border-b border-white/10 pb-2 last:border-0">
                          <span>{h.day}</span>
                          <span className="font-bold">{h.time}</span>
                       </div>
                    ))}
                  </div>
               </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {isSent ? (
                <div className="bg-green-50 p-12 rounded-3xl text-center space-y-6 border border-green-100 animate-in zoom-in duration-300">
                  <div className="flex justify-center">
                    <CheckCircle className="text-green-600 w-20 h-20" />
                  </div>
                  <h2 className="text-3xl font-bold serif text-green-900">Message Sent!</h2>
                  <p className="text-green-800/70 text-lg">Thank you for contacting us. One of our team members will get back to you shortly.</p>
                  <button 
                    onClick={() => setIsSent(false)}
                    className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="bg-cream p-8 md:p-12 rounded-3xl border border-amber-100 shadow-sm">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                        <input type="text" required placeholder="Full Name" className="w-full px-4 py-4 rounded-xl bg-white border border-gray-100 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                        <input type="email" required placeholder="email@example.com" className="w-full px-4 py-4 rounded-xl bg-white border border-gray-100 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Subject</label>
                      <input type="text" required placeholder="What is this regarding?" className="w-full px-4 py-4 rounded-xl bg-white border border-gray-100 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Your Message</label>
                      <textarea rows={6} required placeholder="How can we help you today?" className="w-full px-4 py-4 rounded-xl bg-white border border-gray-100 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all resize-none" />
                    </div>
                    <button type="submit" className="w-full py-5 bg-cafe-brown text-white rounded-xl font-bold text-lg hover:bg-amber-900 transition-all flex items-center justify-center gap-2">
                      Send Message <Send size={20} />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full relative">
        <div className="absolute inset-0 bg-gray-200">
           {/* Placeholder for Google Map */}
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14128.52843468535!2d85.3040371391786!3d27.713204362142753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fcb03d55fd%3A0x497b372a24866639!2sThamel%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1692134567890!5m2!1sen!2snp" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Cafe Location Map"
          />
        </div>
        <div className="absolute top-10 left-10 z-10 hidden lg:block">
           <div className="bg-white p-6 rounded-2xl shadow-xl border border-amber-100 max-w-xs">
              <h3 className="text-xl font-bold serif mb-2">The 4 Stories</h3>
              <p className="text-sm text-gray-600 mb-4">{BUSINESS_INFO.address}</p>
              <div className="flex gap-2">
                 <span className="w-3 h-3 bg-green-500 rounded-full mt-1 animate-pulse"></span>
                 <div>
                    <p className="text-xs font-bold text-green-700 uppercase">Open Now</p>
                    <p className="text-[10px] text-gray-400">Closes at 8:00 PM</p>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
