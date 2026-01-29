
import React from 'react';
// Added missing 'Users' import
import { Coffee, Heart, Leaf, ShieldCheck, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Header */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-cafe-green text-sm font-bold uppercase tracking-widest mb-4">Our Journey</h2>
          <h1 className="text-4xl md:text-6xl font-bold serif text-cafe-brown">The 4 Stories</h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every cup has a beginning, and every guest brings a new chapter. We are more than a café; we are where stories intersect.
          </p>
        </div>
      </section>

      {/* The Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold serif text-cafe-brown">How We Started</h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Founded in the vibrant streets of Thamel, Kathmandu, **The 4 Stories** began with a simple dream: to create a space that balances the rush of modern life with the stillness of a local neighborhood haunt.
                </p>
                <p>
                  The name "The 4 Stories" represents the pillars of our establishment: 
                  <strong> Tradition</strong>, <strong>Quality</strong>, <strong>Community</strong>, and <strong>Innovation</strong>. We believe that a great cafe should serve both the body and the mind.
                </p>
                <p>
                  Our mission is to provide high-quality, ethically sourced coffee and wholesome meals in an environment that inspires productivity and fosters deep connections. We pride ourselves on our friendly service and attention to the smallest details.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-700">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Warm Service</h4>
                    <p className="text-sm text-gray-500">Service with a smile, always.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-green-50 rounded-lg text-green-700">
                    <Leaf size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Eco-Friendly</h4>
                    <p className="text-sm text-gray-500">Sustainable packaging used.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
                alt="Cafe Ambiance" 
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -right-10 bg-amber-900 text-white p-10 rounded-2xl hidden md:block">
                <p className="text-4xl font-bold serif mb-2">Since 2021</p>
                <p className="text-amber-200 uppercase tracking-widest text-sm font-bold">Serving Kathmandu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-4xl font-bold serif text-cafe-brown">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-amber-100 space-y-4 hover:shadow-lg transition-shadow">
               <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-900 mb-6">
                  <Coffee size={32} />
               </div>
               <h3 className="text-2xl font-bold serif">Quality Ingredients</h3>
               <p className="text-gray-600 leading-relaxed">
                 We select only the best local and international coffee beans. Our pastries are baked fresh every morning using traditional techniques.
               </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-amber-100 space-y-4 hover:shadow-lg transition-shadow">
               <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-900 mb-6">
                  <ShieldCheck size={32} />
               </div>
               <h3 className="text-2xl font-bold serif">A Safe Haven</h3>
               <p className="text-gray-600 leading-relaxed">
                 Fast internet, quiet zones, and comfortable seating. We've optimized our space for those who need to get things done or just unwind safely.
               </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-amber-100 space-y-4 hover:shadow-lg transition-shadow">
               <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-900 mb-6">
                  <Users size={32} />
               </div>
               <h3 className="text-2xl font-bold serif">Community First</h3>
               <p className="text-gray-600 leading-relaxed">
                 We host local artists, student meetups, and open mic nights. "The 4 Stories" is a stage for your own tales.
               </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
