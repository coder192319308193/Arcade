/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Gamepad2, Play, X, Trophy, Info, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [games, setGames] = useState([]);

  useEffect(() => {
    setGames(gamesData);
  }, []);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
  };

  const handleBack = () => {
    setSelectedGame(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={handleBack}
          >
            <div className="bg-emerald-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Gamepad2 className="w-6 h-6 text-black" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter uppercase italic">Arcade Hub</h1>
          </div>
          
          <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-white/50">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Live Now
            </div>
            <div className="hidden sm:block">v1.0.4-stable</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!selectedGame ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <section className="relative h-[400px] rounded-3xl overflow-hidden border border-white/10 group">
                <img 
                  src="https://picsum.photos/seed/arcade/1200/600" 
                  alt="Featured" 
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-12 space-y-4 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <Trophy className="w-3 h-3" />
                    Featured Game
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black uppercase italic leading-none">
                    Unblocked & <br />Ready to Play
                  </h2>
                  <p className="text-lg text-white/70 font-medium">
                    A curated collection of lightweight, high-performance web games. No downloads, no lag, just pure fun.
                  </p>
                </div>
              </section>

              {/* Game Grid */}
              <section>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold uppercase italic flex items-center gap-3">
                    <Play className="w-6 h-6 text-emerald-500" />
                    All Games
                  </h3>
                  <div className="text-sm font-mono text-white/40">
                    {games.length} TITLES AVAILABLE
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {games.map((game) => (
                    <motion.div
                      key={game.id}
                      whileHover={{ y: -5 }}
                      className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden group cursor-pointer hover:border-emerald-500/50 transition-colors"
                      onClick={() => handleGameSelect(game)}
                    >
                      <div className="aspect-video relative overflow-hidden">
                        <img 
                          src={game.thumbnail} 
                          alt={game.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-emerald-500 p-4 rounded-full text-black transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            <Play className="w-8 h-8 fill-current" />
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{game.title}</h4>
                        <p className="text-white/60 text-sm line-clamp-2">{game.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <button 
                  onClick={handleBack}
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="font-bold uppercase tracking-wider text-sm">Back to Library</span>
                </button>
                <div className="flex items-center gap-4">
                   <div className="text-right hidden sm:block">
                      <h2 className="text-xl font-bold uppercase italic">{selectedGame.title}</h2>
                      <p className="text-xs font-mono text-white/40 uppercase">Playing Now</p>
                   </div>
                   <button 
                    onClick={handleBack}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                   >
                    <X className="w-6 h-6" />
                   </button>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-emerald-500/10">
                <iframe 
                  src={selectedGame.path} 
                  className="w-full h-full border-none"
                  title={selectedGame.title}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
                <div className="md:col-span-2 space-y-4">
                  <h3 className="text-2xl font-bold uppercase italic">About the game</h3>
                  <p className="text-white/70 leading-relaxed">
                    {selectedGame.description}
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                    <h4 className="font-bold uppercase tracking-widest text-xs text-emerald-400 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Controls
                    </h4>
                    <div className="space-y-2 text-sm font-mono">
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-white/40">Movement</span>
                        <span>Arrow Keys</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-white/40">Action</span>
                        <span>Mouse Click</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-20 border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Gamepad2 className="w-5 h-5" />
            <span className="font-bold uppercase tracking-tighter italic">Arcade Hub</span>
          </div>
          <div className="flex gap-8 text-xs font-mono uppercase tracking-widest text-white/40">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Support</a>
          </div>
          <div className="text-xs font-mono text-white/20">
            © 2026 ARCADE HUB. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
