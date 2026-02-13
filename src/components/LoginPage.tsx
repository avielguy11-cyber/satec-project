import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { User, Lock, LogIn } from 'lucide-react';

const LOGO_URL = "https://scontent.ftlv18-1.fna.fbcdn.net/v/t39.30808-6/515588225_1230680118845538_711159193149026245_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=PcsCDXKMu8sQ7kNvwGQWDg_&_nc_oc=AdmX7_FsXCjQ7HhC3M13cCHak6lqpBdkZmu_Egqo0XeCXFRDu9bKXbx9wwS7UkMLcvA&_nc_zt=23&_nc_ht=scontent.ftlv18-1.fna&_nc_gid=jV2vTf9Ejf1F4Qhxah5n3Q&oh=00_AfrgfMUD7wynhJ7O--Q5-6Yz12P64boOxQ1gU0o42bJZmA&oe=697BD4CC";

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const result = login(username, password);
    if (!result.success) {
      setError(result.error || 'שגיאה בכניסה');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="card-container w-full max-w-md">
        <div className="text-center mb-8">
          <img 
            src={LOGO_URL} 
            alt="SATEC LOGO" 
            className="h-28 w-auto mx-auto mb-4 transition-transform hover:scale-105"
          />
          <h1 className="text-2xl font-bold text-primary">דוחות שירות SATEC</h1>
          <p className="text-muted-foreground mt-2">התחבר למערכת</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="שם משתמש"
              className="input-field pr-12"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="סיסמא"
              className="input-field pr-12"
              required
            />
          </div>

          {error && (
            <div className="text-destructive text-sm text-center bg-destructive/10 p-3 rounded-lg">
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary w-full">
            <LogIn className="h-5 w-5" />
            התחבר
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
