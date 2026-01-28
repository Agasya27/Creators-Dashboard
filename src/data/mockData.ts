import thumbnail1 from '@/assets/thumbnail-1.jpg';
import thumbnail2 from '@/assets/thumbnail-2.jpg';
import thumbnail3 from '@/assets/thumbnail-3.jpg';
import thumbnail4 from '@/assets/thumbnail-4.jpg';
import thumbnail5 from '@/assets/thumbnail-5.jpg';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: number;
  avgWatchTime: string;
  status: 'published' | 'draft';
  publishedAt: string;
}

export interface MetricData {
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  growthRate: string;
  icon: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timeAgo: string;
  likes: number;
}

export interface ChartDataPoint {
  date: string;
  views: number;
}

export const videos: Video[] = [
  {
    id: '1',
    title: 'HOW TO DESIGN IN 2024: THE ULTIMATE CREATOR GUIDE',
    thumbnail: thumbnail1,
    duration: '10:24',
    views: 12500,
    avgWatchTime: '6:12',
    status: 'published',
    publishedAt: 'Aug 12, 2023',
  },
  {
    id: '2',
    title: 'MY PRODUCTIVE MORNING ROUTINE AS A CREATOR',
    thumbnail: thumbnail2,
    duration: '15:02',
    views: 8200,
    avgWatchTime: '8:45',
    status: 'published',
    publishedAt: 'Aug 10, 2023',
  },
  {
    id: '3',
    title: 'FIGMA VS SKETCH: THE ULTIMATE TOOL SHOWDOWN',
    thumbnail: thumbnail3,
    duration: '08:45',
    views: 5100,
    avgWatchTime: '4:20',
    status: 'published',
    publishedAt: 'Aug 8, 2023',
  },
  {
    id: '4',
    title: 'REACT TUTORIAL 2024: COMPLETE BEGINNER GUIDE',
    thumbnail: thumbnail4,
    duration: '12:04',
    views: 3200,
    avgWatchTime: '5:30',
    status: 'draft',
    publishedAt: 'Jul 28, 2023',
  },
  {
    id: '5',
    title: 'TAILWIND CSS ADVANCED TECHNIQUES',
    thumbnail: thumbnail5,
    duration: '08:15',
    views: 8200,
    avgWatchTime: '3:10',
    status: 'published',
    publishedAt: 'Aug 15, 2023',
  },
];

export const metrics: MetricData[] = [
  {
    label: 'TOTAL VIEWS',
    value: '2.4M',
    change: '+12.4%',
    changeType: 'positive',
    growthRate: '3.8%',
    icon: 'eye',
  },
  {
    label: 'SUBSCRIBERS',
    value: '45.2K',
    change: '+850',
    changeType: 'positive',
    growthRate: '2.1%',
    icon: 'users',
  },
  {
    label: 'RETENTION (HRS)',
    value: '14.2K',
    change: '+5.2%',
    changeType: 'positive',
    growthRate: '1.4%',
    icon: 'clock',
  },
  {
    label: 'MONETIZATION',
    value: '$3,450',
    change: '+2.1%',
    changeType: 'positive',
    growthRate: '0.9%',
    icon: 'dollar',
  },
];

export const analyticsMetrics = {
  views: { value: '234.1K', change: '12%', changeType: 'positive' as const },
  watchTime: { value: '12.4K', change: '8%', changeType: 'positive' as const },
  subscribers: { value: '+3.2K', change: '0%', changeType: 'neutral' as const },
};

export const realtimeStats = {
  subscribers: 12405,
  viewsLast48h: 4500,
};

export const comments: Comment[] = [
  {
    id: '1',
    author: 'Sarah Jenkins',
    avatar: 'SJ',
    content: "This was incredibly helpful! I've been struggling with grid layouts for weeks. Could you do a vide...",
    timeAgo: '2 hours ago',
    likes: 0,
  },
  {
    id: '2',
    author: 'DevMike',
    avatar: 'DM',
    content: 'Great tutorial as always. What VS Code theme are you using in this video?',
    timeAgo: '5 hours ago',
    likes: 1,
  },
];

export const chartData: ChartDataPoint[] = [
  { date: 'Aug 1', views: 1200 },
  { date: 'Aug 3', views: 1800 },
  { date: 'Aug 5', views: 2100 },
  { date: 'Aug 7', views: 2400 },
  { date: 'Aug 9', views: 3200 },
  { date: 'Aug 11', views: 3800 },
  { date: 'Aug 13', views: 4200 },
  { date: 'Aug 15', views: 5100 },
  { date: 'Aug 17', views: 5800 },
  { date: 'Aug 19', views: 6200 },
  { date: 'Aug 21', views: 6800 },
  { date: 'Aug 23', views: 7200 },
  { date: 'Aug 25', views: 7800 },
  { date: 'Aug 27', views: 8500 },
  { date: 'Aug 29', views: 9200 },
];

export const topContent = [
  {
    id: '1',
    title: 'How to design modern ...',
    thumbnail: thumbnail1,
    duration: '12:04',
    publishedAt: 'Published Aug 12, 2023',
    views: '12.5K',
    avgDuration: '4:32',
  },
  {
    id: '2',
    title: 'Tailwind CSS Advanced ...',
    thumbnail: thumbnail5,
    duration: '08:15',
    publishedAt: 'Published Aug 15, 2023',
    views: '8.2K',
    avgDuration: '3:10',
  },
  {
    id: '3',
    title: 'React 18 Full Course for ...',
    thumbnail: thumbnail4,
    duration: '15:30',
    publishedAt: 'Published Jul 28, 2023',
    views: '5.9K',
    avgDuration: '6:45',
  },
];

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};
