
import React, { useState } from 'react';
import { Product } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

interface AdminPanelProps {
  products: Product[];
  onSave: (updatedProducts: Product[]) => void;
  onBack: () => void;
  onRefresh: () => void;
  onPublish: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ products, onSave, onBack, onRefresh, onPublish }) => {
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = (product: Product) => {
    const secondaryImages = product.images ? [...product.images] : [];
    while (secondaryImages.length < 3) secondaryImages.push('');
    setEditingProduct({ ...product, images: secondaryImages });
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct({
      id: 'PROD-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      name: '',
      description: '',
      price: 0,
      category: 'General',
      imageUrl: '',
      images: ['', '', '']
    });
    setIsModalOpen(true);
  };

  const updateSecondaryImage = (index: number, value: string) => {
    if (!editingProduct || !editingProduct.images) return;
    const newImages = [...editingProduct.images];
    newImages[index] = value;
    setEditingProduct({ ...editingProduct, images: newImages });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const cleanSecondaryImages = (editingProduct.images || []).filter(img => img && img.trim() !== '');

    const finalProduct = {
      ...editingProduct,
      images: cleanSecondaryImages,
      price: Number(editingProduct.price) || 0,
      originalPrice: editingProduct.originalPrice ? Number(editingProduct.originalPrice) : undefined
    } as Product;

    const updated = [...products];
    const index = updated.findIndex(p => p.id === finalProduct.id);
    if (index > -1) updated[index] = finalProduct;
    else updated.push(finalProduct);

    onSave(updated);
    setIsModalOpen(false);
    setEditingProduct(null);
    alert("Guardado localmente. Recuerda actualizar tu Excel manualmente con estos datos.");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 sm:p-12 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tighter italic uppercase shimmer-text">Inventario</h1>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Gestión de Stock</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={handleAddNew} className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">
              + Nuevo Producto
            </button>
            <button onClick={onBack} className="bg-white/5 border border-white/10 text-gray-400 hover:text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">
              Salir
            </button>
          </div>
        </div>

        <div className="bg-white/5 rounded-[2.5rem] border border-white/10 overflow-hidden backdrop-blur-md shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-6 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Producto</th>
                  <th className="px-6 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 text-right">Opciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={p.imageUrl} className="w-12 h-12 rounded-xl object-cover border border-white/10 bg-white/5" alt="" />
                        <div>
                          <p className="font-bold text-xs uppercase">{p.name}</p>
                          <p className="text-[10px] text-purple-400 font-black">S/ {Number(p.price).toFixed(2)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                        <button onClick={() => handleEdit(p)} className="p-3 bg-white/5 hover:bg-purple-500/20 rounded-xl text-purple-400 transition-all border border-white/5 font-black text-[9px]">
                          EDITAR
                        </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isModalOpen && editingProduct && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl overflow-y-auto">
          <div className="bg-[#0a0a0a] w-full max-w-4xl rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden my-auto animate-fade-in relative flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-black/40">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter shimmer-text">Editor de Producto</h3>
                <button onClick={() => setIsModalOpen(false)} className="bg-white/5 p-3 rounded-full border border-white/10 text-xs">CERRAR</button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-8 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Nombre del Producto</label>
                  <input required type="text" value={editingProduct.name || ''} onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-white outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Categoría</label>
                  <input required type="text" value={editingProduct.category || ''} onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Descripción</label>
                <textarea required rows={3} value={editingProduct.description || ''} onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white resize-none outline-none"></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-purple-400">Precio Actual (S/)</label>
                  <input required type="number" step="0.01" value={editingProduct.price || 0} onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value) || 0})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xl font-black text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Precio Original (S/)</label>
                  <input type="number" step="0.01" value={editingProduct.originalPrice || ''} onChange={(e) => setEditingProduct({...editingProduct, originalPrice: parseFloat(e.target.value) || undefined})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xl font-black text-gray-400" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">ID (Columna B)</label>
                  <input required type="text" value={editingProduct.id || ''} onChange={(e) => setEditingProduct({...editingProduct, id: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-gray-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-purple-400">Imagen Principal (Columna H)</label>
                  <input required type="text" value={editingProduct.imageUrl || ''} onChange={(e) => setEditingProduct({...editingProduct, imageUrl: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-xs text-white" placeholder="URL de imagen" />
                  {editingProduct.imageUrl && <img src={editingProduct.imageUrl} className="h-20 rounded-xl mt-2 border border-white/10" alt="Preview" />}
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Galería Adicional (Col I, J, K)</label>
                  {(editingProduct.images || []).map((img, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input 
                        type="text" 
                        value={img} 
                        onChange={(e) => updateSecondaryImage(idx, e.target.value)} 
                        className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-[10px] text-white" 
                        placeholder={`Imagen ${idx + 1} URL`} 
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-purple-600 text-white font-black uppercase tracking-[0.3em] py-6 rounded-3xl hover:bg-purple-500 transition-all shadow-2xl">
                Guardar Cambios Locales
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
