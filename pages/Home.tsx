
import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Users, Leaf, ChevronRight, ArrowRight } from 'lucide-react';
import { MENU_ITEMS } from '../constants.tsx';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 scale-105 animate-pulse-slow"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-4 py-1 bg-amber-600/20 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-medium tracking-widest uppercase mb-4">
            Established in Thamel
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight serif">
            Fresh Coffee.<br />
            Cozy Vibes.<br />
            <span className="text-amber-400">Local Love.</span>
          </h1>
          <p className="text-xl md:text-2xl text-orange-50/90 max-w-2xl mx-auto font-light leading-relaxed">
            Discover your sanctuary in the heart of Kathmandu. From morning roasts to evening chats, your next story starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link 
              to="/menu" 
              className="w-full sm:w-auto px-8 py-4 bg-amber-700 hover:bg-amber-800 text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              View Menu <ChevronRight size={20} />
            </Link>
            <Link 
              to="/booking" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md rounded-full font-bold transition-all flex items-center justify-center gap-2"
            >
              Book a Table
            </Link>
          </div>
        </div>

        {/* Floating scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-3 transform transition-transform hover:rotate-0 duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop" 
                  alt="Cafe Interior" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-cafe-green/10 rounded-full -z-0"></div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-amber-900/10 rounded-full -z-0"></div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-cafe-green text-sm font-bold uppercase tracking-widest">Our Philosophy</h2>
                <h3 className="text-4xl md:text-5xl font-bold serif text-cafe-brown leading-tight">
                  A Cozy Retreat for Students & Professionals
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  The 4 Stories isn't just a cafe; it's a community hub designed for the modern soul. Whether you're a student deep in textbooks, a professional seeking a quiet workspace, or a resident catching up with friends, we provide the perfect ambiance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-amber-100 text-center">
                  <div className="inline-flex p-3 bg-amber-50 rounded-lg text-amber-700 mb-4">
                    <Coffee size={24} />
                  </div>
                  <h4 className="font-bold mb-1">Premium Roast</h4>
                  <p className="text-sm text-gray-500">Ethically sourced beans.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-amber-100 text-center">
                  <div className="inline-flex p-3 bg-emerald-50 rounded-lg text-emerald-700 mb-4">
                    <Leaf size={24} />
                  </div>
                  <h4 className="font-bold mb-1">Freshly Baked</h4>
                  <p className="text-sm text-gray-500">Made daily in-house.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-amber-100 text-center">
                  <div className="inline-flex p-3 bg-blue-50 rounded-lg text-blue-700 mb-4">
                    <Users size={24} />
                  </div>
                  <h4 className="font-bold mb-1">Co-working</h4>
                  <p className="text-sm text-gray-500">Fast WiFi & plugs.</p>
                </div>
              </div>

              <div className="pt-4">
                <Link to="/about" className="inline-flex items-center gap-2 text-amber-800 font-bold hover:gap-3 transition-all underline decoration-amber-200 decoration-4 underline-offset-8">
                  Learn more about our story <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Highlights */}
      <section className="py-24 bg-amber-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-800/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-amber-400 text-sm font-bold uppercase tracking-widest mb-4">Taste the Craft</h2>
              <h3 className="text-4xl md:text-5xl font-bold serif leading-tight">Handcrafted with care, poured with love.</h3>
            </div>
            <Link to="/menu" className="px-6 py-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
              Explore Full Menu <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {MENU_ITEMS.filter(item => ['c1', 't1', 'p1', 's1'].includes(item.id)).map((item) => (
                <div key={item.id} className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all">
                  <div className="mb-6 flex justify-between items-start">
                    <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">{item.category}</span>
                    <span className="text-xl font-bold serif">{item.price}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2 group-hover:text-amber-400 transition-colors">{item.name}</h4>
                  <p className="text-orange-50/60 text-sm leading-relaxed">{item.description}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Testimonial Placeholder */}
      <section className="py-24 bg-orange-50/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-amber-200 mb-8 flex justify-center">
            {[1,2,3,4,5].map(i => <svg key={i} className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>)}
          </div>
          <blockquote className="text-3xl md:text-4xl font-serif text-cafe-brown mb-8 leading-relaxed italic">
            "The best atmosphere in Thamel to get work done. The coffee is exceptional and the staff treat you like family."
          </blockquote>
          <cite className="not-italic font-bold text-gray-600 block">— Sarah J., Freelancer</cite>
        </div>
      </section>
    </div>
  );
};

export default Home;
