import React, { useState } from 'react';
import { askGeminiTutor } from '../services/geminiService';
import { ChevronDown, ChevronUp, Sparkles, Loader2, BookOpen } from 'lucide-react';

interface LessonCardProps {
  title: string;
  base: number;
  description: string;
  examples: string;
  color: string;
}

const LessonCard: React.FC<LessonCardProps> = ({ title, base, description, examples, color }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [aiExplanation, setAiExplanation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (aiExplanation) return; // Already fetched
    setLoading(true);
    const prompt = `請詳細解釋「${title} (Base ${base})」的概念，並舉出 3 個生活中的應用例子，以及如何將其轉換為十進位。`;
    const response = await askGeminiTutor(prompt);
    setAiExplanation(response);
    setLoading(false);
  };

  return (
    <div className={`bg-slate-800 rounded-xl border border-slate-700 overflow-hidden transition-all duration-300 hover:shadow-lg ${isExpanded ? 'ring-2 ring-indigo-500/50' : ''}`}>
      <div className="p-6 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-white font-bold text-xl`}>
              {base}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="text-slate-400 text-sm">基底: {base}</p>
            </div>
          </div>
          {isExpanded ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
        </div>
        
        <div className="mt-4 text-slate-300 leading-relaxed">
          {description}
        </div>
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 border-t border-slate-700/50 pt-4 bg-slate-800/50">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">範例</h4>
            <code className="block bg-slate-900 p-3 rounded-lg text-indigo-300 font-mono text-sm">
              {examples}
            </code>
          </div>

          <div className="bg-indigo-900/20 rounded-xl p-4 border border-indigo-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles size={16} />
                <span className="font-semibold">AI 深度解說</span>
              </div>
              {!aiExplanation && !loading && (
                <button 
                  onClick={handleAskAI}
                  className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-full transition-colors"
                >
                  產生解說
                </button>
              )}
            </div>
            
            {loading ? (
              <div className="flex items-center gap-2 text-slate-400 py-4">
                <Loader2 size={20} className="animate-spin" />
                正在生成教學內容...
              </div>
            ) : (
              <div className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                {aiExplanation || "點擊按鈕讓 AI 為您深入淺出地解釋這個概念。"}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const LearnSection: React.FC = () => {
  const lessons = [
    {
      title: "二進位 (Binary)",
      base: 2,
      description: "電腦最基礎的語言，只使用 0 和 1。所有的數位資料（文字、圖片、影片）最終都儲存為二進位。",
      examples: "101 (Binary) = 5 (Decimal)\n1111 (Binary) = 15 (Decimal)",
      color: "bg-emerald-600"
    },
    {
      title: "八進位 (Octal)",
      base: 8,
      description: "使用數字 0 到 7。早期電腦系統常用，現在主要用於 Unix/Linux 的檔案權限設定（例如 chmod 777）。",
      examples: "10 (Octal) = 8 (Decimal)\n77 (Octal) = 63 (Decimal)",
      color: "bg-orange-600"
    },
    {
      title: "十進位 (Decimal)",
      base: 10,
      description: "人類最習慣的系統，使用 0 到 9。源自於我們有十根手指。",
      examples: "100 = 10^2\n123 = 1*100 + 2*10 + 3*1",
      color: "bg-blue-600"
    },
    {
      title: "十六進位 (Hexadecimal)",
      base: 16,
      description: "使用 0-9 和 A-F。這是工程師最常用的簡寫方式，因為 1 個 Hex 位數剛好代表 4 個 Binary 位元。",
      examples: "F (Hex) = 15 (Decimal)\nFF (Hex) = 255 (Decimal)\nColor: #FF5733",
      color: "bg-purple-600"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-full mb-4">
          <BookOpen className="text-indigo-400" size={32} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">學習中心</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          探索不同數字系統的奧秘。點擊卡片展開詳細內容，並利用 AI 導師獲得更深入的理解。
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {lessons.map((lesson, idx) => (
          <LessonCard key={idx} {...lesson} />
        ))}
      </div>
    </div>
  );
};

export default LearnSection;