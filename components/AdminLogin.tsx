
import React, { useState } from 'react';
import { ADMIN_USER, ADMIN_PASS, STORE_NAME } from '../constants';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      onLoginSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-[300] bg-black flex items-center justify-center p-6 backdrop-blur-xl">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="w-full max-w-md bg-white/5 border border-white/10 p-10 rounded-[2.5rem] shadow-2xl backdrop-blur-md relative z-10">
        <div className="text-center mb-10">
          <div className="inline-block bg-black p-4 rounded-2xl border border-purple-500/50 mb-6 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="text-purple-400" viewBox="0 0 16 16"><path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/></svg>
          </div>
          <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Acceso de Administrador</h2>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-2">{STORE_NAME}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Usuario</label>
            <input 
              required
              type="text" 
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-700"
              placeholder="Nombre de usuario"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Contraseña</label>
            <input 
              required
              type="password" 
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-700"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-red-500 text-[10px] font-black uppercase text-center animate-bounce">Credenciales incorrectas</p>
          )}

          <div className="flex flex-col gap-3 pt-4">
            <button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all shadow-xl shadow-purple-500/20 active:scale-95"
            >
              Entrar al Sistema
            </button>
            <button 
              type="button"
              onClick={onCancel}
              className="w-full bg-white/5 border border-white/10 text-gray-500 hover:text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
