
export interface SpecialDate {
  id: string;
  date: string; // YYYY-MM-DD
  color: string;
}

export interface CalendarSettings {
  year: number;
  title: string;
  themeColor: string;
  bgImageUrl?: string;
  style: 'minimal' | 'artistic' | 'modern';
  baseFontSize: number;
}

export enum MonthNames {
  January, February, March, April, May, June,
  July, August, September, October, November, December
}
