import React, { useMemo, useCallback, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlaySquare, 
  BarChart3, 
  MessageSquare, 
  Settings,
  LogOut,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  DollarSign
} from 'lucide-react';
import profileAvatar from '@/assets/profile-avatar.png';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
}

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isCollapsed, 
  isMobileOpen, 
  onToggleCollapse, 
  onCloseMobile 
}) => {
  const location = useLocation();
  const sidebarRef = useRef<HTMLElement>(null);

  const navItems: NavItem[] = useMemo(() => [
    { label: 'Overview', icon: <LayoutDashboard size={18} />, path: '/' },
    { label: 'Content', icon: <PlaySquare size={18} />, path: '/content' },
    { label: 'Analytics', icon: <BarChart3 size={18} />, path: '/analytics' },
    { label: 'Comments', icon: <MessageSquare size={18} />, path: '/comments' },
    { label: 'Subtitles', icon: <MessageSquare size={18} />, path: '/subtitles' },
    { label: 'Earn', icon: <DollarSign size={18} />, path: '/earn' },
  ], []);

  const isActive = useCallback((path: string) => {
    return location.pathname === path;
  }, [location.pathname]);

  // Handle Escape key to close mobile sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen) {
        onCloseMobile();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  // On mobile, always show expanded sidebar content
  const showLabels = !isCollapsed || isMobileOpen;
  const sidebarWidth = isMobileOpen ? 'w-56' : (isCollapsed ? 'w-16' : 'w-56');

  const sidebarContent = (
    <>
      {/* Profile Section */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img 
            src={profileAvatar} 
            alt="Agasya's profile" 
            className="w-10 h-10 rounded-full object-cover flex-shrink-0 ring-2 ring-primary/20"
          />
          {showLabels && (
            <div className="overflow-hidden">
              <h2 className="text-sm font-semibold text-sidebar-foreground truncate">Agasya's Dashboard</h2>
              <p className="text-xs text-primary font-medium">Creator</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => isMobileOpen && onCloseMobile()}
            className={`sidebar-item ${isActive(item.path) ? 'active' : ''} ${!showLabels ? 'justify-center px-0' : ''}`}
            aria-current={isActive(item.path) ? 'page' : undefined}
            title={!showLabels ? item.label : undefined}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {showLabels && <span>{item.label}</span>}
          </Link>
        ))}

        <div className="pt-3 mt-3 border-t border-sidebar-border">
          <button
            type="button"
            onClick={() => {
              if (isMobileOpen) {
                onCloseMobile();
              }
            }}
            className={`sidebar-item w-full ${!showLabels ? 'justify-center px-0' : ''}`}
            title={!showLabels ? 'Settings' : undefined}
          >
            <Settings size={18} className="flex-shrink-0" />
            {showLabels && <span>Settings</span>}
          </button>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border space-y-0.5">
        <button 
          className={`sidebar-item w-full ${!showLabels ? 'justify-center px-0' : ''}`} 
          aria-label="Help and Feedback"
          title={!showLabels ? 'Help & Feedback' : undefined}
        >
          <HelpCircle size={18} className="flex-shrink-0" />
          {showLabels && <span>Help & Feedback</span>}
        </button>
        <button 
          className={`sidebar-item w-full ${!showLabels ? 'justify-center px-0' : ''}`} 
          aria-label="Log out"
          title={!showLabels ? 'Log Out' : undefined}
        >
          <LogOut size={18} className="flex-shrink-0" />
          {showLabels && <span>Log Out</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden animate-modal-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside 
        ref={sidebarRef}
        id="main-sidebar"
        className={`
          bg-sidebar border-r border-sidebar-border flex flex-col h-screen
          transition-all duration-200 ease-in-out
          ${sidebarWidth}
          fixed left-0 top-0 z-50
          md:translate-x-0
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Toggle Button - Works on both desktop and mobile when open */}
        <button
          onClick={isMobileOpen ? onCloseMobile : onToggleCollapse}
          className={`
            absolute -right-3 top-6 w-6 h-6 bg-sidebar border border-sidebar-border rounded-full 
            items-center justify-center text-muted-foreground hover:text-foreground hover:bg-sidebar-accent 
            transition-colors z-10
            ${isMobileOpen ? 'flex' : 'hidden md:flex'}
          `}
          aria-expanded={isMobileOpen ? true : !isCollapsed}
          aria-controls="main-sidebar"
          aria-label={isMobileOpen ? 'Close sidebar' : (isCollapsed ? 'Expand sidebar' : 'Collapse sidebar')}
        >
          {isMobileOpen || !isCollapsed ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>

        {sidebarContent}
      </aside>
    </>
  );
};

export default Sidebar;
