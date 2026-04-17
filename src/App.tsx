import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Search, 
  ShieldAlert, 
  X, 
  Maximize2, 
  Info, 
  Filter,
  Flame,
  Clock,
  LayoutGrid,
  ExternalLink,
  ChevronRight,
  User,
  Activity,
  Zap,
  Star,
  Trophy
} from 'lucide-react';
import { GAMES } from './games';
import { Game, PanicMode } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isPanicMode, setIsPanicMode] = useState(false);

  // Categories derived from games
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(GAMES.map(g => g.category)))];
  }, []);

  // Filtered games
  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === '`') {
        setIsPanicMode(prev => !prev);
        if (selectedGame) setSelectedGame(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGame]);

  const handlePanic = useCallback(() => {
    setIsPanicMode(true);
    setSelectedGame(null);
  }, []);

  if (isPanicMode) {
    return (
      <div 
        className="fixed inset-0 bg-white z-[9999] overflow-auto p-8 font-sans cursor-default"
        onClick={() => setIsPanicMode(false)}
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-4 border-b pb-4">
            <img src="https://www.gstatic.com/classroom/logo_square_rounded_48.png" alt="Classroom" className="w-10 h-10" referrerPolicy="no-referrer" />
            <h1 className="text-2xl font-medium text-gray-700">Google Classroom</h1>
          </div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-100 rounded w-1/3 animate-pulse" />
            <div className="h-64 bg-gray-50 border border-dashed rounded flex items-center justify-center text-gray-400">
              Your assignments will appear here.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-32 bg-gray-100 rounded" />
              <div className="h-32 bg-gray-100 rounded" />
            </div>
          </div>
          <div className="fixed bottom-4 right-4 opacity-0 hover:opacity-10 pointer-events-none sm:pointer-events-auto cursor-pointer">
            Click anywhere to resume
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500/30">
      {/* Header */}
      <header className="h-20 px-10 flex items-center justify-between bg-glass-bg backdrop-blur-xl border-b border-glass-border sticky top-0 z-40 transition-all">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold tracking-tighter uppercase flex items-center gap-1">
            STUDY<span className="text-[#f97316]">PORTAL</span>
          </div>
          <div className="h-6 w-px bg-white/10 hidden sm:block" />
          <div className="hidden sm:block text-xs font-medium text-white/40 uppercase tracking-widest font-mono">
            v2.0.4 - Secure
          </div>
        </div>

        <div className="flex-1 max-w-sm relative group mx-8 hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4 transition-colors group-focus-within:text-white" />
          <input 
            type="text" 
            placeholder="Find a game..." 
            className="w-full bg-white/5 border border-glass-border rounded-full h-11 pl-12 pr-6 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:bg-white/10 transition-all text-sm text-white placeholder:text-white/30"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden xl:flex flex-col items-end">
            <span className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">Student ID</span>
            <span className="text-sm font-semibold tracking-tight">104928</span>
          </div>
          <button 
            onClick={handlePanic}
            className="group flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 h-11 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-red-500/20 active:scale-95"
            title="Panic Switch (Esc)"
          >
            <ShieldAlert className="w-4 h-4 transition-transform group-hover:rotate-12" />
            <span className="hidden sm:inline">Panic</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10 px-10 py-8 max-w-[1440px] mx-auto w-full">
        {/* Sidebar */}
        <aside className="flex flex-col gap-2">
          <div className="mb-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 px-4 mb-2">Navigation</h4>
            <div className="space-y-1">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "w-full flex items-center gap-3 px-5 py-3 rounded-xl text-sm font-medium transition-all group",
                    activeCategory === category 
                      ? "bg-glass-bg border border-glass-border backdrop-blur-md shadow-lg" 
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Filter className={cn("w-4 h-4 transition-transform group-hover:scale-110", activeCategory === category ? "text-indigo-400" : "text-white/20")} />
                  {category === 'All' ? 'Trending Now' : category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="space-y-8">
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight uppercase italic">{activeCategory === 'All' ? 'Latest Releases' : activeCategory}</h2>
              <p className="text-white/40 text-sm mt-1">Found {filteredGames.length} available game shells</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
              <span className="flex items-center gap-2 text-green-400">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]" /> 
                Online
              </span>
              <span className="h-3 w-px bg-white/10" />
              <span>mcps-node-east-04</span>
            </div>
          </div>

          {/* Game Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game, index) => (
                <motion.div
                  layout
                  key={game.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group relative h-64 bg-glass-bg backdrop-blur-md border border-glass-border rounded-[20px] p-4 flex flex-col justify-end overflow-hidden cursor-pointer"
                  onClick={() => setSelectedGame(game)}
                >
                  {/* Thumbnail */}
                  <div className="absolute inset-0">
                    <img 
                      src={game.thumbnail} 
                      alt={game.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-2">
                       <h3 className="font-bold text-xl group-hover:text-indigo-400 transition-colors">{game.title}</h3>
                       <span className="px-2 py-0.5 bg-indigo-500 text-[9px] font-extrabold uppercase rounded border border-white/20 shadow-lg shadow-indigo-500/20">
                          {game.category}
                       </span>
                    </div>
                    <div className="flex items-center justify-between">
                       <p className="text-white/60 text-xs line-clamp-1">{game.description}</p>
                       <div className="flex items-center gap-1 text-white/40 text-[10px] font-bold">
                          <Activity className="w-3 h-3" /> {Math.floor(Math.random() * 50) + 1}k
                       </div>
                    </div>
                  </div>

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-600/20 backdrop-blur-sm">
                    <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform">
                      <Zap className="w-6 h-6 fill-current" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredGames.length === 0 && (
            <div className="py-32 text-center bg-white/5 border border-glass-border rounded-3xl">
              <Search className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-1">No matches in library</h3>
              <p className="text-white/40 text-sm">Try using different search terms or categories.</p>
            </div>
          )}
        </main>
      </div>

      {/* Footer Status */}
      <footer className="h-10 px-10 flex items-center bg-black/40 text-[11px] text-white/30 border-t border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]" />
          <span>Server Cluster: MCPS-BETHESDA-V4 | Online (241 students connected)</span>
        </div>
        <div className="ml-auto flex items-center gap-6 font-mono">
          <span>LATENCY: 14MS</span>
          <span>SYSTEM: STABLE</span>
        </div>
      </footer>

      {/* Game Player Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0f172a]/95 backdrop-blur-3xl flex flex-col"
          >
            <div className="flex items-center justify-between px-10 py-5 bg-glass-bg border-b border-glass-border">
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setSelectedGame(null)}
                  className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all active:scale-90"
                >
                  <X className="w-5 h-5" />
                </button>
                <div>
                  <h3 className="font-extrabold text-lg tracking-tight flex items-center gap-3">
                    {selectedGame.title}
                    <span className="text-[10px] text-indigo-400 uppercase tracking-widest px-2 py-0.5 border border-indigo-400/30 rounded bg-indigo-400/10">Active Session</span>
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                  <Info className="w-4 h-4" /> Help
                </button>
                <div className="w-px h-5 bg-white/10" />
                <button className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all">
                  <Maximize2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative bg-black">
              <iframe 
                src={selectedGame.embedUrl} 
                className="absolute inset-0 w-full h-full border-none"
                title={selectedGame.title}
                allow="autoplay; fullscreen; keyboard"
                sandbox="allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-presentation allow-scripts allow-same-origin"
              />
            </div>

            <div className="bg-[#0f172a]/80 p-4 text-center border-t border-glass-border">
              <p className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-mono flex items-center justify-center gap-3">
                <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" /> PANIC SWITCH: ESC KEY
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
