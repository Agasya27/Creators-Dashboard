import React, { useCallback } from 'react';
import { Search, Bell, Plus } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showSearch?: boolean;
  onNewCampaign?: () => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  subtitle, 
  showSearch = true,
  onNewCampaign,
  onSearch,
  searchQuery = '',
}) => {
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch?.(e.target.value);
  }, [onSearch]);

  return (
    <header className="flex flex-col xs:flex-row xs:items-center justify-between py-3 px-3 sm:px-4 md:px-5 border-b border-border bg-background gap-2 xs:gap-3">
      <div className="flex-shrink-0">
        <h1 className="text-sm sm:text-base font-medium text-foreground">{title}</h1>
        {subtitle && <p className="text-[10px] sm:text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        {showSearch && (
          <div className="relative flex-1 xs:flex-initial">
            <Search className="absolute left-2 sm:left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="input-field pl-7 sm:pl-8 w-full xs:w-40 sm:w-48 md:w-56 text-xs sm:text-sm h-8 sm:h-9"
              aria-label="Search"
            />
          </div>
        )}

        <button 
          className="p-1.5 rounded-md icon-btn relative flex-shrink-0"
          aria-label="Notifications"
        >
          <Bell size={16} className="text-muted-foreground sm:hidden" />
          <Bell size={18} className="text-muted-foreground hidden sm:block" />
          <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-1.5 h-1.5 bg-destructive rounded-full" />
        </button>

        {onNewCampaign && (
          <button 
            onClick={onNewCampaign}
            className="btn-primary btn-hover flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm px-2 sm:px-4 py-1.5 sm:py-2 flex-shrink-0"
            aria-label="Create new campaign"
          >
            <Plus size={14} className="sm:hidden" />
            <Plus size={16} className="hidden sm:block" />
            <span className="hidden xs:inline">New</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
