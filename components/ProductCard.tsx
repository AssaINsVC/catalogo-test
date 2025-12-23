
import React from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100) 
    : 0;

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = `Hola, estoy interesado en ${product.name} (S/ ${product.price}). ¿Tienen disponibilidad?`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div 
      onClick={() => onSelect(product)}
      className="bg-white/5 rounded-[2.5rem] shadow-2xl transition-all duration-500 overflow-hidden flex flex-col h-full border border-white/10 group cursor-pointer hover:border-purple-500/50 hover:-translate-y-2 backdrop-blur-sm"
    >
      <div className="relative h-64 overflow-hidden bg-black/20">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-purple-600/90 text-white text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest border border-purple-400/30 backdrop-blur-md">
            {product.category}
          </span>
          {hasDiscount && (
            <span className="bg-green-500 text-black text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest animate-pulse border border-green-400/30">
              -{discountPercentage}% OFF
            </span>
          )}
        </div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-white text-black px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform">VER DETALLES</span>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-tight leading-tight group-hover:text-purple-400 transition-colors">{product.name}</h3>
        <p className="text-gray-400 text-xs mb-6 line-clamp-2 flex-grow font-medium">{product.description}</p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <div className="flex flex-col">
             {hasDiscount && <span className="text-[9px] text-gray-500 line-through font-bold">S/ {product.originalPrice?.toFixed(2)}</span>}
             <span className="text-xl font-black text-white tracking-tighter">S/ {product.price.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={handleWhatsAppClick} 
            className="flex items-center gap-2 bg-purple-600 hover:bg-[#25D366] text-white px-4 py-2.5 rounded-xl transition-all duration-300 active:scale-95 shadow-lg shadow-purple-600/20 hover:shadow-green-500/40 group/btn"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" className="transition-transform group-hover/btn:scale-110">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.501c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
            </svg>
            <span className="font-black text-[10px] uppercase tracking-widest">PEDIR</span>
          </button>
        </div>
      </div>
    </div>
  );
};
