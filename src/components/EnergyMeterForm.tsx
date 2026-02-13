 import React, { useState } from 'react';
 import { ArrowRight, Save, Loader2 } from 'lucide-react';
 import { EnergyMeterReport } from '@/types/reports';
 import { saveReportToServer } from '@/utils/storage';
 import { useAuth } from '@/contexts/AuthContext';
 import { toast } from 'sonner';
 import SignatureCanvas from './SignatureCanvas';
 
 interface EnergyMeterFormProps {
   onBack: () => void;
   onSaved: () => void;
 }
 
 const SYSTEM_TYPES = ['מים קרים', 'מים חמים', 'מים חמים + קרים', 'מי צריכה', 'אחר'];
 const MEASUREMENT_TYPES = ['מכאני', 'אולטראסוני', 'אלקטרומגנטי', 'אחר'];
 const TEMP_SENSORS = ['Pt100', 'Pt500', '4-20mA', 'ללא', 'אחר'];
 const COMMUNICATION_OPTIONS = ['SATEC', 'אחר'];
 const VOLTAGE_OPTIONS = ['V24', 'V230', 'סוללה', 'אחר'];
 
 const EnergyMeterForm: React.FC<EnergyMeterFormProps> = ({ onBack, onSaved }) => {
   const { username } = useAuth();
   const [saving, setSaving] = useState(false);
   
   // Form state
   const [projectName, setProjectName] = useState('');
   const [consumerLocation, setConsumerLocation] = useState('');
   const [systemType, setSystemType] = useState('');
   const [otherSystemType, setOtherSystemType] = useState('');
   const [meterDiameter, setMeterDiameter] = useState('');
   const [meterModel, setMeterModel] = useState('');
   const [meterInstallLocation, setMeterInstallLocation] = useState('');
   const [meterSerialNumber, setMeterSerialNumber] = useState('');
   const [manufacturer, setManufacturer] = useState('');
   const [measurementType, setMeasurementType] = useState('');
   const [otherMeasurementType, setOtherMeasurementType] = useState('');
   const [temperatureSensor, setTemperatureSensor] = useState('');
   const [otherTemperatureSensor, setOtherTemperatureSensor] = useState('');
   const [installationLocation, setInstallationLocation] = useState('');
   const [accessPanelExists, setAccessPanelExists] = useState(true);
   const [connectedToCommunication, setConnectedToCommunication] = useState('');
   const [otherCommunication, setOtherCommunication] = useState('');
   const [supplyVoltage, setSupplyVoltage] = useState('');
   const [otherSupplyVoltage, setOtherSupplyVoltage] = useState('');
   
   // Test values
   const [e1Value, setE1Value] = useState('');
   const [e3Value, setE3Value] = useState('');
   const [hourValue, setHourValue] = useState('');
   const [t1Value, setT1Value] = useState('');
   const [t2Value, setT2Value] = useState('');
   const [deltaTValue, setDeltaTValue] = useState('');
   const [flowValue, setFlowValue] = useState('');
   const [volumeValue, setVolumeValue] = useState('');
   const [infoValue, setInfoValue] = useState('');
   
  const [contractorName, setContractorName] = useState('');
  const [contractorPhone, setContractorPhone] = useState('');
  
  // Result
   const [testResult, setTestResult] = useState<'תקין' | 'לא תקין' | 'הערה'>('תקין');
   const [testResultNote, setTestResultNote] = useState('');
   const [notes, setNotes] = useState('');
   const [technicianName, setTechnicianName] = useState('');
   const [technicianSignature, setTechnicianSignature] = useState('');
 
   const handleSubmit = async () => {
     if (!projectName.trim()) {
       toast.error('נא להזין שם פרויקט');
       return;
     }
 
     if (!username) {
       toast.error('נא להתחבר מחדש');
       return;
     }
 
     setSaving(true);
 
     const report: EnergyMeterReport = {
       id: Date.now(),
       type: 'energyMeter',
       date: new Date().toLocaleDateString('he-IL'),
       projectName,
       consumerLocation,
       systemType,
       otherSystemType,
       meterDiameter,
       meterModel,
       meterInstallLocation,
       meterSerialNumber,
       manufacturer,
       measurementType,
       otherMeasurementType,
       temperatureSensor,
       otherTemperatureSensor,
       installationLocation,
       accessPanelExists,
       connectedToCommunication,
       otherCommunication,
       supplyVoltage,
       otherSupplyVoltage,
       e1Value,
       e3Value,
       hourValue,
       t1Value,
       t2Value,
       deltaTValue,
       flowValue,
       volumeValue,
       infoValue,
       testResult,
       testResultNote,
       notes,
      technicianName,
      technicianSignature,
      contractorName,
      contractorPhone,
    };
 
     try {
       await saveReportToServer(report, username);
       toast.success('הדוח נשמר בהצלחה!');
       onSaved();
     } catch {
       toast.error('שגיאה בשמירת הדוח');
     } finally {
       setSaving(false);
     }
   };
 
   const renderDigitBoxes = (value: string, onChange: (val: string) => void, count: number = 10) => {
     const digits = value.padEnd(count, '').split('').slice(0, count);
     
     return (
       <div className="flex gap-1" style={{ direction: 'ltr' }}>
         {Array.from({ length: count }, (_, i) => (
           <input
             key={i}
             type="text"
             maxLength={1}
             value={digits[i] || ''}
             onChange={(e) => {
               const newDigits = [...digits];
               newDigits[i] = e.target.value.replace(/\D/g, '');
               onChange(newDigits.join('').trim());
               
               // Auto focus next input
               if (e.target.value && i < count - 1) {
                 const next = e.target.nextElementSibling as HTMLInputElement;
                 next?.focus();
               }
             }}
             onKeyDown={(e) => {
               if (e.key === 'Backspace' && !digits[i] && i > 0) {
                 const prev = (e.target as HTMLInputElement).previousElementSibling as HTMLInputElement;
                 prev?.focus();
               }
             }}
             className="w-8 h-10 text-center border-2 border-border rounded text-lg font-mono focus:border-[hsl(var(--energy-cyan))] focus:outline-none"
           />
         ))}
       </div>
     );
   };
 
   return (
     <div className="card-container">
       <h2 className="text-2xl font-bold text-[hsl(var(--energy-cyan))] text-center mb-6">
         טופס בדיקה והפעלה מונה אנרגית קירור / חימום / מים
       </h2>
       
       <div className="space-y-4">
         {/* Section 1: Project Info */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
             <label className="block font-semibold mb-1">1. שם הפרויקט:</label>
             <input
               type="text"
               value={projectName}
               onChange={(e) => setProjectName(e.target.value)}
               placeholder="שם הפרויקט"
               className="input-field"
             />
           </div>
           <div>
             <label className="block font-semibold mb-1">מיקום הצרכן:</label>
             <input
               type="text"
               value={consumerLocation}
               onChange={(e) => setConsumerLocation(e.target.value)}
               placeholder="מיקום הצרכן"
               className="input-field"
             />
           </div>
         </div>
 
         {/* Section 2: System Type */}
         <div>
           <label className="block font-semibold mb-2">2. סוג מערכת:</label>
           <div className="flex flex-wrap gap-3">
             {SYSTEM_TYPES.map(type => (
               <label key={type} className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="systemType"
                   value={type}
                   checked={systemType === type}
                   onChange={(e) => setSystemType(e.target.value)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>{type}</span>
               </label>
             ))}
           </div>
           {systemType === 'אחר' && (
             <input
               type="text"
               value={otherSystemType}
               onChange={(e) => setOtherSystemType(e.target.value)}
               placeholder="פרט סוג מערכת"
               className="input-field mt-2"
             />
           )}
         </div>
 
         {/* Section 3: Meter Details */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           <div>
             <label className="block font-semibold mb-1">3. קוטר מד ספיקה:</label>
             <input
               type="text"
               value={meterDiameter}
               onChange={(e) => setMeterDiameter(e.target.value)}
               placeholder="קוטר"
               className="input-field"
             />
           </div>
           <div>
             <label className="block font-semibold mb-1">דגם מד:</label>
             <input
               type="text"
               value={meterModel}
               onChange={(e) => setMeterModel(e.target.value)}
               placeholder="דגם"
               className="input-field"
             />
           </div>
           <div>
             <label className="block font-semibold mb-1">מיקום התקנת מד ספיקה:</label>
             <input
               type="text"
               value={meterInstallLocation}
               onChange={(e) => setMeterInstallLocation(e.target.value)}
               placeholder="אספקה / חזרה"
               className="input-field"
             />
           </div>
         </div>
 
         {/* Section 4: Serial Number */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
             <label className="block font-semibold mb-1">4. מספר סידורי מונה:</label>
             {renderDigitBoxes(meterSerialNumber, setMeterSerialNumber)}
           </div>
           <div>
             <label className="block font-semibold mb-1">יצרן:</label>
             <input
               type="text"
               value={manufacturer}
               onChange={(e) => setManufacturer(e.target.value)}
               placeholder="יצרן"
               className="input-field"
             />
           </div>
         </div>
 
         {/* Section 5: Measurement Type */}
         <div>
           <label className="block font-semibold mb-2">5. מדידת ספיקה:</label>
           <div className="flex flex-wrap gap-3">
             {MEASUREMENT_TYPES.map(type => (
               <label key={type} className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="measurementType"
                   value={type}
                   checked={measurementType === type}
                   onChange={(e) => setMeasurementType(e.target.value)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>{type}</span>
               </label>
             ))}
           </div>
           {measurementType === 'אחר' && (
             <input
               type="text"
               value={otherMeasurementType}
               onChange={(e) => setOtherMeasurementType(e.target.value)}
               placeholder="פרט סוג מדידה"
               className="input-field mt-2"
             />
           )}
         </div>
 
         {/* Section 6: Temperature Sensor */}
         <div>
           <label className="block font-semibold mb-2">6. רגשי טמפרטורה:</label>
           <div className="flex flex-wrap gap-3">
             {TEMP_SENSORS.map(sensor => (
               <label key={sensor} className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="tempSensor"
                   value={sensor}
                   checked={temperatureSensor === sensor}
                   onChange={(e) => setTemperatureSensor(e.target.value)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>{sensor}</span>
               </label>
             ))}
           </div>
           {temperatureSensor === 'אחר' && (
             <input
               type="text"
               value={otherTemperatureSensor}
               onChange={(e) => setOtherTemperatureSensor(e.target.value)}
               placeholder="פרט סוג חיישן"
               className="input-field mt-2"
             />
           )}
         </div>
 
         {/* Section 7: Installation Location */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
             <label className="block font-semibold mb-1">7. מיקום התקנה:</label>
             <input
               type="text"
               value={installationLocation}
               onChange={(e) => setInstallationLocation(e.target.value)}
               placeholder="מיקום התקנה"
               className="input-field"
             />
           </div>
           <div>
             <label className="block font-semibold mb-2">קיים פתח גישה תקין:</label>
             <div className="flex gap-4">
               <label className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="accessPanel"
                   checked={accessPanelExists}
                   onChange={() => setAccessPanelExists(true)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>כן</span>
               </label>
               <label className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="accessPanel"
                   checked={!accessPanelExists}
                   onChange={() => setAccessPanelExists(false)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>לא</span>
               </label>
             </div>
           </div>
         </div>
 
         {/* Section 8: Communication */}
         <div>
           <label className="block font-semibold mb-2">8. חובר לתקשורת מניה:</label>
           <div className="flex flex-wrap gap-3">
             {COMMUNICATION_OPTIONS.map(option => (
               <label key={option} className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="communication"
                   value={option}
                   checked={connectedToCommunication === option}
                   onChange={(e) => setConnectedToCommunication(e.target.value)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>{option}</span>
               </label>
             ))}
           </div>
           {connectedToCommunication === 'אחר' && (
             <input
               type="text"
               value={otherCommunication}
               onChange={(e) => setOtherCommunication(e.target.value)}
               placeholder="פרט סוג תקשורת"
               className="input-field mt-2"
             />
           )}
         </div>
 
         {/* Section 9: Supply Voltage */}
         <div>
           <label className="block font-semibold mb-2">9. מתח הזנה:</label>
           <div className="flex flex-wrap gap-3">
             {VOLTAGE_OPTIONS.map(option => (
               <label key={option} className="flex items-center gap-2 cursor-pointer">
                 <input
                   type="radio"
                   name="voltage"
                   value={option}
                   checked={supplyVoltage === option}
                   onChange={(e) => setSupplyVoltage(e.target.value)}
                   className="accent-[hsl(var(--energy-cyan))]"
                 />
                 <span>{option}</span>
               </label>
             ))}
           </div>
           {supplyVoltage === 'אחר' && (
             <input
               type="text"
               value={otherSupplyVoltage}
               onChange={(e) => setOtherSupplyVoltage(e.target.value)}
               placeholder="פרט מתח הזנה"
               className="input-field mt-2"
             />
           )}
         </div>
 
         {/* Section 10: Test Values */}
         <div>
           <label className="block font-semibold mb-3">10. ערכים בזמן בדיקה:</label>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {/* Table 1: E1, E3, HOUR */}
             <div className="border border-border rounded-lg overflow-hidden">
               <table className="w-full text-sm">
                 <tbody>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50 w-20">E1</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={e1Value}
                         onChange={(e) => setE1Value(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground w-16">M/kWh</td>
                   </tr>
                  <tr className="border-b border-border">
                    <td className="p-2 font-semibold bg-muted/50">E3</td>
                     <td className="p-2">
                      <input
                        type="text"
                        value={e3Value}
                        onChange={(e) => setE3Value(e.target.value)}
                        className="w-full p-1 border border-border rounded text-center"
                      />
                     </td>
                     <td className="p-2 text-muted-foreground">M/kWh</td>
                   </tr>
                   <tr>
                     <td className="p-2 font-semibold bg-muted/50">HOUR</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={hourValue}
                         onChange={(e) => setHourValue(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground">H</td>
                   </tr>
                 </tbody>
               </table>
             </div>
 
             {/* Table 2: T1, T2, ΔT */}
             <div className="border border-border rounded-lg overflow-hidden">
               <table className="w-full text-sm">
                 <tbody>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50 w-20">T1</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={t1Value}
                         onChange={(e) => setT1Value(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground w-16">C°</td>
                   </tr>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">T2</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={t2Value}
                         onChange={(e) => setT2Value(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground">C°</td>
                   </tr>
                   <tr>
                     <td className="p-2 font-semibold bg-muted/50">∆T</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={deltaTValue}
                         onChange={(e) => setDeltaTValue(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground">C°</td>
                   </tr>
                 </tbody>
               </table>
             </div>
 
             {/* Table 3: Flow, Volume, INFO */}
             <div className="border border-border rounded-lg overflow-hidden">
               <table className="w-full text-sm">
                 <tbody>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50 w-20">Flow</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={flowValue}
                         onChange={(e) => setFlowValue(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground w-16">l/h</td>
                   </tr>
                   <tr className="border-b border-border">
                     <td className="p-2 font-semibold bg-muted/50">Volume</td>
                     <td className="p-2">
                       <input
                         type="text"
                         value={volumeValue}
                         onChange={(e) => setVolumeValue(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                     <td className="p-2 text-muted-foreground">m³</td>
                   </tr>
                   <tr>
                     <td className="p-2 font-semibold bg-muted/50">INFO</td>
                     <td className="p-2" colSpan={2}>
                       <input
                         type="text"
                         value={infoValue}
                         onChange={(e) => setInfoValue(e.target.value)}
                         className="w-full p-1 border border-border rounded text-center"
                       />
                     </td>
                   </tr>
                 </tbody>
               </table>
             </div>
           </div>
         </div>
 
         {/* Section 11: Test Result */}
         <div>
           <label className="block font-semibold mb-2">11. ממצאי בדיקה:</label>
           <div className="flex flex-wrap gap-4">
             <label className="flex items-center gap-2 cursor-pointer">
               <input
                 type="radio"
                 name="testResult"
                 checked={testResult === 'תקין'}
                 onChange={() => setTestResult('תקין')}
                 className="accent-green-500"
               />
               <span className="text-green-600 font-medium">תקין</span>
             </label>
             <label className="flex items-center gap-2 cursor-pointer">
               <input
                 type="radio"
                 name="testResult"
                 checked={testResult === 'לא תקין'}
                 onChange={() => setTestResult('לא תקין')}
                 className="accent-red-500"
               />
               <span className="text-red-600 font-medium">לא תקין</span>
             </label>
             <label className="flex items-center gap-2 cursor-pointer">
               <input
                 type="radio"
                 name="testResult"
                 checked={testResult === 'הערה'}
                 onChange={() => setTestResult('הערה')}
                 className="accent-yellow-500"
               />
               <span className="text-yellow-600 font-medium">הערה</span>
             </label>
           </div>
           {(testResult === 'לא תקין' || testResult === 'הערה') && (
             <input
               type="text"
               value={testResultNote}
               onChange={(e) => setTestResultNote(e.target.value)}
               placeholder="פרט..."
               className="input-field mt-2"
             />
           )}
         </div>
 
         {/* Section 12: Notes */}
         <div>
           <label className="block font-semibold mb-1">12. הערות:</label>
           <textarea
             value={notes}
             onChange={(e) => setNotes(e.target.value)}
             placeholder="הערות נוספות"
             className="input-field min-h-24"
           />
         </div>
 
        {/* Contractor Info */}
        <div className="bg-muted/50 p-4 rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">שם קבלן מתקין:</label>
              <input
                type="text"
                value={contractorName}
                onChange={(e) => setContractorName(e.target.value)}
                placeholder="שם קבלן מתקין"
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">טלפון קבלן:</label>
              <input
                type="text"
                value={contractorPhone}
                onChange={(e) => setContractorPhone(e.target.value)}
                placeholder="טלפון קבלן"
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Technician Info & Signature */}
        <div className="bg-muted/50 p-4 rounded-xl space-y-4">
          <div>
            <label className="block font-semibold mb-1">שם ממלא הטופס:</label>
            <input
              type="text"
              value={technicianName}
              onChange={(e) => setTechnicianName(e.target.value)}
              placeholder="שם מלא"
              className="input-field"
            />
          </div>
           <div>
             <label className="block font-semibold mb-1">חתימה:</label>
             <SignatureCanvas
               signature={technicianSignature}
               onSignatureChange={setTechnicianSignature}
             />
           </div>
         </div>
       </div>
 
       <div className="flex flex-wrap gap-3 mt-6">
         <button onClick={handleSubmit} disabled={saving} className="btn-energy flex-1 min-w-[150px]">
           {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
           {saving ? 'שומר...' : 'שמור דוח'}
         </button>
         <button onClick={onBack} disabled={saving} className="btn-secondary flex-1 min-w-[150px]">
           <ArrowRight className="h-5 w-5" />
           ביטול
         </button>
       </div>
     </div>
   );
 };
 
 export default EnergyMeterForm;