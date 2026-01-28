import React, { memo } from 'react';
import { topContent } from '@/data/mockData';
import { TrendingUp, TrendingDown, Clock, Eye, ThumbsUp, Share2 } from 'lucide-react';
import { AnimatedNumber } from '@/components/ui/animated-progress';

const ContentAnalytics: React.FC = memo(() => {
  const contentMetrics = [
    { label: 'Total Videos', value: 156, suffix: '', decimals: 0, change: '+3', positive: true },
    { label: 'Avg. Views/Video', value: 4.8, suffix: 'K', decimals: 1, change: '+12%', positive: true },
    { label: 'Avg. Watch Time', value: '5:24', suffix: '', decimals: 0, change: '-2%', positive: false },
    { label: 'Engagement Rate', value: 8.2, suffix: '%', decimals: 1, change: '+0.5%', positive: true },
  ];

  const videoPerformance = [
    { 
      id: '1',
      title: 'HOW TO DESIGN IN 2024: THE ULTIMATE CREATOR GUIDE',
      thumbnail: topContent[0].thumbnail,
      views: '12.5K',
      watchTime: '6:12',
      likes: '1.2K',
      shares: '234',
      ctr: '8.4%',
      status: 'trending' as const
    },
    { 
      id: '2',
      title: 'TAILWIND CSS ADVANCED TECHNIQUES',
      thumbnail: topContent[1].thumbnail,
      views: '8.2K',
      watchTime: '5:45',
      likes: '890',
      shares: '156',
      ctr: '6.2%',
      status: 'stable' as const
    },
    { 
      id: '3',
      title: 'REACT TUTORIAL 2024: COMPLETE BEGINNER GUIDE',
      thumbnail: topContent[2].thumbnail,
      views: '5.9K',
      watchTime: '8:30',
      likes: '654',
      shares: '89',
      ctr: '5.1%',
      status: 'declining' as const
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Content Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {contentMetrics.map((metric) => (
          <div key={metric.label} className="bg-card rounded-md p-4 border border-border card-hover">
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {typeof metric.value === 'number' ? (
                <AnimatedNumber value={metric.value} suffix={metric.suffix} decimals={metric.decimals} />
              ) : (
                metric.value
              )}
            </p>
            <div className={`flex items-center gap-1 mt-1 text-xs ${metric.positive ? 'text-success' : 'text-destructive'}`}>
              {metric.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {metric.change}
            </div>
          </div>
        ))}
      </div>

      {/* Video Performance Table */}
      <div className="bg-card rounded-md border border-border">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium text-foreground">Video Performance</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Last 28 days</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="text-left p-3 font-medium">Video</th>
                <th className="text-right p-3 font-medium">
                  <div className="flex items-center justify-end gap-1">
                    <Eye size={12} /> Views
                  </div>
                </th>
                <th className="text-right p-3 font-medium">
                  <div className="flex items-center justify-end gap-1">
                    <Clock size={12} /> Avg. Watch
                  </div>
                </th>
                <th className="text-right p-3 font-medium">
                  <div className="flex items-center justify-end gap-1">
                    <ThumbsUp size={12} /> Likes
                  </div>
                </th>
                <th className="text-right p-3 font-medium">
                  <div className="flex items-center justify-end gap-1">
                    <Share2 size={12} /> Shares
                  </div>
                </th>
                <th className="text-right p-3 font-medium">CTR</th>
                <th className="text-right p-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {videoPerformance.map((video) => (
                <tr key={video.id} className="border-b border-border last:border-b-0 hover:bg-accent/50 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img 
                        src={video.thumbnail} 
                        alt="" 
                        className="w-16 h-9 object-cover rounded-sm"
                      />
                      <span className="text-sm text-foreground font-medium truncate max-w-[200px]">
                        {video.title}
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-right text-sm text-foreground">{video.views}</td>
                  <td className="p-3 text-right text-sm text-foreground">{video.watchTime}</td>
                  <td className="p-3 text-right text-sm text-foreground">{video.likes}</td>
                  <td className="p-3 text-right text-sm text-foreground">{video.shares}</td>
                  <td className="p-3 text-right text-sm text-foreground">{video.ctr}</td>
                  <td className="p-3 text-right">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                      video.status === 'trending' 
                        ? 'bg-success/10 text-success' 
                        : video.status === 'stable'
                        ? 'bg-muted text-muted-foreground'
                        : 'bg-destructive/10 text-destructive'
                    }`}>
                      {video.status === 'trending' && <TrendingUp size={10} />}
                      {video.status === 'declining' && <TrendingDown size={10} />}
                      {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});

ContentAnalytics.displayName = 'ContentAnalytics';

export default ContentAnalytics;
