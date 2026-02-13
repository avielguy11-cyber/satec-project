import React from 'react';
import { ArrowRight, FileText, File, Mail, MessageCircle } from 'lucide-react';
import { ServiceReport } from '@/types/reports';
import { downloadServiceReportPDF, downloadServiceReportWord, sendServiceReportEmail, sendServiceReportWhatsApp } from '@/utils/reportGenerators';
import { toast } from 'sonner';

interface ServiceReportViewProps {
  report: ServiceReport;
  onBack: () => void;
}

import satecLogo from '@/assets/satec-logo.png';

const ServiceReportView: React.FC<ServiceReportViewProps> = ({ report, onBack }) => {
  const handleDownloadPDF = async () => {
    try {
      await downloadServiceReportPDF(report);
      toast.success('הקובץ PDF הורד בהצלחה');
    } catch {
      toast.error('שגיאה ביצירת PDF');
    }
  };

  const handleDownloadWord = async () => {
    try {
      await downloadServiceReportWord(report);
      toast.success('הקובץ Word הורד בהצלחה');
    } catch {
      toast.error('שגיאה ביצירת Word');
    }
  };

  const handleSendEmail = async () => {
    try {
      await sendServiceReportEmail(report);
      toast.success('ה-PDF הורד, צרף אותו למייל שנפתח');
    } catch {
      toast.error('שגיאה בשליחת מייל');
    }
  };

  const handleSendWhatsApp = async () => {
    try {
      await sendServiceReportWhatsApp(report);
      toast.success('ה-PDF הורד, צרף אותו להודעה ב-WhatsApp');
    } catch {
      toast.error('שגיאה בשליחה ל-WhatsApp');
    }
  };

  return (
    <div className="card-container">
      <h2 className="text-2xl font-bold text-primary text-center mb-6">דוח שירות SATEC</h2>
      
      {/* Report Preview */}
      <div className="bg-card p-6 rounded-xl" style={{ direction: 'rtl' }}>
        <div className="text-center mb-4">
          <img src={satecLogo} alt="SATEC Logo" className="h-16 w-auto mx-auto mb-2" />
          {report.reportNumber && (
            <p className="text-muted-foreground text-sm">מספר דוח: {report.reportNumber}</p>
          )}
          <h3 className="text-xl font-bold text-primary">דוח שירות SATEC</h3>
          <p className="text-muted-foreground text-sm">תאריך: {report.date}</p>
        </div>

        <div className="border-b border-border pb-4 mb-4">
          <h4 className="text-primary font-semibold mb-2">פרטי לקוח</h4>
          <p><strong>שם לקוח:</strong> {report.customer || 'לא צוין'}</p>
          <p><strong>טלפון:</strong> {report.phone || 'לא צוין'}</p>
          <p><strong>כתובת:</strong> {report.address || 'לא צוין'}</p>
          <p><strong>סוג שירות:</strong> {report.serviceType || 'לא צוין'}</p>
        </div>

        <div className="border-b border-border pb-4 mb-4">
          <h4 className="text-primary font-semibold mb-2">תיאור</h4>
          <p className="whitespace-pre-wrap">{report.problem || 'לא צוין'}</p>
        </div>

        <div className="border-b border-border pb-4 mb-4">
          <h4 className="text-primary font-semibold mb-2">פעולות שבוצעו</h4>
          <p className="whitespace-pre-wrap">{report.solution || 'לא צוין'}</p>
        </div>

        {report.parts && report.parts.length > 0 && (
          <div className="border-b border-border pb-4 mb-4">
            <h4 className="text-primary font-semibold mb-2">חלקים/חומרים:</h4>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-right">כמות</th>
                  <th className="p-2 text-right">תיאור פריט</th>
                </tr>
              </thead>
              <tbody>
                {report.parts.map((part, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="p-2 align-middle text-center">{part.qty}</td>
                    <td className="p-2 align-middle text-center">{part.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {report.workHours && (
          <div className="border-b border-border pb-4 mb-4">
            <div className="flex gap-8">
              <div><strong>סה"כ שעות עבודה:</strong> {report.workHours}</div>
              <div><strong>סה"כ לתשלום לא כולל מע"מ:</strong> {report.totalPayment}</div>
            </div>
          </div>
        )}

        {report.notes && (
          <div className="border-b border-border pb-4 mb-4">
            <h4 className="text-primary font-semibold mb-2">הערות</h4>
            <p className="whitespace-pre-wrap">{report.notes}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="text-center">
            <h4 className="font-semibold mb-1">שם לקוח: {report.customerName || 'לא צוין'}</h4>
            <p className="text-sm text-muted-foreground">חתימה:</p>
            {report.customerSignature ? (
              <img src={report.customerSignature} alt="חתימת לקוח" className="max-w-[150px] max-h-[60px] mx-auto border border-border rounded p-1 bg-card" />
            ) : (
              <p className="text-muted-foreground text-sm">לא נחתם</p>
            )}
          </div>
          <div className="text-center">
            <h4 className="font-semibold mb-1">שם נותן השירות: {report.serviceName || 'לא צוין'}</h4>
            <p className="text-sm text-muted-foreground">חתימה:</p>
            {report.serviceSignature ? (
              <img src={report.serviceSignature} alt="חתימת נותן השירות" className="max-w-[150px] max-h-[60px] mx-auto border border-border rounded p-1 bg-card" />
            ) : (
              <p className="text-muted-foreground text-sm">לא נחתם</p>
            )}
          </div>
        </div>

        <div className="text-center text-muted-foreground text-sm mt-6 pt-4 border-t border-border">
          סייטק - בילינג | טום לנטוס 10 בניין מומנטום, נתניה | טל: 073-2131020
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button onClick={handleDownloadWord} className="btn-primary flex-1 min-w-[120px]">
          <FileText className="h-5 w-5" />
          הורד Word
        </button>
        <button onClick={handleDownloadPDF} className="btn-secondary flex-1 min-w-[120px]">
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

export default ServiceReportView;
