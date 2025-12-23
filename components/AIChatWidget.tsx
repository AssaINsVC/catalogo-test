
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Product } from '../types';
import { sendMessageToAI } from '../services/geminiService';

interface AIChatWidgetProps {
  currentProducts: Product[];
}

export const AIChatWidget: React.FC<AIChatWidgetProps> = ({ currentProducts }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '¡Hola! Soy tu asistente de AR Technology. ¿Buscas algo especial en nuestro catálogo?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: inputText };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    const responseText = await sendMessageToAI(userMsg.text, currentProducts);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="relative">
      {!isOpen ? (
        <button onClick={() => setIsOpen(true)} className="bg-purple-600 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all w-14 h-14 border border-white/20 flex items-center justify-center group">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/></svg>
        </button>
      ) : (
        <div className="bg-[#0a0a0a] rounded-3xl shadow-2xl w-[85vw] sm:w-96 border border-white/10 h-[450px] flex flex-col overflow-hidden animate-fade-in fixed bottom-24 right-6 sm:relative sm:bottom-0 sm:right-0">
          <div className="p-4 bg-purple-600 flex justify-between items-center text-white">
            <span className="font-black text-[10px] tracking-[0.2em]">ASISTENTE IA</span>
            <button onClick={() => setIsOpen(false)} className="bg-black/20 p-1 rounded-lg">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/></svg>
            </button>
          </div>
          <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-[#050505] scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`p-3.5 rounded-2xl text-[11px] font-medium leading-relaxed max-w-[85%] ${m.role === 'user' ? 'bg-purple-600 text-white ml-auto' : 'bg-white/5 border border-white/10 text-gray-300'}`}>
                {m.text}
              </div>
            ))}
            {isLoading && <div className="text-[10px] text-purple-500 font-bold animate-pulse">Escribiendo...</div>}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-[#0a0a0a] flex gap-2">
            <input 
              type="text" 
              value={inputText} 
              onChange={(e) => setInputText(e.target.value)} 
              placeholder="Pregúntame algo..." 
              className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs outline-none focus:ring-1 focus:ring-purple-500 text-white" 
            />
            <button type="submit" className="bg-purple-600 text-white p-2 rounded-xl transition-transform active:scale-90">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M15.854.146a.5.5 0 0 1 .11.304l-4.999 14.999a.5.5 0 0 1-.923.124l-3.129-4.812-4.812-3.129a.5.5 0 0 1 .124-.923L15.466.036a.5.5 0 0 1 .388.11z"/></svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
