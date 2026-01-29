
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants.tsx';
import { Maximize2, X } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <div className="pt-24 lg:pt-32">
      <section className="py-16 bg-cream text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-cafe-green text-sm font-bold uppercase tracking-widest mb-4">Our Space</h2>
           <h1 className="text-4xl md:text-6xl font-bold serif text-cafe-brown">Captured Moments</h1>
           <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
             A glimpse into the life and textures of The 4 Stories. Every corner has a soul.
           </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {GALLERY_IMAGES.map((img) => (
              <div 
                key={img.id} 
                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md transition-all hover:shadow-2xl"
                onClick={() => setSelectedImg(img.url)}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-6">
                   <div className="p-3 bg-white/20 rounded-full backdrop-blur-md mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <Maximize2 size={24} />
                   </div>
                   <h3 className="text-xl font-bold serif text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {img.title}
                   </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
             <p className="text-gray-400 italic font-serif">Follow us on Instagram <span className="text-amber-900 font-bold">@the4stories</span> for daily brew inspiration.</p>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
          onClick={() => setSelectedImg(null)}
        >
           <button 
             className="absolute top-8 right-8 text-white hover:text-amber-400 transition-colors"
             onClick={() => setSelectedImg(null)}
           >
              <X size={40} />
           </button>
           <img 
             src={selectedImg} 
             alt="Selected" 
             className="max-w-full max-h-full rounded-lg shadow-2xl animate-in zoom-in-95 duration-500" 
           />
        </div>
      )}
    </div>
  );
};

export default Gallery;
