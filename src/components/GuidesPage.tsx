import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Download, Upload, Trash2, FileText, Loader2, BookOpen } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Guide {
  id: string;
  name: string;
  file_path: string;
  uploaded_by: string;
  created_at: string;
}

// Default guides that ship with the app
const DEFAULT_GUIDES = [
  { name: 'חיווט מד ספיקה ABB למונה אנרגיה 602', file: 'מדריך_-_חיווט_מד_ספיקהABB_למונה_אנרגיה_602.pdf' },
  { name: 'חיווט מונה EM133 עבור ממסר דור', file: 'מדריך_-_חיווט_מונה_EM133_עבור_ממסר_דור.pdf' },
  { name: 'כבל פיקוד בין מונה לבין משנה זרם מדידה מרוחקת', file: 'מדריך_-_כבל_פיקוד_בין_מונה_לבין_משנה_זרם_מדידה_מרוחקת.pdf' },
  { name: 'מונה מים של ארד דליה', file: 'מדריך_-_מונה_מים_של_ארד_דליה.pdf' },
  { name: 'סכמת חיווט בין ADF ל-ETCII', file: 'מדריך_-_סכמת_חיווט_בין_ADF_לETCII.jpg' },
  { name: 'המרה משנה זרם מ-5 אמפר ל-0.04', file: 'מדריך_-המרה_משנה_זרם_מ5_אמפר_ל0.04.pdf' },
  { name: 'הגדרה והפעלה מלאה של ADF עבור מניית אנרגיה', file: 'מדריך_-_הגדרה_והפעלה_מלאה_של_ADF_עבור_מניית_אנרגיה.pdf' },
  { name: 'הגדרת מונה EM133 ב-PAS לממסר DOR', file: 'מדריך_-_הגדרת_מונה_EM133_בPAS_לממסר_DOR.PDF' },
  { name: 'הגדרת מונה EM133 עבור פולסים של VRF', file: 'מדריך_-_הגדרת_מונה_EM133_עבור_פולסים_של_VRF.pdf' },
  { name: 'הגדרת ממיר RESI עבור מניית אנרגיה', file: 'מדריך_-_הגדרת_ממיר_RESI_עבור_מניית_אנרגיה.pdf' },
];

interface GuidesPageProps {
  onBack: () => void;
}

const GuidesPage: React.FC<GuidesPageProps> = ({ onBack }) => {
  const { username } = useAuth();
  const [serverGuides, setServerGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [newGuideName, setNewGuideName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isAdmin = username === 'avielguy';

  useEffect(() => {
    loadGuides();
  }, []);

  const loadGuides = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('guides')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setServerGuides((data as Guide[]) || []);
    } catch (error) {
      console.error('Error loading guides:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadDefault = (guide: typeof DEFAULT_GUIDES[0]) => {
    // Open in new tab for viewing/downloading
    window.open(`/guides/${guide.file}`, '_blank');
  };

  const handleDownloadServer = async (guide: Guide) => {
    try {
      const { data, error } = await supabase.storage
        .from('guides')
        .createSignedUrl(guide.file_path, 3600);
      
      if (error) throw error;
      window.open(data.signedUrl, '_blank');
    } catch (err) {
      console.error('Download error:', err);
      toast.error('שגיאה בהורדת הקובץ');
    }
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file || !newGuideName.trim()) {
      toast.error('נא לבחור קובץ ולתת שם למדריך');
      return;
    }

    setUploading(true);
    try {
      // Use timestamp + sanitized name for storage path
      const timestamp = Date.now();
      const ext = file.name.split('.').pop() || 'pdf';
      const storagePath = `${timestamp}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('guides')
        .upload(storagePath, file);

      if (uploadError) throw uploadError;

      const { error: dbError } = await supabase
        .from('guides')
        .insert({
          name: newGuideName.trim(),
          file_path: storagePath,
          uploaded_by: username || 'unknown',
        });

      if (dbError) throw dbError;

      toast.success('המדריך הועלה בהצלחה!');
      setNewGuideName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      await loadGuides();
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('שגיאה בהעלאת הקובץ');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteGuide = async (guide: Guide) => {
    if (!confirm(`למחוק את המדריך "${guide.name}"?`)) return;
    
    try {
      await supabase.storage.from('guides').remove([guide.file_path]);
      await supabase.from('guides').delete().eq('id', guide.id);
      toast.success('המדריך נמחק');
      await loadGuides();
    } catch {
      toast.error('שגיאה במחיקת המדריך');
    }
  };

  return (
    <div className="card-container">
      <h2 className="text-2xl font-bold text-center mb-6" style={{ color: '#166534' }}>
        <BookOpen className="inline h-6 w-6 ml-2" />
        מדריכים מניית חשמל, מיזוג אוויר ומים
      </h2>

      {/* Default guides */}
      <div className="space-y-2 mb-6">
        <h3 className="font-semibold text-lg mb-3">מדריכים מובנים:</h3>
        {DEFAULT_GUIDES.map((guide, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors">
            <div className="flex items-center gap-2 flex-1">
              <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              <span className="font-medium">{guide.name}</span>
            </div>
            <button
              onClick={() => handleDownloadDefault(guide)}
              className="bg-[#166534] hover:bg-[#14532d] text-white py-2 px-4 rounded-xl transition-colors flex items-center gap-2 text-sm"
            >
              <Download className="h-4 w-4" />
              הורד
            </button>
          </div>
        ))}
      </div>

      {/* Server-uploaded guides */}
      {loading ? (
        <div className="flex justify-center py-4">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : serverGuides.length > 0 && (
        <div className="space-y-2 mb-6">
          <h3 className="font-semibold text-lg mb-3">מדריכים שהועלו:</h3>
          {serverGuides.map((guide) => (
            <div key={guide.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors">
              <div className="flex items-center gap-2 flex-1">
                <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span className="font-medium">{guide.name}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDownloadServer(guide)}
                  className="bg-[#166534] hover:bg-[#14532d] text-white py-2 px-4 rounded-xl transition-colors flex items-center gap-2 text-sm"
                >
                  <Download className="h-4 w-4" />
                  הורד
                </button>
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteGuide(guide)}
                    className="bg-destructive hover:bg-destructive/90 text-destructive-foreground py-2 px-3 rounded-xl transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload section - only for avielguy */}
      {isAdmin && (
        <div className="border border-border rounded-xl p-4 mb-6">
          <h3 className="font-semibold text-lg mb-3">העלאת מדריך חדש:</h3>
          <div className="space-y-3">
            <input
              type="text"
              value={newGuideName}
              onChange={(e) => setNewGuideName(e.target.value)}
              placeholder="שם המדריך"
              className="input-field"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              className="input-field"
            />
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="bg-[#166534] hover:bg-[#14532d] text-white py-3 px-6 rounded-xl transition-colors flex items-center gap-2 w-full justify-center font-medium"
            >
              {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
              {uploading ? 'מעלה...' : 'העלה מדריך'}
            </button>
          </div>
        </div>
      )}

      <button onClick={onBack} className="btn-secondary w-full">
        <ArrowRight className="h-5 w-5" />
        חזרה
      </button>
    </div>
  );
};

export default GuidesPage;
