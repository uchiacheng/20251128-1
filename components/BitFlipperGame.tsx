import React, { useState, useEffect } from 'react';
import { RefreshCw, Trophy, Lightbulb } from 'lucide-react';

const BitFlipperGame: React.FC = () => {
  const [target, setTarget] = useState(0);
  const [bits, setBits] = useState<boolean[]>(new Array(8).fill(false));
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('');
  
  // Initialize game
  useEffect(() => {
    generateNewTarget();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const generateNewTarget = () => {
    // Generate random number between 1 and 255
    const newTarget = Math.floor(Math.random() * 255) + 1;
    setTarget(newTarget);
    setBits(new Array(8).fill(false));
    setMessage('');
  };

  const toggleBit = (index: number) => {
    const newBits = [...bits];
    newBits[index] = !newBits[index];
    setBits(newBits);
    
    // Calculate current value
    const currentValue = newBits.reduce((acc, bit, idx) => {
      return acc + (bit ? Math.pow(2, 7 - idx) : 0);
    }, 0);

    if (currentValue === target) {
      setScore(s => s + 100);
      setMessage('太棒了！答案正確！🎉');
      setTimeout(() => {
        generateNewTarget();
      }, 1500);
    }
  };

  const currentSum = bits.reduce((acc, bit, idx) => {
    return acc + (bit ? Math.pow(2, 7 - idx) : 0);
  }, 0);

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">位元翻轉大挑戰 (Bit Flipper)</h3>
        <p className="text-slate-400">點擊下方的位元開關，湊出目標數字！</p>
      </div>

      <div className="bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700 w-full max-w-3xl">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Trophy className="text-yellow-400" />
            <span className="text-xl font-bold text-white">得分: {score}</span>
          </div>
          <button 
            onClick={generateNewTarget}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <RefreshCw size={16} /> 跳過
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-around items-center gap-8 mb-10">
          <div className="text-center">
            <div className="text-sm text-slate-500 uppercase tracking-wider mb-1">目標數字</div>
            <div className="text-6xl font-black text-indigo-500">{target}</div>
          </div>
          <div className="text-4xl text-slate-600 hidden md:block">=</div>
          <div className="text-center">
            <div className="text-sm text-slate-500 uppercase tracking-wider mb-1">目前總和</div>
            <div className={`text-6xl font-black transition-colors duration-300 ${currentSum === target ? 'text-emerald-500' : 'text-white'}`}>
              {currentSum}
            </div>
          </div>
        </div>

        {/* Bits Display */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-6">
          {bits.map((isOn, index) => {
            const power = 7 - index;
            const value = Math.pow(2, power);
            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="text-xs text-slate-500 font-mono">2^{power}</div>
                <button
                  onClick={() => toggleBit(index)}
                  className={`w-16 h-20 rounded-lg shadow-inner flex items-center justify-center text-2xl font-bold transition-all duration-200 transform active:scale-95 ${
                    isOn 
                      ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] -translate-y-1' 
                      : 'bg-slate-700 text-slate-500 hover:bg-slate-600'
                  }`}
                >
                  {isOn ? '1' : '0'}
                </button>
                <div className="text-xs font-medium text-indigo-300">{value}</div>
              </div>
            );
          })}
        </div>

        {message && (
          <div className="text-center p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 font-bold animate-bounce">
            {message}
          </div>
        )}
        
        <div className="mt-8 p-4 bg-slate-900/50 rounded-lg flex gap-3 items-start text-sm text-slate-400">
          <Lightbulb size={18} className="text-yellow-500 flex-shrink-0 mt-0.5" />
          <p>
            二進位是基於 2 的次方運作的。每個開關代表一個位值（128, 64, 32, 16, 8, 4, 2, 1）。
            開啟開關代表將該數字加入總和。試著組合它們來得到目標數字！
          </p>
        </div>
      </div>
    </div>
  );
};

export default BitFlipperGame;