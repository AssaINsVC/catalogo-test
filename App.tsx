
import React, { useState, useEffect, useRef } from 'react';
import { GOOGLE_SHEET_CSV_URL, STORE_NAME, STORE_ADDRESS, WHATSAPP_NUMBER, MAPS_URL } from './constants';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { AIChatWidget } from './components/AIChatWidget';
import { AdminLogin } from './components/AdminLogin';
import { AdminPanel } from './components/AdminPanel';
import { initializeChat } from './services/geminiService';
import { Product, ViewState } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.CATALOG);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const scrollPositionRef = useRef<number>(0);

  const parseCSVLine = (line: string) => {
    const separator = line.includes(';') ? ';' : ',';
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') inQuotes = !inQuotes;
      else if (char === separator && !inQuotes) {
        result.push(current.trim().replace(/^"|"$/g, ''));
        current = '';
      } else { current += char; }
    }
    result.push(current.trim().replace(/^"|"$/g, ''));
    return result;
  };

  const fetchProducts = async (manual = false) => {
    if (manual) setIsRefreshing(true); else setIsLoading(true);
    try {
      const response = await fetch(`${GOOGLE_SHEET_CSV_URL}&t=${Date.now()}`);
      const text = await response.text();
      const rows = text.split(/\r?\n/).filter(r => r.trim().length > 0);
      const parsed: Product[] = rows.map((row) => {
        const cols = parseCSVLine(row);
        if (!cols[1] || !cols[2] || cols[1].toLowerCase().includes('id')) return null;
        return {
          id: cols[1], 
          name: cols[2], 
          description: cols[3] || '',
          price: parseFloat(String(cols[4]).replace(/[^0-9.]/g, '')) || 0,
          originalPrice: cols[5] ? parseFloat(String(cols[5]).replace(/[^0-9.]/g, '')) : undefined,
          category: cols[6] || 'General', 
          imageUrl: cols[7] || 'https://via.placeholder.com/400',
          images: [cols[8], cols[9], cols[10]].filter(img => img && img.startsWith('http'))
        };
      }).filter(p => p !== null) as Product[];
      
      if (parsed.length > 0) {
        setProducts(parsed);
        initializeChat(parsed);
        const now = new Date();
        setLastUpdated(`${now.toLocaleDateString()} ${now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', hour12: true}).toUpperCase()}`);
      }
    } catch (e) { 
      console.error("Error fetching products:", e); 
    } finally { 
      setIsLoading(false); 
      setIsRefreshing(false); 
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleProductSelect = (product: Product) => {
    scrollPositionRef.current = window.scrollY;
    setSelectedProduct(product);
    setCurrentView(ViewState.PRODUCT_DETAIL);
    window.scrollTo(0, 0);
  };

  const handleBackToCatalog = () => {
    setCurrentView(ViewState.CATALOG);
    setSelectedProduct(null);
    setTimeout(() => {
      window.scrollTo({ top: scrollPositionRef.current, behavior: 'instant' });
    }, 10);
  };

  const handleAdminSave = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    // Nota: En una SPA real aquí se enviaría al backend. 
    // Por ahora actualizamos el estado local.
  };

  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
    (categoryFilter === 'Todos' || p.category === categoryFilter)
  );

  // Renderizado Condicional SPA
  if (currentView === ViewState.PRODUCT_DETAIL && selectedProduct) {
    return <ProductDetail product={selectedProduct} onBack={handleBackToCatalog} />;
  }

  if (currentView === ViewState.ADMIN_LOGIN) {
    return (
      <AdminLogin 
        onLoginSuccess={() => setCurrentView(ViewState.ADMIN_PANEL)} 
        onCancel={() => setCurrentView(ViewState.CATALOG)} 
      />
    );
  }

  if (currentView === ViewState.ADMIN_PANEL) {
    return (
      <AdminPanel 
        products={products} 
        onSave={handleAdminSave} 
        onBack={() => setCurrentView(ViewState.CATALOG)} 
        onRefresh={() => fetchProducts(true)}
        onPublish={() => alert("Cambios sincronizados (simulado)")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Header Compacto */}
      <header className="header-glass sticky top-0 z-50 border-b border-white/10 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="bg-purple-600 p-1.5 rounded-lg shadow-lg shadow-purple-600/20">
               <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/></svg>
            </div>
            <h1 className="text-xs sm:text-lg font-black italic uppercase tracking-tighter">{STORE_NAME}</h1>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Buscar..." 
              value={searchTerm} 
              onChange={(e)=>setSearchTerm(e.target.value)}
              className="w-24 sm:w-48 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-[10px] sm:text-xs outline-none focus:ring-1 focus:ring-purple-500 transition-all"
            />
            <button onClick={() => fetchProducts(true)} className={`p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors ${isRefreshing ? 'animate-spin text-purple-500' : 'text-gray-400'}`}>
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/></svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 py-6 flex-grow animate-fade-in">
        {/* Banner Hero */}
        <div className="mb-8 relative h-48 sm:h-96 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
          <div className="relative h-full flex flex-col justify-center px-8 sm:px-16">
            <h2 className="text-3xl sm:text-6xl font-black italic uppercase tracking-tighter leading-none mb-2 animate-fade-in">AUDIO DE <br/><span className="text-purple-500">ALTO NIVEL</span></h2>
            <p className="text-gray-400 text-[10px] sm:text-sm font-bold uppercase tracking-[0.2em]">Importadores Directos Rioja</p>
          </div>
        </div>

        {/* Categorías */}
        <div className="mb-10">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 snap-x snap-mandatory">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={()=>setCategoryFilter(cat)} 
                className={`flex-shrink-0 px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all snap-start whitespace-nowrap ${categoryFilter === cat ? 'bg-purple-600 border-purple-400 shadow-lg shadow-purple-600/20' : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
            <div className="w-8 shrink-0"></div>
          </div>
        </div>

        {/* Título y Sync */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl sm:text-4xl font-black italic uppercase tracking-tighter shimmer-text shrink-0">NUESTRO CATÁLOGO</h2>
            {lastUpdated && (
              <div className="hidden sm:flex flex-col border-l border-white/10 pl-4 leading-none">
                <span className="text-[7px] font-black text-purple-400 uppercase tracking-widest opacity-70">ACTUALIZADO</span>
                <span className="text-[9px] text-gray-500 font-bold">{lastUpdated}</span>
              </div>
            )}
          </div>
          {lastUpdated && <span className="sm:hidden text-[8px] text-purple-500/50 font-black tracking-widest uppercase mb-1">Sync: {lastUpdated}</span>}
          <div className="flex-grow h-px bg-white/10 hidden sm:block"></div>
          <div className="w-2 h-2 rounded-full bg-purple-600 hidden sm:block"></div>
        </div>

        {isLoading ? (
          <div className="py-20 text-center">
            <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(p => <ProductCard key={p.id} product={p} onSelect={handleProductSelect} />)}
          </div>
        )}

        {/* Ubicación */}
        <section className="mt-20 mb-10 max-w-4xl mx-auto">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group hover:border-purple-500/30 transition-colors">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-600"></div>
            <div className="flex items-center gap-5">
              <div className="bg-purple-600/10 p-4 rounded-2xl border border-purple-500/20 text-purple-500 hidden sm:block">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/></svg>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-500 mb-1">Visítanos en Rioja</h3>
                <p className="text-xs sm:text-sm font-bold text-white tracking-tight">{STORE_ADDRESS}</p>
              </div>
            </div>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto bg-white text-black hover:bg-purple-600 hover:text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl active:scale-95 text-center">
              CÓMO LLEGAR
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 bg-black/20 text-center flex flex-col items-center gap-4">
        <p className="text-[9px] font-black uppercase tracking-[0.5em] text-gray-700">{STORE_NAME} — RIOJA, PERÚ</p>
        <button 
          onClick={() => setCurrentView(ViewState.ADMIN_LOGIN)}
          className="text-[8px] font-black uppercase tracking-widest text-gray-800 hover:text-purple-900 transition-colors"
        >
          Acceso Staff
        </button>
      </footer>

      {/* Acciones Flotantes */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
        <a 
          href={`https://wa.me/${WHATSAPP_NUMBER}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all border border-white/10 flex items-center justify-center w-14 h-14"
        >
           <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326z"/></svg>
        </a>
        <AIChatWidget currentProducts={products} />
      </div>
    </div>
  );
};

export default App;
