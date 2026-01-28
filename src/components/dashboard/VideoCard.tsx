import React, { memo } from 'react';
import { Video } from '@/data/mockData';

interface VideoCardProps {
  video: Video;
  onClick?: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = memo(({ video, onClick }) => {
  const handleClick = () => onClick?.(video);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.(video);
    }
  };

  return (
    <article 
      className="video-card card-hover cursor-pointer"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Video: ${video.title}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
          loading="lazy"
        />
        
        {/* Duration Badge */}
        <span className="absolute bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 px-1 py-0.5 bg-black/75 text-white text-[10px] sm:text-[11px] font-medium rounded-sm">
          {video.duration}
        </span>

        {/* Draft Badge */}
        {video.status === 'draft' && (
          <span className="absolute top-1 left-1 sm:top-1.5 sm:left-1.5 px-1 sm:px-1.5 py-0.5 bg-muted/90 text-muted-foreground text-[9px] sm:text-[10px] font-medium rounded-sm uppercase">
            Draft
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-2 sm:p-3">
        <h3 className="font-medium text-xs sm:text-sm text-foreground line-clamp-2 mb-1.5 sm:mb-2">
          {video.title}
        </h3>

        <div className="flex gap-3 sm:gap-5 text-[10px] sm:text-xs">
          <div>
            <span className="text-muted-foreground block mb-0.5">Views</span>
            <span className="font-medium text-foreground">{formatViews(video.views)}</span>
          </div>
          <div>
            <span className="text-muted-foreground block mb-0.5">Avg. watch</span>
            <span className="font-medium text-foreground">{video.avgWatchTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
});

function formatViews(views: number): string {
  if (views >= 1000) {
    return (views / 1000).toFixed(1) + 'K';
  }
  return views.toString();
}

VideoCard.displayName = 'VideoCard';

export default VideoCard;
