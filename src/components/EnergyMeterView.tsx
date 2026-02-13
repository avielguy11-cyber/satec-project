 import React from 'react';
 import { ArrowRight, Download, FileText, Mail } from 'lucide-react';
 import { EnergyMeterReport } from '@/types/reports';
 import { toast } from 'sonner';
 import { 
   downloadEnergyMeterPDF, 
   downloadEnergyMeterWord, 
   sendEnergyMeterEmail 
 } from '@/utils/energyMeterExport';
 
 interface EnergyMeterViewProps {
   report: EnergyMeterReport;
   onBack: () => void;
 }
 
 const EnergyMeterView: React.FC<EnergyMeterViewProps> = ({ report, onBack }) => {
   const handleDownloadPDF = async () => {
     try {
       await downloadEnergyMeterPDF(report);
       toast.success('הקובץ PDF הורד בהצלחה');
     } catch {
       toast.error('שגיאה ביצירת קובץ PDF');
     }
   };
 
   const handleDownloadWord = async () => {
     try {
       await downloadEnergyMeterWord(report);
       toast.success('הקובץ Word הורד בהצלחה');
     } catch {
       toast.error('שגיאה ביצירת קובץ Word');
     }
   };
 
   const handleEmail = async () => {
     try {
       await sendEnergyMeterEmail(report);
       toast.success('הקובץ הורד, אנא צרף אותו למייל');
     } catch {
       toast.error('שגיאה בשליחה');
     }
   };
 
   const getSystemTypeDisplay = () => {
     if (report.systemType === 'אחר') return report.otherSystemType || 'אחר';
     return report.systemType || 'לא צוין';
   };
 
   const getMeasurementDisplay = () => {
     if (report.measurementType === 'אחר') return report.otherMeasurementType || 'אחר';
     return report.measurementType || 'לא צוין';
   };
 
   const getTempSensorDisplay = () => {
     if (report.temperatureSensor === 'אחר') return report.otherTemperatureSensor || 'אחר';
     return report.temperatureSensor || 'לא צוין';
   };
 
   const getCommunicationDisplay = () => {
     if (report.connectedToCommunication === 'אחר') return report.otherCommunication || 'אחר';
     return report.connectedToCommunication || 'לא צוין';
   };
 
   const getVoltageDisplay = () => {
     if (report.supplyVoltage === 'אחר') return report.otherSupplyVoltage || 'אחר';
     return report.supplyVoltage || 'לא צוין';
   };
 
   return (
     <div className="card-container">
       <h2 className="text-2xl font-bold text-[hsl(var(--energy-cyan))] text-center mb-2">
         טופס בדיקה והפעלה מונה אנרגית קירור / חימום / מים
       </h2>
       <p className="text-center text-muted-foreground mb-6">תאריך: {report.date}</p>
 
       <div className="space-y-4">
         {/* Basic Info */}
         <div className="bg-muted/50 p-4 rounded-xl">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
             <div><strong>שם הפרויקט:</strong> {report.projectName || 'לא צוין'}</div>
             <div><strong>מיקום הצרכן:</strong> {report.consumerLocation || 'לא צוין'}</div>
             <div><strong>סוג מערכת:</strong> {getSystemTypeDisplay()}</div>
             <div><strong>קוטר מד ספיקה:</strong> {report.meterDiameter || 'לא צוין'}</div>
             <div><strong>דגם מד:</strong> {report.meterModel || 'לא צוין'}</div>
             <div><strong>מיקום התקנת מד ספיקה:</strong> {report.meterInstallLocation || 'לא צוין'}</div>
             <div><strong>מספר סידורי מונה:</strong> {report.meterSerialNumber || 'לא צוין'}</div>
             <div><strong>יצרן:</strong> {report.manufacturer || 'לא צוין'}</div>
             <div><strong>מדידת ספיקה:</strong> {getMeasurementDisplay()}</div>
             <div><strong>רגשי טמפרטורה:</strong> {getTempSensorDisplay()}</div>
             <div><strong>מיקום התקנה:</strong> {report.installationLocation || 'לא צוין'}</div>
             <div><strong>קיים פתח גישה תקין:</strong> {report.accessPanelExists ? 'כן' : 'לא'}</div>
             <div><strong>חובר לתקשורת מניה:</strong> {getCommunicationDisplay()}</div>
             <div><strong>מתח הזנה:</strong> {getVoltageDisplay()}</div>
           </div>
         </div>
 
         {/* Test Values */}
         <div>
           <h3 className="font-semibold mb-3 text-[hsl(var(--energy-cyan))]">ערכים בזמן בדיקה:</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {/* Table 1 */}
             <div className="border border-border rounded-lg overflow-hidden">
               <table className="w-full text-sm">
                 <tbody>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">E1</td>
                     <td className="p-2 text-center">{report.e1Value || '-'}</td>
                     <td className="p-2 text-muted-foreground">M/kWh</td>
                   </tr>
                   <tr className="border-b border-border">
                    <td className="p-2 font-semibold bg-muted/50">E3</td>
                    <td className="p-2 text-center">{report.e3Value || '-'}</td>
                     <td className="p-2 text-muted-foreground">M/kWh</td>
                   </tr>
                   <tr>
                     <td className="p-2 font-semibold bg-muted/50">HOUR</td>
                     <td className="p-2 text-center">{report.hourValue || '-'}</td>
                     <td className="p-2 text-muted-foreground">H</td>
                   </tr>
                 </tbody>
               </table>
             </div>
             {/* Table 2 */}
             <div className="border border-border rounded-lg overflow-hidden">
               <table className="w-full text-sm">
                 <tbody>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">T1</td>
                     <td className="p-2 text-center">{report.t1Value || '-'}</td>
                     <td className="p-2 text-muted-foreground">C°</td>
                   </tr>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">T2</td>
                     <td className="p-2 text-center">{report.t2Value || '-'}</td>
                     <td className="p-2 text-muted-foreground">C°</td>
                   </tr>
                   <tr>
                     <td className="p-2 font-semibold bg-muted/50">∆T</td>
                     <td className="p-2 text-center">{report.deltaTValue || '-'}</td>
                     <td className="p-2 text-muted-foreground">C°</td>
                   </tr>
                 </tbody>
               </table>
             </div>
             {/* Table 3 */}
             <div className="border border-border rounded-lg overflow-hidden">
               <table className="w-full text-sm">
                 <tbody>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">Flow</td>
                     <td className="p-2 text-center">{report.flowValue || '-'}</td>
                     <td className="p-2 text-muted-foreground">l/h</td>
                   </tr>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">Volume</td>
                     <td className="p-2 text-center">{report.volumeValue || '-'}</td>
                     <td className="p-2 text-muted-foreground">m³</td>
                   </tr>
                   <tr>
                     <td className="p-2 font-semibold bg-muted/50">INFO</td>
                     <td className="p-2 text-center" colSpan={2}>{report.infoValue || '-'}</td>
                   </tr>
                 </tbody>
               </table>
             </div>
           </div>
         </div>
 
         {/* Test Result */}
         <div className="bg-muted/50 p-4 rounded-xl">
           <div className="flex items-center gap-3">
             <strong>ממצאי בדיקה:</strong>
             <span className={`font-semibold ${
               report.testResult === 'תקין' ? 'text-green-600' : 
               report.testResult === 'לא תקין' ? 'text-red-600' : 'text-yellow-600'
             }`}>
               {report.testResult}
             </span>
             {report.testResultNote && <span>({report.testResultNote})</span>}
           </div>
         </div>
 
         {/* Notes */}
         {report.notes && (
           <div className="bg-muted/50 p-4 rounded-xl">
             <strong>הערות:</strong>
             <p className="mt-1 whitespace-pre-wrap">{report.notes}</p>
           </div>
         )}
 
        {/* Contractor Info */}
        {(report.contractorName || report.contractorPhone) && (
          <div className="bg-muted/50 p-4 rounded-xl">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><strong>שם קבלן מתקין:</strong> {report.contractorName || 'לא צוין'}</div>
              <div><strong>טלפון קבלן:</strong> {report.contractorPhone || 'לא צוין'}</div>
            </div>
          </div>
        )}

        {/* Technician Info */}
        <div className="bg-muted/50 p-4 rounded-xl">
          <div className="flex flex-col items-center">
            <strong>שם ממלא הטופס:</strong>
            <span>{report.technicianName || 'לא צוין'}</span>
            {report.technicianSignature && (
              <div className="mt-3">
                <img 
                  src={report.technicianSignature} 
                  alt="חתימה" 
                  className="max-w-[150px] max-h-[80px] border rounded"
                />
              </div>
            )}
          </div>
        </div>
       </div>
 
       <div className="flex flex-wrap gap-3 mt-6">
         <button onClick={handleDownloadPDF} className="btn-energy flex-1 min-w-[120px]">
           <FileText className="h-5 w-5" />
           PDF
         </button>
         <button onClick={handleDownloadWord} className="btn-energy flex-1 min-w-[120px]">
           <Download className="h-5 w-5" />
           Word
         </button>
         <button onClick={handleEmail} className="btn-energy flex-1 min-w-[120px]">
           <Mail className="h-5 w-5" />
           שלח למייל
         </button>
         <button onClick={onBack} className="btn-secondary flex-1 min-w-[120px]">
           <ArrowRight className="h-5 w-5" />
           חזרה לרשימה
         </button>
       </div>
     </div>
   );
 };
 
 export default EnergyMeterView;