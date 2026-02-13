import React from 'react';
import { ArrowRight, FileText, File, Mail, MessageCircle } from 'lucide-react';
import { MeterCheckReport } from '@/types/reports';
import { downloadMeterReportPDF, downloadMeterReportWord, sendMeterReportEmail, sendMeterReportWhatsApp } from '@/utils/reportGenerators';
import { toast } from 'sonner';

interface MeterReportViewProps {
  report: MeterCheckReport;
  onBack: () => void;
}

import satecLogo from '@/assets/satec-logo.png';

const MeterReportView: React.FC<MeterReportViewProps> = ({ report, onBack }) => {
  const handleDownloadPDF = async () => {
    try {
      await downloadMeterReportPDF(report);
      toast.success('הקובץ PDF הורד בהצלחה');
    } catch {
      toast.error('שגיאה ביצירת PDF');
    }
  };

  const handleDownloadWord = async () => {
    try {
      await downloadMeterReportWord(report);
      toast.success('הקובץ Word הורד בהצלחה');
    } catch {
      toast.error('שגיאה ביצירת Word');
    }
  };

  const handleSendEmail = async () => {
    try {
      await sendMeterReportEmail(report);
      toast.success('ה-PDF הורד, צרף אותו למייל שנפתח');
    } catch {
      toast.error('שגיאה בשליחת מייל');
    }
  };

  const handleSendWhatsApp = async () => {
    try {
      await sendMeterReportWhatsApp(report);
      toast.success('ה-PDF הורד, צרף אותו להודעה ב-WhatsApp');
    } catch {
      toast.error('שגיאה בשליחה ל-WhatsApp');
    }
  };

  return (
    <div className="card-container">
      <h2 className="text-2xl font-bold text-meter-blue text-center mb-6">דוח בדיקת מונה</h2>
      
      <div className="bg-card p-6 rounded-xl" style={{ direction: 'rtl' }}>
        <div className="text-center mb-4">
          <img src={satecLogo} alt="SATEC Logo" className="h-16 w-auto mx-auto mb-2" />
          <h3 className="text-xl font-bold text-meter-blue">דוח בדיקת מונה SATEC</h3>
        </div>

        <div className="mb-4">
          <p><strong>לכבוד:</strong> {report.siteName}</p>
          <p><strong>לידי:</strong> {report.clientName || 'לא צוין'}</p>
        </div>

        <div className="bg-muted/50 p-4 rounded-xl mb-4">
          <p className="text-muted-foreground mb-2">א.ג.נ</p>
          <p className="font-semibold text-meter-blue">הנדון: דו"ח בדיקת מונה מדגם SATEC {report.meterModel}</p>
          <p className="text-sm text-muted-foreground">סימוכין: בדיקה מתאריך {report.date}</p>
        </div>

        <div className="mb-4 text-sm">
          <p>בהמשך לבקשתכם בוצעה בדיקה למונה מדגם <strong>{report.meterModel}</strong> מונה <strong>{report.meterType}</strong> באתרכם, לרבות בדיקת צריכת KWH, בדיקת כיול ותקינות קריאה באתר "<strong>{report.siteName}</strong>" לפי הפירוט הבא:</p>
          
          <ol className="list-decimal list-inside space-y-1 mt-4">
            <li>בדיקת מונה בשטח מול תוכנת PAS</li>
            <li>נבדק סדר פאזות נכון, לצורך קריית אנרגיה אקטיבית KWH</li>
            <li>נבדק תקינות הקריאה וכיול תקין של כל הערוצים במונה הרב ערוצי על פי המשנה זרם שמותקן בשטח</li>
            <li>נבדקו המדידות עם עומס של עמדות טעינת רכבים ועומס של גוף חימום (פן) בלוח חשמל ישירות למפסק שמודד את העמדות</li>
          </ol>
        </div>

        <div className="bg-muted/50 p-4 rounded-xl mb-4">
          <p className="font-semibold mb-2">תוצאות הבדיקות:</p>
          <p className={report.testPassed ? 'text-green-600 font-medium' : 'text-destructive font-medium'}>
            בדיקת אתרכם {report.testPassed ? 'עברה בהצלחה' : 'לא עברה בהצלחה'}
          </p>
        </div>

        {report.notes && (
          <div className="mb-4">
            <p className="font-semibold mb-1">הערות:</p>
            <p className="whitespace-pre-wrap">{report.notes}</p>
          </div>
        )}

        <div className="pt-4 border-t border-border">
          <p>בברכה,</p>
          <p className="font-semibold">{report.technicianName}</p>
          {report.technicianRole && <p className="text-muted-foreground">{report.technicianRole}</p>}
        </div>

        <div className="text-center text-muted-foreground text-sm mt-6 pt-4 border-t border-border">
          סייטק - בילינג | טום לנטוס 10 בניין מומנטום, נתניה | טל: 073-2131020
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button onClick={handleDownloadWord} className="btn-meter flex-1 min-w-[120px]">
          <FileText className="h-5 w-5" />
          הורד Word
        </button>
        <button onClick={handleDownloadPDF} className="btn-meter flex-1 min-w-[120px]">
          <File className="h-5 w-5" />
          הורד PDF
        </button>
        <button onClick={handleSendEmail} className="btn-meter flex-1 min-w-[120px]">
          <Mail className="h-5 w-5" />
          שלח למייל
        </button>
        <button onClick={handleSendWhatsApp} className="btn-annual flex-1 min-w-[120px]">
          <MessageCircle className="h-5 w-5" />
          שלח ל-WhatsApp
        </button>
        <button onClick={onBack} className="btn-secondary flex-1 min-w-[120px]">
          <ArrowRight className="h-5 w-5" />
          חזרה לרשימה
        </button>
      </div>
    </div>
  );
};

export default MeterReportView;
