import React, { useState } from 'react';
import { ArrowRight, Save, Plus, Loader2 } from 'lucide-react';
import SignatureCanvas from './SignatureCanvas';
import { ServiceReport, Part } from '@/types/reports';
import { saveReportToServer } from '@/utils/storage';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface ServiceReportFormProps {
  onBack: () => void;
  onSaved: () => void;
}

const ServiceReportForm: React.FC<ServiceReportFormProps> = ({ onBack, onSaved }) => {
  const { username } = useAuth();
  const [saving, setSaving] = useState(false);
  const [customer, setCustomer] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [notes, setNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [customerSignature, setCustomerSignature] = useState<string | null>(null);
  const [serviceSignature, setServiceSignature] = useState<string | null>(null);
  const [parts, setParts] = useState<Part[]>([
    { qty: '', desc: '' },
    { qty: '', desc: '' },
    { qty: '', desc: '' },
  ]);
  const [workHours, setWorkHours] = useState('');
  const [totalPayment, setTotalPayment] = useState('');

  const addPartRow = () => {
    setParts([...parts, { qty: '', desc: '' }]);
  };

  const updatePart = (index: number, field: keyof Part, value: string) => {
    const updated = [...parts];
    updated[index][field] = value;
    setParts(updated);
  };

  const handleSubmit = async () => {
    if (!customer.trim()) {
      toast.error('נא להזין שם לקוח');
      return;
    }

    if (!username) {
      toast.error('נא להתחבר מחדש');
      return;
    }

    setSaving(true);

    const report: ServiceReport = {
      id: Date.now(),
      type: 'service',
      date: new Date().toLocaleDateString('he-IL') + ' ' + new Date().toLocaleTimeString('he-IL'),
      customer,
      phone,
      address,
      serviceType,
      problem,
      solution,
      notes,
      parts: parts.filter(p => p.qty || p.desc),
      customerName,
      workHours: serviceType === 'ביקור טכנאי לפי שעות עבודה' ? workHours : undefined,
      totalPayment: serviceType === 'ביקור טכנאי לפי שעות עבודה' ? totalPayment : undefined,
      serviceName,
      customerSignature: customerSignature || '',
      serviceSignature: serviceSignature || '',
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
      <h2 className="text-2xl font-bold text-primary text-center mb-6">דוח שירות חדש</h2>
      
      <input
        type="text"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
        placeholder="שם לקוח"
        className="input-field"
      />
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="טלפון לקוח"
        className="input-field"
      />
      <input
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="כתובת"
        className="input-field"
      />
      <select
        value={serviceType}
        onChange={(e) => setServiceType(e.target.value)}
        className="input-field"
      >
        <option value="">בחר סוג שירות</option>
        <option value="הסכם שירות">הסכם שירות</option>
        <option value="באחריות">באחריות</option>
        <option value="בתשלום">בתשלום</option>
        <option value="ביקור טכנאי לפי שעות עבודה">ביקור טכנאי לפי שעות עבודה</option>
      </select>
      
      {serviceType === 'ביקור טכנאי לפי שעות עבודה' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">סה"כ שעות עבודה:</label>
            <input
              type="text"
              value={workHours}
              onChange={(e) => setWorkHours(e.target.value)}
              placeholder="מספר שעות"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">סה"כ לתשלום לא כולל מע"מ:</label>
            <input
              type="text"
              value={totalPayment}
              onChange={(e) => setTotalPayment(e.target.value)}
              placeholder="סכום לתשלום"
              className="input-field"
            />
          </div>
        </div>
      )}
      
      <textarea
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="תיאור התקלה"
        className="input-field min-h-24"
      />
      <textarea
        value={solution}
        onChange={(e) => setSolution(e.target.value)}
        placeholder="פעולות שבוצעו"
        className="input-field min-h-24"
      />

      <h4 className="text-lg font-semibold mt-6 mb-2">חלקים/חומרים:</h4>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th className="p-3 text-right w-[20%]">כמות</th>
              <th className="p-3 text-right w-[80%]">תיאור פריט</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part, index) => (
              <tr key={index}>
                <td className="border border-border p-1">
                  <input
                    type="text"
                    value={part.qty}
                    onChange={(e) => updatePart(index, 'qty', e.target.value)}
                    className="w-full p-2 border border-border rounded text-center"
                    placeholder="כמות"
                  />
                </td>
                <td className="border border-border p-1">
                  <input
                    type="text"
                    value={part.desc}
                    onChange={(e) => updatePart(index, 'desc', e.target.value)}
                    className="w-full p-2 border border-border rounded text-center"
                    placeholder="תיאור פריט"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={addPartRow} className="btn-secondary mt-2 py-2 text-sm">
        <Plus className="h-4 w-4" />
        הוסף שורה
      </button>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="הערות"
        className="input-field min-h-24 mt-4"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t-2 border-border">
        <div className="bg-muted/50 rounded-xl p-4">
          <label className="block font-semibold mb-2">שם לקוח:</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="שם לקוח"
            className="input-field"
          />
          <label className="block font-semibold mb-2 mt-4">חתימת לקוח:</label>
          <SignatureCanvas
            signature={customerSignature}
            onSignatureChange={setCustomerSignature}
          />
        </div>
        <div className="bg-muted/50 rounded-xl p-4">
          <label className="block font-semibold mb-2">שם נותן השירות:</label>
          <input
            type="text"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            placeholder="שם נותן השירות"
            className="input-field"
          />
          <label className="block font-semibold mb-2 mt-4">חתימת נותן השירות:</label>
          <SignatureCanvas
            signature={serviceSignature}
            onSignatureChange={setServiceSignature}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button onClick={handleSubmit} disabled={saving} className="btn-primary flex-1 min-w-[150px]">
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

export default ServiceReportForm;
