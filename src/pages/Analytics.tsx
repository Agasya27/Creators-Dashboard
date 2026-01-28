import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import AnalyticsChart from '@/components/analytics/AnalyticsChart';
import RealtimePanel from '@/components/analytics/RealtimePanel';
import TopContentList from '@/components/analytics/TopContentList';
import CommentsPanel from '@/components/analytics/CommentsPanel';
import ContentAnalytics from '@/components/analytics/ContentAnalytics';
import AudienceAnalytics from '@/components/analytics/AudienceAnalytics';
import RevenueAnalytics from '@/components/analytics/RevenueAnalytics';
import { Calendar, SlidersHorizontal, ChevronDown } from 'lucide-react';

type TabOption = 'overview' | 'content' | 'audience' | 'revenue';

const Analytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabOption>('overview');
  const [dateRange] = useState('Last 28 days');

  const tabs: { id: TabOption; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'content', label: 'Content' },
    { id: 'audience', label: 'Audience' },
    { id: 'revenue', label: 'Revenue' },
  ];

  return (
    <MainLayout>
      {/* Analytics Header */}
      <header className="px-4 sm:px-6 py-4 border-b border-border bg-background">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
          <h1 className="text-lg sm:text-xl font-semibold text-foreground">Channel Analytics</h1>
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-card border border-border rounded-lg text-xs sm:text-sm text-foreground hover:bg-accent transition-colors flex-1 sm:flex-initial justify-center"
              aria-label="Select date range"
            >
              <Calendar size={16} />
              <span className="truncate">{dateRange}</span>
              <ChevronDown size={16} className="flex-shrink-0" />
            </button>
            <button 
              className="p-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors flex-shrink-0"
              aria-label="Advanced filters"
            >
              <SlidersHorizontal size={18} className="text-foreground" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <nav className="flex gap-1 mt-4 overflow-x-auto pb-1 -mb-1" role="tablist" aria-label="Analytics sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-item whitespace-nowrap ${activeTab === tab.id ? 'active' : ''}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <div className="p-4 sm:p-6 animate-fade-in">
        {activeTab === 'overview' && (
          <div 
            id="overview-panel" 
            role="tabpanel" 
            aria-labelledby="overview-tab"
            className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {/* Main Chart Area */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              <AnalyticsChart />
              <TopContentList />
            </div>

            {/* Right Sidebar */}
            <div className="space-y-4 sm:space-y-6">
              <RealtimePanel />
              <CommentsPanel />
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div id="content-panel" role="tabpanel" aria-labelledby="content-tab">
            <ContentAnalytics />
          </div>
        )}

        {activeTab === 'audience' && (
          <div id="audience-panel" role="tabpanel" aria-labelledby="audience-tab">
            <AudienceAnalytics />
          </div>
        )}

        {activeTab === 'revenue' && (
          <div id="revenue-panel" role="tabpanel" aria-labelledby="revenue-tab">
            <RevenueAnalytics />
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Analytics;
