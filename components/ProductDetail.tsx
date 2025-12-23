
import React, { useState } from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const gallery = [product.imageUrl, ...(product.images || [])].filter(img => img && img.trim() !== '');
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleWhatsAppClick = () => {
    const message = `Hola, quiero comprar: ${product.name} (S/ ${product.price}). ¿Tienen stock?`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050505] animate-fade-in">
      {/* Navbar de Detalle */}
      <div className="bg-black/50 backdrop-blur-md sticky top-0 z-30 border-b border-white/10 px-4 py-4">
        <div className="max-w-7xl mx-auto">
          <button onClick={onBack} className="flex items-center text-gray-400 hover:text-purple-400 transition-colors font-black text-[10px] tracking-widest uppercase group">
            <div className="bg-white/5 group-hover:bg-purple-500/20 p-2 rounded-xl mr-3 border border-white/10 transition-colors">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/></svg>
            </div>
            VOLVER AL CATÁLOGO
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Galería Premium */}
          <div className="w-full lg:w-1/2">
            <div className="aspect-square bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/10 relative group shadow-2xl">
              <img src={gallery[currentIndex]} className="w-full h-full object-contain p-8 sm:p-12 transition-all duration-700" alt={product.name} />
              {gallery.length > 1 && (
                <div className="absolute inset-0 flex justify-between items-center px-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setCurrentIndex((currentIndex - 1 + gallery.length) % gallery.length)} className="bg-black/50 p-4 rounded-2xl border border-white/10 hover:bg-purple-600 transition-colors text-white">←</button>
                  <button onClick={() => setCurrentIndex((currentIndex + 1) % gallery.length)} className="bg-black/50 p-4 rounded-2xl border border-white/10 hover:bg-purple-600 transition-colors text-white">→</button>
                </div>
              )}
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-4 mt-6 overflow-x-auto pb-4 scrollbar-hide">
                {gallery.map((img, i) => (
                  <button key={i} onClick={() => setCurrentIndex(i)} className={`w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${currentIndex === i ? 'border-purple-500 scale-105' : 'border-white/5 opacity-50'}`}>
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info de Producto */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <span className="inline-block bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-lg mb-6">{product.category}</span>
            <h1 className="text-4xl sm:text-7xl font-black text-white italic uppercase tracking-tighter mb-6 leading-none">{product.name}</h1>
            
            <div className="flex items-baseline gap-6 mb-10">
              <span className="text-5xl font-black text-purple-500 tracking-tighter">S/ {product.price.toFixed(2)}</span>
              {product.originalPrice && <span className="text-2xl text-gray-600 line-through font-bold">S/ {product.originalPrice.toFixed(2)}</span>}
            </div>

            <div className="mb-12">
              <h3 className="text-purple-400 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Descripción</h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-medium whitespace-pre-wrap">{product.description}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-white/5">
              <button 
                onClick={handleWhatsAppClick} 
                className="flex-grow bg-purple-600 hover:bg-[#25D366] text-white font-black uppercase tracking-[0.2em] py-6 rounded-2xl flex items-center justify-center gap-4 transition-all shadow-xl shadow-purple-600/20 active:scale-95 group"
              >
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16" className="transition-transform group-hover:scale-110">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.501c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                </svg>
                PEDIR POR WHATSAPP
              </button>
              <button onClick={onBack} className="px-10 py-6 rounded-2xl border border-white/10 font-black text-[10px] uppercase tracking-widest text-gray-500 hover:text-white transition-all hover:bg-white/5">
                CERRAR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
