import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { ThumbsUp, ThumbsDown, MessageSquare, Heart, MoreHorizontal, Filter, Search } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timeAgo: string;
  likes: number;
  videoTitle: string;
  isHearted: boolean;
  replies: number;
}

const commentsData: Comment[] = [
  {
    id: '1',
    author: 'Sarah Jenkins',
    avatar: 'SJ',
    content: "This was incredibly helpful! I've been struggling with grid layouts for weeks. Could you do a video on CSS animations next?",
    timeAgo: '2 hours ago',
    likes: 24,
    videoTitle: 'HOW TO DESIGN IN 2024',
    isHearted: true,
    replies: 3,
  },
  {
    id: '2',
    author: 'DevMike',
    avatar: 'DM',
    content: 'Great tutorial as always. What VS Code theme are you using in this video? The colors look really clean.',
    timeAgo: '5 hours ago',
    likes: 12,
    videoTitle: 'MY PRODUCTIVE MORNING ROUTINE',
    isHearted: false,
    replies: 1,
  },
  {
    id: '3',
    author: 'CodeNewbie2024',
    avatar: 'CN',
    content: "Finally someone explains this properly! I've watched 10 other videos and none of them made sense until now.",
    timeAgo: '1 day ago',
    likes: 89,
    videoTitle: 'REACT TUTORIAL 2024',
    isHearted: true,
    replies: 5,
  },
  {
    id: '4',
    author: 'TechEnthusiast',
    avatar: 'TE',
    content: 'Can you make a follow-up video on advanced state management? Redux vs Zustand comparison would be amazing!',
    timeAgo: '2 days ago',
    likes: 45,
    videoTitle: 'REACT TUTORIAL 2024',
    isHearted: false,
    replies: 2,
  },
  {
    id: '5',
    author: 'DesignPro',
    avatar: 'DP',
    content: 'The color theory section was pure gold. Subscribed immediately after watching this!',
    timeAgo: '3 days ago',
    likes: 67,
    videoTitle: 'FIGMA VS SKETCH',
    isHearted: true,
    replies: 0,
  },
  {
    id: '6',
    author: 'WebDevJunior',
    avatar: 'WJ',
    content: "Question: at 5:32 you mention using flexbox - wouldn't grid be better for that layout?",
    timeAgo: '4 days ago',
    likes: 8,
    videoTitle: 'TAILWIND CSS ADVANCED',
    isHearted: false,
    replies: 4,
  },
];

type FilterType = 'all' | 'unanswered' | 'hearted';

const Comments: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredComments = commentsData.filter((comment) => {
    if (filter === 'unanswered' && comment.replies > 0) return false;
    if (filter === 'hearted' && !comment.isHearted) return false;
    if (searchQuery && !comment.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <MainLayout>
      <header className="px-4 sm:px-6 py-4 border-b border-border bg-background">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-foreground">Comments</h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Manage and respond to your audience</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search comments..."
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
            { id: 'all', label: 'All Comments' },
            { id: 'unanswered', label: 'Needs Response' },
            { id: 'hearted', label: 'Hearted' },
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
        <div className="space-y-3">
          {filteredComments.map((comment) => (
            <article
              key={comment.id}
              className="bg-card border border-border rounded-md p-3 sm:p-4 card-hover"
            >
              <div className="flex gap-3 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-muted flex items-center justify-center text-xs sm:text-sm font-medium text-muted-foreground shrink-0">
                  {comment.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start sm:items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                      <span className="font-medium text-sm text-foreground">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{comment.timeAgo}</span>
                      {comment.isHearted && (
                        <Heart size={14} className="fill-destructive text-destructive" />
                      )}
                    </div>
                    <button className="p-1.5 rounded-md icon-btn flex-shrink-0">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>

                  <p className="text-xs text-muted-foreground mt-0.5">
                    on <span className="text-foreground line-clamp-1">{comment.videoTitle}</span>
                  </p>

                  <p className="text-sm text-foreground mt-2 leading-relaxed">
                    {comment.content}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3">
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-smooth px-2 py-1 -mx-2 rounded-md hover:bg-accent">
                      <ThumbsUp size={14} />
                      <span>{comment.likes}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-smooth px-2 py-1 rounded-md hover:bg-accent">
                      <ThumbsDown size={14} />
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-smooth px-2 py-1 rounded-md hover:bg-accent">
                      <Heart size={14} />
                      <span className="hidden xs:inline">Heart</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-smooth px-2 py-1 rounded-md hover:bg-accent">
                      <MessageSquare size={14} />
                      <span className="hidden xs:inline">Reply</span>{comment.replies > 0 ? ` (${comment.replies})` : ''}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredComments.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No comments found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Comments;
