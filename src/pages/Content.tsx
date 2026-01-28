import React, { useState, useMemo, useCallback } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Header from '@/components/layout/Header';
import { videos, Video } from '@/data/mockData';
import { Search, Filter, ChevronDown, MoreVertical, Eye, Clock } from 'lucide-react';

type SortOption = 'date' | 'views';
type FilterOption = 'all' | 'published' | 'draft';

const Content: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, []);

  const filteredVideos = useMemo(() => {
    let result = [...videos];

    // Filter by search query
    if (searchQuery) {
      result = result.filter(video => 
        video.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (filterBy !== 'all') {
      result = result.filter(video => video.status === filterBy);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'views') {
        return b.views - a.views;
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });

    return result;
  }, [searchQuery, sortBy, filterBy]);

  return (
    <MainLayout>
      <Header title="Content" subtitle="Manage your videos" showSearch={false} />

      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 animate-fade-in">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="search"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="input-field pl-10 w-full"
              aria-label="Search videos"
            />
          </div>

          <div className="flex gap-2 sm:gap-4">
            {/* Sort Dropdown */}
            <div className="relative flex-1 sm:flex-initial">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors w-full sm:w-auto"
                aria-label="Sort by"
                aria-expanded={showSortDropdown}
              >
                <span className="truncate">Sort: {sortBy === 'date' ? 'Date' : 'Views'}</span>
                <ChevronDown size={16} className="flex-shrink-0" />
              </button>
              {showSortDropdown && (
                <div className="absolute top-full mt-1 right-0 left-0 sm:left-auto w-full sm:w-40 bg-card border border-border rounded-lg shadow-lg z-10">
                  <button
                    onClick={() => { setSortBy('date'); setShowSortDropdown(false); }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-accent transition-colors ${sortBy === 'date' ? 'text-primary' : 'text-foreground'}`}
                  >
                    Date
                  </button>
                  <button
                    onClick={() => { setSortBy('views'); setShowSortDropdown(false); }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-accent transition-colors ${sortBy === 'views' ? 'text-primary' : 'text-foreground'}`}
                  >
                    Views
                  </button>
                </div>
              )}
            </div>

            {/* Filter Dropdown */}
            <div className="relative flex-1 sm:flex-initial">
              <button
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors w-full sm:w-auto"
                aria-label="Filter by status"
                aria-expanded={showFilterDropdown}
              >
                <Filter size={16} className="flex-shrink-0" />
                <span className="truncate">{filterBy === 'all' ? 'All' : filterBy === 'published' ? 'Published' : 'Draft'}</span>
                <ChevronDown size={16} className="flex-shrink-0" />
              </button>
              {showFilterDropdown && (
                <div className="absolute top-full mt-1 right-0 left-0 sm:left-auto w-full sm:w-40 bg-card border border-border rounded-lg shadow-lg z-10">
                  {(['all', 'published', 'draft'] as FilterOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => { setFilterBy(option); setShowFilterDropdown(false); }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-accent transition-colors capitalize ${filterBy === option ? 'text-primary' : 'text-foreground'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Video List - Card view on mobile, Table on larger screens */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {/* Mobile Card View */}
          <div className="block md:hidden divide-y divide-border">
            {filteredVideos.map((video) => (
              <div key={video.id} className="p-4 hover:bg-accent/50 transition-colors">
                <div className="flex gap-3">
                  <div className="relative w-24 aspect-video rounded overflow-hidden bg-muted shrink-0">
                    <img 
                      src={video.thumbnail} 
                      alt="" 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/80 text-white text-[10px] rounded">
                      {video.duration}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-foreground line-clamp-2">
                      {video.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className={video.status === 'published' ? 'badge-success' : 'badge-draft'}>
                        {video.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Eye size={12} /> {formatNumber(video.views)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{video.publishedAt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full" role="grid" aria-label="Video list">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Video
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Views
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                    Avg. Watch
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Date
                  </th>
                  <th className="w-12"></th>
                </tr>
              </thead>
              <tbody>
                {filteredVideos.map((video) => (
                  <tr 
                    key={video.id} 
                    className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
                    role="row"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-24 aspect-video rounded overflow-hidden bg-muted shrink-0">
                          <img 
                            src={video.thumbnail} 
                            alt="" 
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/80 text-white text-[10px] rounded">
                            {video.duration}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-medium text-sm text-foreground truncate max-w-xs">
                            {video.title}
                          </h3>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={video.status === 'published' ? 'badge-success' : 'badge-draft'}>
                        {video.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 text-sm text-foreground">
                        <Eye size={14} className="text-muted-foreground" />
                        {formatNumber(video.views)}
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-sm text-foreground">
                        <Clock size={14} className="text-muted-foreground" />
                        {video.avgWatchTime}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">
                      {video.publishedAt}
                    </td>
                    <td className="px-4 py-4">
                      <button 
                        className="p-2 hover:bg-accent rounded-lg transition-colors"
                        aria-label="More options"
                      >
                        <MoreVertical size={16} className="text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No videos found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export default Content;
