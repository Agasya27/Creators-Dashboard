import React, { useMemo, memo } from 'react';
import { chartData } from '@/data/mockData';
import { AnimatedNumber } from '@/components/ui/animated-progress';

const AnalyticsChart: React.FC = memo(() => {
  const { points, maxValue } = useMemo(() => {
    const max = Math.max(...chartData.map(d => d.views));
    const width = 100;
    const height = 60;
    
    const pts = chartData.map((d, i) => {
      const x = (i / (chartData.length - 1)) * width;
      const y = height - (d.views / max) * height;
      return `${x},${y}`;
    }).join(' ');

    return { points: pts, maxValue: max };
  }, []);

  const areaPath = useMemo(() => {
    const width = 100;
    const height = 60;
    const max = Math.max(...chartData.map(d => d.views));
    
    let path = `M0,${height} `;
    chartData.forEach((d, i) => {
      const x = (i / (chartData.length - 1)) * width;
      const y = height - (d.views / max) * height;
      path += `L${x},${y} `;
    });
    path += `L${width},${height} Z`;
    
    return path;
  }, []);

  return (
    <div className="bg-card rounded-md p-4 border border-border card-hover">
      {/* Chart Header */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-foreground mb-3">
          Your channel got 234,098 views in the last 28 days
        </h3>
        <div className="flex gap-6">
          <div>
            <span className="text-xs text-muted-foreground">Views</span>
            <div className="flex items-baseline gap-1.5">
              <AnimatedNumber value={234.1} suffix="K" decimals={1} className="text-xl font-semibold text-foreground" />
            </div>
            <span className="text-xs text-success">↑ 12%</span>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Watch time (hrs)</span>
            <div className="flex items-baseline gap-1.5">
              <AnimatedNumber value={12.4} suffix="K" decimals={1} className="text-xl font-semibold text-foreground" />
            </div>
            <span className="text-xs text-success">↑ 8%</span>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Subscribers</span>
            <div className="flex items-baseline gap-1.5">
              <AnimatedNumber value={3.2} prefix="+" suffix="K" decimals={1} className="text-xl font-semibold text-foreground" />
            </div>
            <span className="text-xs text-muted-foreground">— 0%</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-40" role="img" aria-label="Views over time chart">
        <svg 
          viewBox="0 0 100 60" 
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          {/* Grid lines */}
          {[0, 20, 40, 60].map((y) => (
            <line 
              key={y}
              x1="0" 
              y1={y} 
              x2="100" 
              y2={y} 
              stroke="hsl(var(--border))"
              strokeWidth="0.3"
            />
          ))}
          
          {/* Area */}
          <path 
            d={areaPath}
            fill="url(#chartGradient)"
            className="animate-area"
          />
          
          {/* Line */}
          <polyline 
            points={points}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-line"
          />

          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2 text-[11px] text-muted-foreground">
        <span>Aug 1</span>
        <span>Aug 8</span>
        <span>Aug 15</span>
        <span>Aug 22</span>
        <span>Aug 29</span>
      </div>
    </div>
  );
});

AnalyticsChart.displayName = 'AnalyticsChart';

export default AnalyticsChart;
