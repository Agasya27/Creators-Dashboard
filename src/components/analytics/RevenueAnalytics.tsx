import React, { memo } from 'react';
import { DollarSign, TrendingUp, CreditCard, Wallet } from 'lucide-react';
import { AnimatedProgress, AnimatedNumber } from '@/components/ui/animated-progress';

const RevenueAnalytics: React.FC = memo(() => {
  const revenueMetrics = [
    { label: 'Estimated Revenue', value: 3450, prefix: '$', change: '+12.4%', icon: DollarSign },
    { label: 'RPM', value: 4.82, prefix: '$', decimals: 2, change: '+8.2%', icon: TrendingUp },
    { label: 'CPM', value: 12.40, prefix: '$', decimals: 2, change: '+5.1%', icon: CreditCard },
    { label: 'Playback-based CPM', value: 14.20, prefix: '$', decimals: 2, change: '+3.8%', icon: Wallet },
  ];

  const revenueSources = [
    { source: 'Ads Revenue', amount: '$2,180', percentage: 63 },
    { source: 'Channel Memberships', amount: '$680', percentage: 20 },
    { source: 'Super Chat & Super Thanks', amount: '$390', percentage: 11 },
    { source: 'YouTube Premium', amount: '$200', percentage: 6 },
  ];

  const monthlyRevenue = [
    { month: 'Aug 2023', revenue: '$3,450', views: '234K', rpm: '$4.82' },
    { month: 'Jul 2023', revenue: '$3,120', views: '208K', rpm: '$4.54' },
    { month: 'Jun 2023', revenue: '$2,890', views: '195K', rpm: '$4.32' },
    { month: 'May 2023', revenue: '$2,650', views: '178K', rpm: '$4.18' },
    { month: 'Apr 2023', revenue: '$2,420', views: '162K', rpm: '$4.02' },
  ];

  const topEarningVideos = [
    { title: 'HOW TO DESIGN IN 2024...', revenue: '$420', views: '12.5K' },
    { title: 'TAILWIND CSS ADVANCED...', revenue: '$280', views: '8.2K' },
    { title: 'REACT TUTORIAL 2024...', revenue: '$195', views: '5.9K' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Revenue Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {revenueMetrics.map((metric) => (
          <div key={metric.label} className="bg-card rounded-md p-4 border border-border card-hover">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <metric.icon size={14} />
              <p className="text-xs">{metric.label}</p>
            </div>
            <p className="text-2xl font-semibold text-foreground">
              <AnimatedNumber 
                value={metric.value} 
                prefix={metric.prefix} 
                decimals={metric.decimals || 0}
                duration={1200}
              />
            </p>
            <p className="text-xs text-success mt-1">↑ {metric.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Sources */}
        <div className="bg-card rounded-md p-4 border border-border">
          <h3 className="text-sm font-medium text-foreground mb-4">Revenue Sources</h3>
          <div className="space-y-4">
            {revenueSources.map((source, index) => (
              <div key={source.source}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-foreground">{source.source}</span>
                  <span className="text-sm font-medium text-foreground">{source.amount}</span>
                </div>
                <AnimatedProgress 
                  value={source.percentage} 
                  duration={800}
                  delay={index * 100}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  <AnimatedNumber value={source.percentage} duration={800} />% of total
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Earning Videos */}
        <div className="bg-card rounded-md p-4 border border-border">
          <h3 className="text-sm font-medium text-foreground mb-4">Top Earning Videos</h3>
          <div className="space-y-3">
            {topEarningVideos.map((video, index) => (
              <div key={video.title} className="flex items-center gap-3 p-2 bg-muted/50 rounded-md table-row-hover">
                <span className="text-xs text-muted-foreground w-4">{index + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{video.title}</p>
                  <p className="text-xs text-muted-foreground">{video.views} views</p>
                </div>
                <span className="text-sm font-medium text-success">{video.revenue}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-3 bg-success/10 rounded-md">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Next Payout</span>
              <span className="text-sm font-semibold text-success">
                <AnimatedNumber value={3450} prefix="$" duration={1200} />
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Estimated for Sep 21, 2023</p>
          </div>
        </div>
      </div>

      {/* Monthly Revenue Table */}
      <div className="bg-card rounded-md border border-border">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium text-foreground">Monthly Revenue</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="text-left p-3 font-medium">Month</th>
                <th className="text-right p-3 font-medium">Revenue</th>
                <th className="text-right p-3 font-medium">Views</th>
                <th className="text-right p-3 font-medium">RPM</th>
              </tr>
            </thead>
            <tbody>
              {monthlyRevenue.map((row) => (
                <tr key={row.month} className="border-b border-border last:border-b-0 table-row-hover">
                  <td className="p-3 text-sm text-foreground">{row.month}</td>
                  <td className="p-3 text-right text-sm font-medium text-success">{row.revenue}</td>
                  <td className="p-3 text-right text-sm text-foreground">{row.views}</td>
                  <td className="p-3 text-right text-sm text-foreground">{row.rpm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});

RevenueAnalytics.displayName = 'RevenueAnalytics';

export default RevenueAnalytics;
