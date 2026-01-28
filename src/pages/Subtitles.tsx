import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { Globe, Check, Clock, Eye, Edit, ChevronDown, Search } from 'lucide-react';
import { AnimatedNumber, AnimatedProgress } from '@/components/ui/animated-progress';

interface SubtitleTrack {
  id: string;
  videoTitle: string;
  language: string;
  languageCode: string;
  status: 'completed' | 'in_progress' | 'pending';
  progress: number;
  lastUpdated: string;
}

const subtitlesData: SubtitleTrack[] = [
  {
    id: '1',
    videoTitle: 'HOW TO DESIGN IN 2024: THE ULTIMATE CREATOR GUIDE',
    language: 'English',
    languageCode: 'EN',
    status: 'completed',
    progress: 100,
    lastUpdated: '2 days ago',
  },
  {
    id: '2',
    videoTitle: 'HOW TO DESIGN IN 2024: THE ULTIMATE CREATOR GUIDE',
    language: 'Hindi',
    languageCode: 'HI',
    status: 'completed',
    progress: 100,
    lastUpdated: '3 days ago',
  },
  {
    id: '3',
    videoTitle: 'HOW TO DESIGN IN 2024: THE ULTIMATE CREATOR GUIDE',
    language: 'Spanish',
    languageCode: 'ES',
    status: 'in_progress',
    progress: 65,
    lastUpdated: '1 day ago',
  },
  {
    id: '4',
    videoTitle: 'MY PRODUCTIVE MORNING ROUTINE AS A CREATOR',
    language: 'English',
    languageCode: 'EN',
    status: 'completed',
    progress: 100,
    lastUpdated: '1 week ago',
  },
  {
    id: '5',
    videoTitle: 'MY PRODUCTIVE MORNING ROUTINE AS A CREATOR',
    language: 'Hindi',
    languageCode: 'HI',
    status: 'in_progress',
    progress: 40,
    lastUpdated: '5 hours ago',
  },
  {
    id: '6',
    videoTitle: 'FIGMA VS SKETCH: THE ULTIMATE TOOL SHOWDOWN',
    language: 'English',
    languageCode: 'EN',
    status: 'completed',
    progress: 100,
    lastUpdated: '2 weeks ago',
  },
  {
    id: '7',
    videoTitle: 'REACT TUTORIAL 2024: COMPLETE BEGINNER GUIDE',
    language: 'English',
    languageCode: 'EN',
    status: 'pending',
    progress: 0,
    lastUpdated: 'Not started',
  },
  {
    id: '8',
    videoTitle: 'TAILWIND CSS ADVANCED TECHNIQUES',
    language: 'English',
    languageCode: 'EN',
    status: 'completed',
    progress: 100,
    lastUpdated: '4 days ago',
  },
];

type FilterType = 'all' | 'completed' | 'in_progress';

const Subtitles: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubtitles = subtitlesData.filter((subtitle) => {
    if (filter === 'completed' && subtitle.status !== 'completed') return false;
    if (filter === 'in_progress' && subtitle.status !== 'in_progress') return false;
    if (searchQuery && !subtitle.videoTitle.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !subtitle.language.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusBadge = (status: SubtitleTrack['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="badge-success flex items-center gap-1">
            <Check size={12} />
            Completed
          </span>
        );
      case 'in_progress':
        return (
          <span className="badge-warning flex items-center gap-1">
            <Clock size={12} />
            In Progress
          </span>
        );
      case 'pending':
        return (
          <span className="badge-draft flex items-center gap-1">
            <Clock size={12} />
            Pending
          </span>
        );
    }
  };

  return (
    <MainLayout>
      <header className="px-4 sm:px-6 py-4 border-b border-border bg-background">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-foreground">Subtitles</h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Manage captions and translations</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-9 w-full sm:w-64"
              />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <nav className="flex gap-1 mt-4 overflow-x-auto pb-1 -mb-1" role="tablist">
          {[
            { id: 'all', label: 'All Subtitles' },
            { id: 'completed', label: 'Completed' },
            { id: 'in_progress', label: 'In Progress' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as FilterType)}
              className={`tab-item whitespace-nowrap ${filter === tab.id ? 'active' : ''}`}
              role="tab"
              aria-selected={filter === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="p-4 sm:p-6 animate-fade-in">
        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-card border border-border rounded-md p-3 sm:p-4 card-hover">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-success/15 flex items-center justify-center">
                <Check size={16} className="text-success sm:hidden" />
                <Check size={20} className="text-success hidden sm:block" />
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-semibold text-foreground">
                  <AnimatedNumber value={5} />
                </p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Completed</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-md p-3 sm:p-4 card-hover">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-warning/15 flex items-center justify-center">
                <Clock size={16} className="text-warning sm:hidden" />
                <Clock size={20} className="text-warning hidden sm:block" />
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-semibold text-foreground">
                  <AnimatedNumber value={2} />
                </p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-md p-3 sm:p-4 card-hover">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-primary/15 flex items-center justify-center">
                <Globe size={16} className="text-primary sm:hidden" />
                <Globe size={20} className="text-primary hidden sm:block" />
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-semibold text-foreground">
                  <AnimatedNumber value={4} />
                </p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Languages</p>
              </div>
            </div>
          </div>
        </div>

        {/* Subtitles List */}
        <div className="bg-card border border-border rounded-md overflow-hidden">
          {/* Mobile Card View */}
          <div className="block md:hidden divide-y divide-border">
            {filteredSubtitles.map((subtitle) => (
              <div key={subtitle.id} className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="text-sm text-foreground font-medium line-clamp-2 flex-1">
                    {subtitle.videoTitle}
                  </p>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded transition-smooth">
                      <Eye size={14} />
                    </button>
                    <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded transition-smooth">
                      <Edit size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-5 h-5 rounded bg-muted flex items-center justify-center text-[10px] font-medium text-muted-foreground">
                    {subtitle.languageCode}
                  </span>
                  <span className="text-xs text-foreground">{subtitle.language}</span>
                  {getStatusBadge(subtitle.status)}
                </div>
                <div className="flex items-center gap-2">
                  <AnimatedProgress 
                    value={subtitle.progress} 
                    className="flex-1 h-1.5"
                    barClassName={
                      subtitle.status === 'completed'
                        ? 'bg-success'
                        : subtitle.status === 'in_progress'
                        ? 'bg-warning'
                        : 'bg-muted-foreground'
                    }
                    duration={800}
                    delay={parseInt(subtitle.id) * 100}
                  />
                  <span className="text-xs text-muted-foreground">
                    <AnimatedNumber value={subtitle.progress} suffix="%" duration={800} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Video</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Language</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Progress</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden lg:table-cell">Updated</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubtitles.map((subtitle) => (
                  <tr
                    key={subtitle.id}
                    className="border-b border-border last:border-b-0 transition-smooth hover:bg-accent/30"
                  >
                    <td className="px-4 py-3">
                      <p className="text-sm text-foreground font-medium truncate max-w-xs">
                        {subtitle.videoTitle}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                          {subtitle.languageCode}
                        </span>
                        <span className="text-sm text-foreground">{subtitle.language}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(subtitle.status)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <AnimatedProgress 
                          value={subtitle.progress} 
                          className="w-24 h-1.5"
                          barClassName={
                            subtitle.status === 'completed'
                              ? 'bg-success'
                              : subtitle.status === 'in_progress'
                              ? 'bg-warning'
                              : 'bg-muted-foreground'
                          }
                          duration={800}
                          delay={parseInt(subtitle.id) * 100}
                        />
                        <span className="text-xs text-muted-foreground">
                          <AnimatedNumber value={subtitle.progress} suffix="%" duration={800} />
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground">{subtitle.lastUpdated}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded transition-smooth">
                          <Eye size={16} />
                        </button>
                        <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded transition-smooth">
                          <Edit size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredSubtitles.length === 0 && (
          <div className="text-center py-12">
            <Globe size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No subtitles found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Subtitles;
