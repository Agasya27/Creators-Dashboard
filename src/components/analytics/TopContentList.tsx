import React, { memo } from 'react';
import { topContent } from '@/data/mockData';

const TopContentList: React.FC = memo(() => {
  return (
    <div className="bg-card rounded-md p-4 border border-border card-hover">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground">Your top content</h3>
        <button className="text-primary text-xs hover:underline btn-hover">See all</button>
      </div>

      <div className="space-y-3">
        {topContent.map((video) => (
          <article 
            key={video.id} 
            className="flex gap-3 group cursor-pointer p-2 -mx-2 rounded-md table-row-hover"
            role="button"
            tabIndex={0}
            aria-label={`Video: ${video.title}`}
          >
            <div className="relative w-24 shrink-0 aspect-video rounded-sm overflow-hidden bg-muted">
              <img 
                src={video.thumbnail} 
                alt="" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-0.5 right-0.5 px-1 py-0.5 bg-black/75 text-white text-[10px] rounded-sm">
                {video.duration}
              </span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-xs text-foreground group-hover:text-primary truncate">
                {video.title}
              </h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">{video.publishedAt}</p>
              <div className="flex gap-4 mt-1.5 text-xs">
                <div>
                  <span className="font-medium text-foreground">{video.views}</span>
                  <span className="text-muted-foreground ml-1">views</span>
                </div>
                <div>
                  <span className="font-medium text-foreground">{video.avgDuration}</span>
                  <span className="text-muted-foreground ml-1">avg</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
});

TopContentList.displayName = 'TopContentList';

export default TopContentList;
