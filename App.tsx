import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Converter from './components/Converter';
import BitFlipperGame from './components/BitFlipperGame';
import LearnSection from './components/LearnSection';
import AITutor from './components/AITutor';
import { ViewState } from './types';
import { ArrowRight, Cpu, Gamepad2, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.CONVERTER:
        return <Converter />;
      case ViewState.GAMES:
        return <BitFlipperGame />;
      case ViewState.LEARN:
        return <LearnSection />;
      case ViewState.TUTOR:
        return <AITutor />;
      case ViewState.HOME:
      default:
        return <HomeView setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-indigo-500/30">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main className="container mx-auto px-4 py-8">
        <div className="animate-fade-in">
          {renderContent()}
        </div>
      </main>
      
      <footer className="border-t border-slate-800 mt-12 py-8 text-center text-slate-500 text-sm">
        <p>© 2024 數制大師 Number System Master. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

const HomeView: React.FC<{ setView: (view: ViewState) => void }> = ({ setView }) => (
  <div className="max-w-5xl mx-auto py-12">
    <div className="text-center mb-16">
      <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 mb-6 pb-2">
        探索 0 與 1 的世界
      </h1>
      <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
        從基礎概念到高階轉換，數制大師帶你精通電腦科學的核心語言。
        結合互動遊戲與 AI 智慧導師，讓學習不再枯燥。
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button 
          onClick={() => setView(ViewState.LEARN)}
          className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-indigo-500/30 flex items-center gap-2"
        >
          開始學習 <ArrowRight size={20} />
        </button>
        <button 
          onClick={() => setView(ViewState.GAMES)}
          className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all transform hover:-translate-y-1 flex items-center gap-2"
        >
          挑戰遊戲 <Gamepad2 size={20} />
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div 
        onClick={() => setView(ViewState.CONVERTER)}
        className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all cursor-pointer group"
      >
        <div className="w-14 h-14 rounded-xl bg-indigo-900/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          <Cpu className="text-indigo-400" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">即時轉換工具</h3>
        <p className="text-slate-400">
          輸入任意數值，立即查看它在二進位、八進位、十進位與十六進位下的型態。
        </p>
      </div>

      <div 
        onClick={() => setView(ViewState.GAMES)}
        className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-all cursor-pointer group"
      >
        <div className="w-14 h-14 rounded-xl bg-emerald-900/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          <Gamepad2 className="text-emerald-400" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">互動式遊戲</h3>
        <p className="text-slate-400">
          透過「位元翻轉」等趣味小遊戲，訓練你的數位直覺，在遊玩中不知不覺學會計算。
        </p>
      </div>

      <div 
        onClick={() => setView(ViewState.TUTOR)}
        className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all cursor-pointer group"
      >
        <div className="w-14 h-14 rounded-xl bg-purple-900/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          <BrainCircuit className="text-purple-400" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">AI 智慧導師</h3>
        <p className="text-slate-400">
          遇到難題？隨時召喚 Google Gemini AI 導師，為你提供客製化的解說與範例。
        </p>
      </div>
    </div>
  </div>
);

export default App;