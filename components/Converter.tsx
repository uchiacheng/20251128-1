import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

const Converter: React.FC = () => {
  const [values, setValues] = useState({
    bin: '',
    oct: '',
    dec: '',
    hex: ''
  });
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const updateValues = (value: string, from: 'bin' | 'oct' | 'dec' | 'hex') => {
    let decValue: number | typeof NaN = NaN;

    if (value === '') {
      setValues({ bin: '', oct: '', dec: '', hex: '' });
      return;
    }

    try {
      switch (from) {
        case 'bin':
          // Remove non-binary chars
          const cleanBin = value.replace(/[^01]/g, '');
          decValue = parseInt(cleanBin, 2);
          break;
        case 'oct':
           const cleanOct = value.replace(/[^0-7]/g, '');
          decValue = parseInt(cleanOct, 8);
          break;
        case 'dec':
           const cleanDec = value.replace(/[^0-9]/g, '');
          decValue = parseInt(cleanDec, 10);
          break;
        case 'hex':
           const cleanHex = value.replace(/[^0-9A-Fa-f]/g, '');
          decValue = parseInt(cleanHex, 16);
          break;
      }

      if (isNaN(decValue)) {
        // Even if NaN (mostly due to empty intermediate states), we just update the source field
        setValues(prev => ({ ...prev, [from]: value }));
      } else {
        setValues({
          bin: decValue.toString(2),
          oct: decValue.toString(8),
          dec: decValue.toString(10),
          hex: decValue.toString(16).toUpperCase()
        });
      }
    } catch (e) {
      console.error("Conversion error", e);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">即時進位轉換器</h2>
        <p className="text-slate-400">輸入任意欄位，系統將自動轉換至其他進位。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Decimal */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative group">
          <label className="block text-sm font-medium text-indigo-400 mb-2">十進位 (Decimal - Base 10)</label>
          <input
            type="text"
            value={values.dec}
            onChange={(e) => updateValues(e.target.value, 'dec')}
            placeholder="例如: 255"
            className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all font-mono text-lg"
          />
           <button 
            onClick={() => handleCopy(values.dec, 'dec')}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white transition-colors"
            title="複製"
          >
            {copied === 'dec' ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
          <div className="mt-2 text-xs text-slate-500">人類日常使用的數字系統 (0-9)</div>
        </div>

        {/* Binary */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative group">
          <label className="block text-sm font-medium text-emerald-400 mb-2">二進位 (Binary - Base 2)</label>
          <input
            type="text"
            value={values.bin}
            onChange={(e) => updateValues(e.target.value, 'bin')}
            placeholder="例如: 11111111"
            className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all font-mono text-lg"
          />
           <button 
            onClick={() => handleCopy(values.bin, 'bin')}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white transition-colors"
          >
             {copied === 'bin' ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
          <div className="mt-2 text-xs text-slate-500">電腦底層語言，僅使用 0 與 1</div>
        </div>

        {/* Octal */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative group">
          <label className="block text-sm font-medium text-orange-400 mb-2">八進位 (Octal - Base 8)</label>
          <input
            type="text"
            value={values.oct}
            onChange={(e) => updateValues(e.target.value, 'oct')}
            placeholder="例如: 377"
            className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all font-mono text-lg"
          />
          <button 
            onClick={() => handleCopy(values.oct, 'oct')}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white transition-colors"
          >
             {copied === 'oct' ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
          <div className="mt-2 text-xs text-slate-500">使用 0-7，常運用於 Unix 檔案權限設定</div>
        </div>

        {/* Hexadecimal */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative group">
          <label className="block text-sm font-medium text-purple-400 mb-2">十六進位 (Hexadecimal - Base 16)</label>
          <input
            type="text"
            value={values.hex}
            onChange={(e) => updateValues(e.target.value, 'hex')}
            placeholder="例如: FF"
            className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all font-mono text-lg"
          />
          <button 
            onClick={() => handleCopy(values.hex, 'hex')}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white transition-colors"
          >
             {copied === 'hex' ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
          <div className="mt-2 text-xs text-slate-500">使用 0-9 與 A-F，常用於網頁顏色代碼與記憶體位址</div>
        </div>
      </div>
    </div>
  );
};

export default Converter;