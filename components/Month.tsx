
import React from 'react';
import { SpecialDate } from '../types';

interface MonthProps {
  year: number;
  month: number; // 0-11
  specialDates: SpecialDate[];
  themeColor: string;
  fontSize: number;
}

const Month: React.FC<MonthProps> = ({ year, month, specialDates, themeColor, fontSize }) => {
  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(year, month));
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 (Sun) to 6 (Sat)

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const getSpecialDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return specialDates.find(d => d.date === dateStr);
  };

  // Calculate relative sizes based on base font size
  const dayLabelSize = Math.max(7, fontSize - 2);
  const specialCircleSize = fontSize - 1;

  return (
    <div className="flex flex-col">
      <h3 className="text-[13px] font-bold mb-1 border-b pb-0.5 uppercase tracking-[0.1em] text-gray-800" style={{ borderColor: themeColor }}>
        {monthName}
      </h3>
      <div className="grid grid-cols-7 gap-0">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
          <div 
            key={d} 
            className="text-center font-bold text-gray-400 py-0.5"
            style={{ fontSize: `${dayLabelSize}px` }}
          >
            {d}
          </div>
        ))}
        {blanks.map(b => (
          <div key={`b-${b}`} className="aspect-square"></div>
        ))}
        {days.map(day => {
          const special = getSpecialDate(day);
          return (
            <div 
              key={day} 
              className="relative flex items-center justify-center aspect-square"
              style={{ fontSize: `${fontSize}px` }}
            >
              {special ? (
                <div 
                  className="w-[95%] h-[95%] flex items-center justify-center rounded-full shadow-sm"
                  style={{ 
                    backgroundColor: special.color,
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: `${specialCircleSize}px`
                  }}
                >
                  {day}
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-700 font-medium">
                  {day}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Month;
