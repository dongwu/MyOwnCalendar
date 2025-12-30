
import React, { useState } from 'react';
import { SpecialDate, CalendarSettings } from './types';
import CalendarPreview from './components/CalendarPreview';
import { generateThemeBackground } from './services/geminiService';
import { toPng } from 'html-to-image';

const App: React.FC = () => {
  const [settings, setSettings] = useState<CalendarSettings>({
    year: new Date().getFullYear(),
    title: 'Life in Focus',
    themeColor: '#4f46e5',
    style: 'modern',
    baseFontSize: 11
  });

  const [specialDates, setSpecialDates] = useState<SpecialDate[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [themeInput, setThemeInput] = useState('');

  const addSpecialDate = () => {
    const today = new Date().toISOString().split('T')[0];
    const newDate: SpecialDate = {
      id: Math.random().toString(36).substr(2, 9),
      date: today,
      color: '#f87171'
    };
    setSpecialDates([...specialDates, newDate]);
  };

  const prefillHolidays = () => {
    const year = settings.year;
    const commonHolidays: Omit<SpecialDate, 'id'>[] = [
      { date: `${year}-01-01`, color: '#6366f1' },
      { date: `${year}-02-14`, color: '#ec4899' },
      { date: `${year}-03-17`, color: '#22c55e' },
      { date: `${year}-04-22`, color: '#10b981' },
      { date: `${year}-07-04`, color: '#3b82f6' },
      { date: `${year}-10-31`, color: '#f97316' },
      { date: `${year}-12-25`, color: '#ef4444' },
      { date: `${year}-12-31`, color: '#8b5cf6' },
    ];

    const newHolidays = commonHolidays.map(h => ({
      ...h,
      id: Math.random().toString(36).substr(2, 9)
    }));

    const existingDates = new Set(specialDates.map(sd => sd.date));
    const filteredHolidays = newHolidays.filter(h => !existingDates.has(h.date));

    setSpecialDates([...specialDates, ...filteredHolidays]);
  };

  const removeSpecialDate = (id: string) => {
    setSpecialDates(specialDates.filter(d => d.id !== id));
  };

  const updateSpecialDate = (id: string, updates: Partial<SpecialDate>) => {
    setSpecialDates(specialDates.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const handleGenerateBackground = async () => {
    if (!themeInput) return;
    setIsGenerating(true);
    const imageUrl = await generateThemeBackground(themeInput);
    if (imageUrl) {
      setSettings(prev => ({ ...prev, bgImageUrl: imageUrl }));
    }
    setIsGenerating(false);
  };

  const handleExportImage = async () => {
    const node = document.getElementById('printable-calendar');
    if (!node) return;

    setIsExporting(true);
    try {
      await new Promise(r => setTimeout(r, 300));
      const width = 794;
      const height = 1123;

      const dataUrl = await toPng(node, { 
        cacheBust: true,
        pixelRatio: 2, 
        backgroundColor: '#ffffff',
        width: width,
        height: height,
        style: {
          transform: 'scale(1)',
          margin: '0',
          padding: '40px',
          left: '0',
          top: '0'
        }
      });
      
      const link = document.createElement('a');
      link.download = `calendar-${settings.year}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed:', err);
      alert("Failed to export. Try a simpler design or ensure all images have loaded.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <div className="w-full md:w-96 bg-white border-r border-slate-200 p-6 overflow-y-auto max-h-screen shadow-sm z-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-1">Calendar Studio</h2>
          <p className="text-sm text-slate-500">Design your perfect year.</p>
        </div>

        <section className="mb-8 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Basic Config</h3>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Calendar Year</label>
            <input 
              type="number" 
              value={settings.year}
              onChange={(e) => setSettings({ ...settings, year: parseInt(e.target.value) || new Date().getFullYear() })}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Calendar Title</label>
            <input 
              type="text" 
              value={settings.title}
              onChange={(e) => setSettings({ ...settings, title: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Accent Color</label>
            <input 
              type="color" 
              value={settings.themeColor}
              onChange={(e) => setSettings({ ...settings, themeColor: e.target.value })}
              className="w-full h-10 p-1 bg-white border border-slate-300 rounded-md cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-700">Font Size</label>
              <span className="text-xs text-slate-400 font-mono">{settings.baseFontSize}px</span>
            </div>
            <input 
              type="range" 
              min="8" 
              max="18" 
              step="1"
              value={settings.baseFontSize}
              onChange={(e) => setSettings({ ...settings, baseFontSize: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </section>

        <section className="mb-8 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">AI Header Theme</h3>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="e.g. 'Golden sunsets', 'Forest'..."
              value={themeInput}
              onChange={(e) => setThemeInput(e.target.value)}
              className="flex-grow px-3 py-2 border border-slate-300 rounded-md text-sm outline-none"
            />
            <button 
              onClick={handleGenerateBackground}
              disabled={isGenerating || !themeInput}
              className="px-4 py-2 bg-slate-800 text-white rounded-md text-sm font-medium hover:bg-slate-700 disabled:opacity-50 transition-colors"
            >
              {isGenerating ? '...' : 'Generate'}
            </button>
          </div>
        </section>

        <section className="mb-8 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Highlighted Dates</h3>
            <div className="flex gap-3">
              <button onClick={prefillHolidays} className="text-xs font-bold text-indigo-500 hover:text-indigo-700">Auto-fill</button>
              <button onClick={addSpecialDate} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">+ Add</button>
            </div>
          </div>
          <div className="space-y-3">
            {specialDates.length === 0 && (
              <p className="text-xs text-slate-400 italic text-center py-6 bg-slate-50 rounded-lg border border-dashed border-slate-200">No dates highlighted.</p>
            )}
            {specialDates.map(sd => (
              <div key={sd.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex gap-2 items-center">
                  <input 
                    type="date" 
                    value={sd.date}
                    onChange={(e) => updateSpecialDate(sd.id, { date: e.target.value })}
                    className="flex-grow text-xs p-1.5 border rounded"
                  />
                  <input 
                    type="color" 
                    value={sd.color}
                    onChange={(e) => updateSpecialDate(sd.id, { color: e.target.value })}
                    className="w-8 h-8 p-0 border-none rounded bg-transparent cursor-pointer"
                  />
                  <button onClick={() => removeSpecialDate(sd.id)} className="text-slate-400 hover:text-red-500 font-bold px-2 text-lg leading-none">×</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={handleExportImage}
          disabled={isExporting}
          className={`w-full py-4 ${isExporting ? 'bg-slate-400' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200'} text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2`}
        >
          {isExporting ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              <span>Exporting PNG...</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
              Export as PNG
            </>
          )}
        </button>
      </div>

      <div className="flex-grow flex items-center justify-center p-8 lg:p-12 overflow-auto bg-slate-200">
        <div className="scale-[0.3] sm:scale-[0.5] lg:scale-[0.7] xl:scale-90 origin-center transition-transform duration-500 ease-out">
          <CalendarPreview settings={settings} specialDates={specialDates} />
        </div>
      </div>
    </div>
  );
};

export default App;
