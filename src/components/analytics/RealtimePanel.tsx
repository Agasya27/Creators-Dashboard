import React, { memo, useMemo } from 'react';
import { realtimeStats } from '@/data/mockData';

const RealtimePanel: React.FC = memo(() => {
  // Fake mini bar chart data
  const bars = useMemo(() => {
    return Array.from({ length: 20 }, () => Math.random() * 100);
  }, []);

  return (
    <div className="bg-card rounded-md p-4 border border-border card-hover">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-sm font-medium text-foreground">Realtime</h3>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          <span className="text-[11px] text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="text-2xl font-semibold text-foreground mb-0.5">
        {realtimeStats.subscribers.toLocaleString()}
      </div>
      <p className="text-xs text-muted-foreground mb-3">Subscribers</p>
      
      <button className="text-primary text-xs hover:underline mb-4">
        See live count
      </button>

      <div className="border-t border-border pt-3">
        <div className="text-xl font-semibold text-foreground mb-0.5">
          {realtimeStats.viewsLast48h.toLocaleString()}
        </div>
        <p className="text-xs text-muted-foreground mb-3">Views · Last 48 hours</p>

        {/* Mini bar chart */}
        <div className="flex items-end gap-px h-10" role="img" aria-label="Views trend">
          {bars.map((height, i) => (
            <div
              key={i}
              className="flex-1 bg-primary/30 rounded-sm animate-bar-stagger"
              style={{ 
                height: `${height}%`,
                animationDelay: `${i * 30}ms`
              }}
            />
          ))}
        </div>
      </div>

      <button className="text-primary text-xs hover:underline mt-3">
        See more
      </button>
    </div>
  );
});

RealtimePanel.displayName = 'RealtimePanel';

export default RealtimePanel;
