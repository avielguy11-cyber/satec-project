import React, { useState, useMemo, useEffect } from 'react';
import { ArrowRight, Trash2, Eye, Search, Loader2 } from 'lucide-react';
import { Report, ServiceReport, WeeklyPlanReport } from '@/types/reports';
import { getReportsFromServer, deleteReportFromServer, migrateLocalStorageToServer } from '@/utils/storage';
import { getReportName, getReportTypeLabel } from '@/utils/reportGenerators';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

interface ReportsListProps {
  onBack: () => void;
  onViewReport: (report: Report) => void;
}

const ReportsList: React.FC<ReportsListProps> = ({ onBack, onViewReport }) => {
  const { username, canDelete } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'service' | 'meter' | 'annual' | 'weekly' | 'energyMeter'>('all');

  useEffect(() => {
    const loadReports = async () => {
      if (!username) return;
      
      setLoading(true);
      try {
        // First, migrate any local storage data to server
        await migrateLocalStorageToServer(username);
        
        // Load all reports from server (shared between all users)
        const serverReports = await getReportsFromServer(username);
        setReports(serverReports);
      } catch (error) {
        console.error('Error loading reports:', error);
        toast.error('שגיאה בטעינת הדוחות');
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, [username]);

  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      // Filter by type
      if (filterType !== 'all' && report.type !== filterType) {
        return false;
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const reportName = getReportName(report).toLowerCase();
        
        // For service reports, also search by report number
        if (report.type === 'service') {
          const serviceReport = report as ServiceReport;
          const reportNumberStr = serviceReport.reportNumber?.toString() || '';
          return reportName.includes(query) || reportNumberStr.includes(query);
        }
        
        // For weekly reports, search by week number and year
        if (report.type === 'weekly') {
          const weeklyReport = report as WeeklyPlanReport;
          const weekStr = `שבוע ${weeklyReport.weekNumber} ${weeklyReport.year}`;
          return weekStr.toLowerCase().includes(query);
        }
        
        return reportName.includes(query);
      }

      return true;
    });
  }, [reports, searchQuery, filterType]);

  const handleDelete = async (reportId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!username) return;
    
    if (confirm('האם אתה בטוח שברצונך למחוק את הדוח?')) {
      try {
        await deleteReportFromServer(reportId, username);
        setReports(prev => prev.filter(r => r.id !== reportId));
        toast.success('הדוח נמחק בהצלחה');
      } catch {
        toast.error('שגיאה במחיקת הדוח');
      }
    }
  };

  const getTagClass = (type: Report['type']) => {
    switch (type) {
      case 'service':
        return 'report-tag-service';
      case 'meter':
        return 'report-tag-meter';
      case 'annual':
        return 'report-tag-annual';
      case 'weekly':
        return 'report-tag-weekly';
      case 'energyMeter':
        return 'report-tag-energyMeter';
    }
  };

  const getBorderClass = (type: Report['type']) => {
    switch (type) {
      case 'service':
        return 'border-r-4 border-r-primary';
      case 'meter':
        return 'border-r-4 border-r-meter-blue';
      case 'annual':
        return 'border-r-4 border-r-annual-purple';
      case 'weekly':
        return 'border-r-4 border-r-weekly-green';
      case 'energyMeter':
        return 'border-r-4 border-r-[hsl(var(--energy-cyan))]';
    }
  };

  const getDisplayName = (report: Report): string => {
    if (report.type === 'weekly') {
      const weeklyReport = report as WeeklyPlanReport;
      return `תוכנית שבועית - שבוע ${weeklyReport.weekNumber} (${weeklyReport.year})`;
    }
    
    const name = getReportName(report);
    if (report.type === 'service') {
      const serviceReport = report as ServiceReport;
      if (serviceReport.reportNumber) {
        return `${name} - מספר דוח ${serviceReport.reportNumber}`;
      }
    }
    return name;
  };

  const getReportDate = (report: Report): string => {
    if (report.type === 'weekly') {
      const weeklyReport = report as WeeklyPlanReport;
      return `עודכן: ${new Date(weeklyReport.updatedAt).toLocaleDateString('he-IL')}`;
    }
    return report.date;
  };

  if (loading) {
    return (
      <div className="card-container">
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground">טוען דוחות...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-container">
      <h2 className="text-2xl font-bold text-primary text-center mb-6">דוחות קודמים</h2>
      
      {/* Search and Filter */}
      <div className="mb-6 space-y-3">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="חיפוש לפי שם או מספר דוח..."
            className="input-field pr-12"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'all' 
                ? 'bg-foreground text-background' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            הכל
          </button>
          <button
            onClick={() => setFilterType('service')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'service' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            דוח שירות
          </button>
          <button
            onClick={() => setFilterType('meter')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'meter' 
                ? 'bg-meter-blue text-white' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            בדיקת מונה
          </button>
          <button
            onClick={() => setFilterType('annual')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'annual' 
                ? 'bg-annual-purple text-white' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            בדיקה שנתית
          </button>
          <button
            onClick={() => setFilterType('weekly')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'weekly' 
                ? 'bg-weekly-green text-white' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            תוכנית שבועית
          </button>
          <button
            onClick={() => setFilterType('energyMeter')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'energyMeter' 
                ? 'bg-[hsl(var(--energy-cyan))] text-white' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            מונה אנרגיה/מים
          </button>
        </div>
      </div>
      
      {filteredReports.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">
          {reports.length === 0 ? 'אין דוחות עדיין' : 'לא נמצאו דוחות התואמים לחיפוש'}
        </p>
      ) : (
        <div className="space-y-3">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              className={`flex items-center justify-between p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors ${getBorderClass(report.type)}`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={getTagClass(report.type)}>
                    {getReportTypeLabel(report.type)}
                  </span>
                  <strong className="text-lg">{getDisplayName(report)}</strong>
                </div>
                <span className="text-sm text-muted-foreground">{getReportDate(report)}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onViewReport(report)}
                  className="btn-primary py-2 px-4 text-sm"
                >
                  <Eye className="h-4 w-4" />
                  צפייה
                </button>
                {canDelete && (
                  <button
                    onClick={(e) => handleDelete(report.id, e)}
                    className="bg-destructive hover:bg-destructive/90 text-destructive-foreground py-2 px-4 rounded-xl transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <button onClick={onBack} className="btn-secondary w-full mt-6">
        <ArrowRight className="h-5 w-5" />
        חזרה
      </button>
    </div>
  );
};

export default ReportsList;
