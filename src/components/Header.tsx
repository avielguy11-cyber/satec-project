import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import satecLogo from '@/assets/satec-logo.png';

interface HeaderProps {
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  const { logout, username, displayName } = useAuth();

  return (
    <header className="bg-card shadow-lg sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <img 
          src={satecLogo} 
          alt="SATEC LOGO" 
          className="h-20 sm:h-24 w-auto cursor-pointer transition-transform hover:scale-105"
          onClick={onLogoClick}
        />
        
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground hidden sm:block">{displayName || username}</span>
          <button 
            onClick={logout}
            className="btn-secondary py-2 px-4 text-sm"
          >
            <LogOut className="h-4 w-4" />
            יציאה
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
