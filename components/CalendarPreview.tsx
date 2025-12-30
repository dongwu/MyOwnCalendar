
import React from 'react';
import Month from './Month';
import { CalendarSettings, SpecialDate } from '../types';

interface CalendarPreviewProps {
  settings: CalendarSettings;
  specialDates: SpecialDate[];
}

const CalendarPreview: React.FC<CalendarPreviewProps> = ({ settings, specialDates }) => {
  const months = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div 
      id="printable-calendar"
      className="a4-container bg-white p-8 flex flex-col relative overflow-hidden"
      style={{ borderTop: `10px solid ${settings.themeColor}` }}
    >
      {/* Header Section */}
      <div className="mb-4">
        {settings.bgImageUrl && (
          <div className="w-full h-32 mb-4 overflow-hidden rounded-xl shadow-inner bg-slate-50 border border-slate-100">
            <img 
              src={settings.bgImageUrl} 
              alt="Calendar Theme" 
              className="w-full h-full object-cover"
              crossOrigin="anonymous" 
            />
          </div>
        )}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-serif text-gray-900 leading-tight">
              {settings.title || 'Yearly Calendar'}
            </h1>
            <p className="text-lg text-gray-400 font-light tracking-[0.3em] uppercase">
              {settings.year}
            </p>
          </div>
          <div className="text-7xl font-black opacity-5 select-none pointer-events-none" style={{ color: settings.themeColor }}>
            {settings.year}
          </div>
        </div>
      </div>

      {/* Calendar Grid - 3x4 */}
      <div className="grid grid-cols-3 gap-x-10 gap-y-4 flex-grow items-start">
        {months.map(m => (
          <Month 
            key={m} 
            year={settings.year} 
            month={m} 
            specialDates={specialDates}
            themeColor={settings.themeColor}
            fontSize={settings.baseFontSize}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 pt-4 text-[8px] text-gray-300 text-center uppercase tracking-[0.5em] font-medium">
        Designed with Calendar Studio &bull; {settings.year}
      </div>
    </div>
  );
};

export default CalendarPreview;
