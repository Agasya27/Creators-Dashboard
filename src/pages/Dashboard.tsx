import React, { useState, useMemo, useCallback } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Header from '@/components/layout/Header';
import MetricCard from '@/components/dashboard/MetricCard';
import VideoCard from '@/components/dashboard/VideoCard';
import UploadModal from '@/components/upload/UploadModal';
import { metrics, videos } from '@/data/mockData';
import { ChevronDown, ChevronRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [dateRange, setDateRange] = useState('Last 28 Days');
  const [searchQuery, setSearchQuery] = useState('');

  const handleNewCampaign = useCallback(() => {
    setIsUploadModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsUploadModalOpen(false);
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const filteredVideos = useMemo(() => {
    const baseVideos = videos.slice(0, 4);
    if (!searchQuery.trim()) return baseVideos;
    
    const query = searchQuery.toLowerCase();
    return videos.filter(video => 
      video.title.toLowerCase().includes(query) ||
      video.status.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <MainLayout>
      <Header 
        title="Overview" 
        onNewCampaign={handleNewCampaign}
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />

      <div className="p-3 sm:p-4 md:p-5 space-y-4 sm:space-y-5 md:space-y-6">
        {/* Core Growth Metrics Section */}
        <section aria-labelledby="metrics-heading">
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 mb-3">
            <div>
              <h2 id="metrics-heading" className="text-sm font-medium text-foreground">
                Core Growth Metrics
              </h2>
              <p className="text-xs text-muted-foreground">
                Last 28 days
              </p>
            </div>
            <button 
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 border border-border rounded-md text-xs text-foreground hover:bg-accent self-start xs:self-auto"
              aria-label="Select date range"
            >
              {dateRange}
              <ChevronDown size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </div>
        </section>

        {/* Content Performance Grid Section */}
        <section aria-labelledby="content-heading">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 id="content-heading" className="text-sm font-medium text-foreground">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Content Performance'}
              </h2>
              <p className="text-xs text-muted-foreground">
                {searchQuery 
                  ? `${filteredVideos.length} video${filteredVideos.length !== 1 ? 's' : ''} found`
                  : 'Latest published videos'
                }
              </p>
            </div>
            {!searchQuery && (
              <button className="flex items-center gap-1 text-primary text-xs font-medium hover:underline">
                See all
                <ChevronRight size={14} />
              </button>
            )}
          </div>

          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12 bg-card border border-border rounded-md">
              <p className="text-muted-foreground text-sm">No videos found matching "{searchQuery}"</p>
              <p className="text-xs text-muted-foreground mt-1">Try a different search term</p>
            </div>
          )}
        </section>
      </div>

      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={handleCloseModal} 
      />
    </MainLayout>
  );
};

export default Dashboard;
