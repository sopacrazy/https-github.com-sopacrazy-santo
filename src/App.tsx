/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  ChevronLeft,
  Heart,
  Minus,
  Plus,
  Search,
  LayoutGrid,
  SlidersHorizontal,
  Home,
  MapPin,
  ShoppingBag,
  User,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'home' | 'details';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const categories = [
    { name: 'Sanduíche', icon: '🥪', active: true },
    { name: 'Pizza', icon: '🍕', active: false },
    { name: 'Hambúrguer', icon: '🍔', active: false },
    { name: 'Bebidas', icon: '🥤', active: false },
  ];

  const recommended = [
    { name: 'Sanduíche', price: 'R$ 15,50', image: 'https://picsum.photos/seed/sandwich/400/400' },
    { name: 'Hambúrguer', price: 'R$ 19,99', image: 'https://picsum.photos/seed/burger-pro/400/400' },
  ];

  const ingredients = [
    { name: 'Carne', icon: '🥩', color: 'bg-[#d1fae5]' },
    { name: 'Tomate', icon: '🍅', color: 'bg-[#e0e7ff]' },
    { name: 'Pimenta', icon: '🌶️', color: 'bg-[#dcfce7]' },
    { name: 'Cebola', icon: '🧅', color: 'bg-[#fce7f3]' },
  ];

  return (
    <div className="min-h-screen bg-[#1db954] flex justify-center items-center p-4 sm:p-8 font-sans overflow-hidden relative">
      
      {/* Elementos de fundo flutuantes */}
      <div className="absolute top-10 left-10 opacity-40 rotate-12 hidden lg:block">
        <span className="text-6xl">🥬</span>
      </div>
      <div className="absolute bottom-20 left-20 opacity-30 -rotate-12 hidden lg:block">
        <span className="text-8xl">🥗</span>
      </div>
      <div className="absolute top-20 right-20 opacity-40 rotate-45 hidden lg:block">
        <div className="flex flex-wrap w-32 gap-2">
          <span>🍅</span><span>🧅</span><span>🥬</span><span>🌶️</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentScreen === 'home' ? (
          <motion.div 
            key="home"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-[400px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col h-[800px]"
          >
            {/* Cabeçalho Home */}
            <div className="px-8 pt-10 pb-4 flex items-center justify-between">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Perfil" 
                className="w-10 h-10 rounded-xl bg-orange-100"
              />
              <button className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
                <LayoutGrid className="w-6 h-6 text-slate-800" />
              </button>
            </div>

            <div className="px-8 mt-6">
              <h1 className="text-2xl text-slate-500 font-medium">Comida</h1>
              <h2 className="text-4xl font-display font-bold text-slate-800 tracking-tight">Delivery!</h2>
            </div>

            {/* Busca */}
            <div className="px-8 mt-8 flex gap-3">
              <div className="flex-1 bg-slate-50 rounded-2xl flex items-center px-4 gap-3 border border-slate-100">
                <Search className="w-5 h-5 text-slate-400" />
                <input type="text" placeholder="Buscar" className="bg-transparent border-none outline-none py-4 text-sm w-full" />
              </div>
              <button className="bg-[#1db954] p-4 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                <SlidersHorizontal className="w-6 h-6" />
              </button>
            </div>

            {/* Categorias */}
            <div className="mt-10">
              <h3 className="px-8 text-xl font-bold text-slate-800 mb-6">Categorias</h3>
              <div className="px-8 flex gap-4 overflow-x-auto no-scrollbar pb-4">
                {categories.map((cat) => (
                  <div key={cat.name} className="flex flex-col items-center gap-3">
                    <div className={`w-20 h-32 rounded-[2rem] flex flex-col items-center justify-between py-4 transition-colors ${cat.active ? 'bg-[#1db954] text-white shadow-lg shadow-emerald-500/20' : 'bg-slate-50 text-slate-400'}`}>
                      <div className="bg-white/20 p-2 rounded-full text-2xl">{cat.icon}</div>
                      <span className="text-[10px] font-bold uppercase tracking-wider">{cat.name}</span>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${cat.active ? 'bg-yellow-400 text-slate-800' : 'bg-slate-800 text-white'}`}>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recomendados */}
            <div className="mt-6 flex-1 overflow-y-auto no-scrollbar px-8 pb-24">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Recomendados</h3>
              <div className="grid grid-cols-2 gap-4">
                {recommended.map((item) => (
                  <motion.div 
                    key={item.name}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => item.name === 'Hambúrguer' && setCurrentScreen('details')}
                    className="bg-slate-50 rounded-[2.5rem] p-4 flex flex-col items-center relative cursor-pointer group"
                  >
                    <img src={item.image} alt={item.name} className="w-28 h-28 object-cover rounded-2xl mb-4 group-hover:scale-110 transition-transform" />
                    <div className="w-full space-y-1">
                      <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">A partir de</p>
                      <div className="flex justify-between items-center">
                        <span className="text-emerald-500 font-bold text-sm">{item.price}</span>
                        <div className="bg-slate-200 w-6 h-6 rounded-lg flex items-center justify-center text-slate-600">
                          <Plus className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Navegação Inferior */}
            <div className="absolute bottom-0 left-0 right-0 bg-white px-8 py-6 flex justify-between items-center border-t border-slate-50">
              <div className="bg-[#1db954] p-3 rounded-full text-white">
                <Home className="w-6 h-6" />
              </div>
              <Heart className="w-6 h-6 text-slate-300" />
              <MapPin className="w-6 h-6 text-slate-300" />
              <ShoppingBag className="w-6 h-6 text-slate-300" />
              <User className="w-6 h-6 text-slate-300" />
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="details"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="w-full max-w-[400px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col h-[800px]"
          >
            {/* Cabeçalho Detalhes */}
            <div className="px-8 pt-10 pb-4 flex items-center justify-between">
              <button 
                onClick={() => setCurrentScreen('home')}
                className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-slate-800" />
              </button>
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <Heart className={`w-6 h-6 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-slate-800'}`} />
              </button>
            </div>

            {/* Seção Imagem do Produto */}
            <div className="relative flex flex-col items-center px-8 mt-4">
              <div className="absolute top-0 w-64 h-64 bg-slate-50 rounded-full -z-0" />
              <motion.img 
                layoutId="burger-img"
                src="https://picsum.photos/seed/burger-pro/800/800"
                alt="Hambúrguer"
                className="w-64 h-64 object-cover rounded-full shadow-xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="bg-[#f1c40f] rounded-full px-4 py-2 flex items-center gap-4 shadow-lg mt-[-20px] z-20">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-1"><Minus className="w-5 h-5 text-slate-800" /></button>
                <span className="font-bold text-lg text-slate-800">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="p-1"><Plus className="w-5 h-5 text-slate-800" /></button>
              </div>
            </div>

            {/* Informações */}
            <div className="px-10 mt-8 space-y-1">
              <div className="flex justify-between items-baseline">
                <h1 className="text-3xl font-display font-bold text-slate-800 tracking-tight">Hambúrguer</h1>
                <span className="text-3xl font-bold text-[#1db954]">R$ 19,99</span>
              </div>
              <p className="text-slate-400 text-sm font-medium">Entrega em 20 min</p>
            </div>

            {/* Ingredientes */}
            <div className="px-10 mt-8">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Ingredientes</h2>
              <div className="grid grid-cols-4 gap-4">
                {ingredients.map((ing) => (
                  <div key={ing.name} className="flex flex-col items-center gap-2">
                    <div className={`${ing.color} w-14 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm`}>
                      {ing.icon}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{ing.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Botão */}
            <div className="mt-auto px-8 pb-10 pt-6">
              <button className="w-full bg-[#1db954] text-white font-bold py-5 rounded-3xl shadow-xl shadow-emerald-500/30 text-lg">
                Adicionar ao Carrinho
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
