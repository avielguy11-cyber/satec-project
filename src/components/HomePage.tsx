import React from 'react';
import { Plus, FolderOpen, Gauge, Zap, CalendarDays, Droplets, BookOpen } from 'lucide-react';

interface HomePageProps {
  onNewServiceReport: () => void;
  onNewMeterCheck: () => void;
  onNewAnnualCheck: () => void;
  onNewWeeklyPlan: () => void;
  onNewEnergyMeter: () => void;
  onViewReports: () => void;
  onViewGuides: () => void;
}

const HomePage: React.FC<HomePageProps> = ({
  onNewServiceReport,
  onNewMeterCheck,
  onNewAnnualCheck,
  onNewWeeklyPlan,
  onNewEnergyMeter,
  onViewReports,
  onViewGuides,
}) => {
  const squareStyle = "w-[2cm] h-[2cm] flex flex-col items-center justify-center gap-1 text-center rounded-xl font-bold transition-all hover:scale-105 shadow-md text-[8px] px-0.5 leading-tight";
  
  return (
    <div className="card-container">
      <h2 className="text-2xl font-bold text-primary text-center mb-6">דוח שירות SATEC</h2>
      
      <div className="flex flex-wrap justify-center gap-3 mb-3">
        <button onClick={onNewServiceReport} className={`${squareStyle} btn-primary`}>
          <Plus className="h-5 w-5" />
          דוח שירות חדש
        </button>
        
        <button onClick={onNewMeterCheck} className={`${squareStyle} btn-meter`}>
          <Gauge className="h-5 w-5" />
          דוח בדיקת מונה
        </button>
        
        <button onClick={onNewAnnualCheck} className={`${squareStyle} btn-annual`}>
          <Zap className="h-5 w-5" />
          דוח בדיקת מערכת מניית חשמל
        </button>

        <button onClick={onNewEnergyMeter} className={`${squareStyle} btn-energy`}>
          <Droplets className="h-5 w-5" />
          בדיקת מונה אנרגיה או מים
        </button>
        
        <button onClick={onViewGuides} className={`${squareStyle} bg-[#166534] hover:bg-[#14532d] text-white`}>
          <BookOpen className="h-5 w-5" />
          מדריכים
        </button>
        
        <button onClick={onViewReports} className={`${squareStyle} btn-secondary`}>
          <FolderOpen className="h-5 w-5" />
          דוחות קודמים
        </button>
      </div>

      <button onClick={onNewWeeklyPlan} className="btn-weekly w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm">
        <CalendarDays className="h-5 w-5" />
        תוכנית שבועית
      </button>
    </div>
  );
};

export default HomePage;
