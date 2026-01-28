import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const handleToggleCollapse = useCallback(() => {
    setIsCollapsed(prev => !prev);
  }, []);

  const handleOpenMobile = useCallback(() => {
    setIsMobileOpen(true);
  }, []);

  const handleCloseMobile = useCallback(() => {
    setIsMobileOpen(false);
    // Return focus to toggle button
    setTimeout(() => {
      toggleButtonRef.current?.focus();
    }, 100);
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onToggleCollapse={handleToggleCollapse}
        onCloseMobile={handleCloseMobile}
      />
      
      <main 
        className={`
          flex-1 transition-all duration-200 ease-in-out min-w-0
          ${isCollapsed ? 'md:ml-16' : 'md:ml-56'}
          ml-0
        `}
      >
        {/* Mobile Header with Menu Toggle */}
        <div className="md:hidden sticky top-0 z-30 bg-background border-b border-border px-3 py-2">
          <button
            ref={toggleButtonRef}
            onClick={handleOpenMobile}
            className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
            aria-expanded={isMobileOpen}
            aria-controls="main-sidebar"
            aria-label="Open sidebar menu"
          >
            <Menu size={18} />
          </button>
        </div>
        
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
