import React, { useState } from 'react';
import { ArrowRight, Save, Loader2 } from 'lucide-react';
import { AnnualCheckReport } from '@/types/reports';
import { saveReportToServer } from '@/utils/storage';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface AnnualCheckFormProps {
  onBack: () => void;
  onSaved: () => void;
}

const AnnualCheckForm: React.FC<AnnualCheckFormProps> = ({ onBack, onSaved }) => {
  const { username } = useAuth();
  const [saving, setSaving] = useState(false);
  const [siteName, setSiteName] = useState('');
  const [clientName, setClientName] = useState('');
  const [systemTestPassed, setSystemTestPassed] = useState(true);
  const [expertPowerTestPassed, setExpertPowerTestPassed] = useState(true);
  const [notes, setNotes] = useState('');
  const [technicianName, setTechnicianName] = useState('');
  const [technicianRole, setTechnicianRole] = useState('');

  const handleSubmit = async () => {
    if (!siteName.trim()) {
      toast.error('נא להזין שם אתר');
      return;
    }

    if (!username) {
      toast.error('נא להתחבר מחדש');
      return;
    }

    setSaving(true);

    const report: AnnualCheckReport = {
      id: Date.now(),
      type: 'annual',
      date: new Date().toLocaleDateString('he-IL'),
      siteName,
      clientName,
      systemTestPassed,
      expertPowerTestPassed,
      notes,
      technicianName,
      technicianRole,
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

  return (
    <div className="card-container">
      <h2 className="text-2xl font-bold text-annual-purple text-center mb-6">דוח בדיקת מערכת מניית חשמל SATEC</h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">לכבוד (שם אתר):</label>
            <input
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder="שם האתר"
              className="input-field"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">לידי (שם לקוח):</label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="שם הלקוח"
              className="input-field"
            />
          </div>
        </div>

        <div className="bg-muted/50 p-4 rounded-xl">
          <p className="text-muted-foreground mb-2">א.ג.נ</p>
          <p className="font-semibold text-annual-purple">הנדון: דו"ח בדיקת מערכת מניית חשמל SATEC</p>
          <p className="text-sm text-muted-foreground mt-1">
            סימוכין: המערכת נבדקה בתאריך {new Date().toLocaleDateString('he-IL')}
          </p>
        </div>

        <div className="bg-muted/50 p-4 rounded-xl space-y-2 text-sm">
          <p>בהמשך לבקשתכם בוצעה בדיקה שנתית למערכת מניית חשמל בתקשורת וקריאה מרחוק תוצרת SATEC כחול-לבן באתר "<strong>{siteName || '[שם האתר]'}</strong>" לפי הפירוט הבא:</p>
          
          <ol className="list-decimal list-inside space-y-1 mt-4">
            <li>בדיקת מערכת בשטח מול תוכנת PAS</li>
            <li>נבדק סדר פאזות נכון, לצורך קריית אנרגיה אקטיבית KWH לכל צרכן או ערוץ מנייה</li>
            <li>נבדק מאזן אנרגייה, צרכנים מול השנאים ושנאים מול ח"ח</li>
            <li>בדיקת מערכת באתר (ExpertPower)</li>
            <li>נבדקו נתוני אנרגיה KWH לאתרתכם "<strong>{siteName || '[שם האתר]'}</strong>"</li>
          </ol>
        </div>

        <div className="bg-muted/50 p-4 rounded-xl space-y-4">
          <label className="block font-semibold">תוצאות הבדיקות:</label>
          
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span>בדיקת אתרכם:</span>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={systemTestPassed}
                  onChange={() => setSystemTestPassed(true)}
                  className="w-4 h-4 accent-annual-purple"
                />
                <span className="text-green-600 font-medium">עברה בהצלחה</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={!systemTestPassed}
                  onChange={() => setSystemTestPassed(false)}
                  className="w-4 h-4 accent-destructive"
                />
                <span className="text-destructive font-medium">לא עברה</span>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2">
            <span>בדיקת מערכת באתר ExpertPower:</span>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={expertPowerTestPassed}
                  onChange={() => setExpertPowerTestPassed(true)}
                  className="w-4 h-4 accent-annual-purple"
                />
                <span className="text-green-600 font-medium">עברה בהצלחה</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={!expertPowerTestPassed}
                  onChange={() => setExpertPowerTestPassed(false)}
                  className="w-4 h-4 accent-destructive"
                />
                <span className="text-destructive font-medium">לא עברה</span>
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">הערות:</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="הערות נוספות"
            className="input-field min-h-24"
          />
        </div>

        <div className="bg-muted/50 p-4 rounded-xl">
          <p className="font-semibold mb-2">בברכה,</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">שם הטכנאי/מנהל פרויקטים:</label>
              <input
                type="text"
                value={technicianName}
                onChange={(e) => setTechnicianName(e.target.value)}
                placeholder="שם"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">תפקיד:</label>
              <input
                type="text"
                value={technicianRole}
                onChange={(e) => setTechnicianRole(e.target.value)}
                placeholder="תפקיד"
                className="input-field"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button onClick={handleSubmit} disabled={saving} className="btn-annual flex-1 min-w-[150px]">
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

export default AnnualCheckForm;
