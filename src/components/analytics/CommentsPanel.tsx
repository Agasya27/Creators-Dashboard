import React, { memo } from 'react';
import { comments } from '@/data/mockData';
import { ThumbsUp, Heart, Filter } from 'lucide-react';

const CommentsPanel: React.FC = memo(() => {
  return (
    <div className="bg-card rounded-md p-4 border border-border card-hover">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground">Latest comments</h3>
        <button className="text-muted-foreground hover:text-foreground p-1.5 rounded-md icon-btn" aria-label="Filter comments">
          <Filter size={14} />
        </button>
      </div>

      <div className="space-y-3">
        {comments.map((comment) => (
          <article key={comment.id} className="group p-2 -mx-2 rounded-md table-row-hover">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground shrink-0">
                {comment.avatar}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-xs text-foreground">{comment.author}</span>
                  <span className="text-xs text-muted-foreground">{comment.timeAgo}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {comment.content}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                    <ThumbsUp size={12} />
                    <span>Reply</span>
                  </button>
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                    <Heart size={12} className={comment.likes > 0 ? 'fill-destructive text-destructive' : ''} />
                    <span>{comment.likes > 0 ? comment.likes : 'Like'}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button className="w-full text-center text-xs text-muted-foreground hover:text-foreground mt-3 pt-3 border-t border-border">
        View all comments
      </button>
    </div>
  );
});

CommentsPanel.displayName = 'CommentsPanel';

export default CommentsPanel;
