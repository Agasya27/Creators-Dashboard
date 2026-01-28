import React, { memo, useState, useEffect } from 'react';
import { Eye, Users, Clock, DollarSign, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { AnimatedNumber, AnimatedProgress } from '@/components/ui/animated-progress';

interface MetricCardProps {
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  growthRate: string;
  icon: string;
}

const iconMap: Record<string, React.ReactNode> = {
  eye: <Eye size={16} className="text-muted-foreground" />,
  users: <Users size={16} className="text-muted-foreground" />,
  clock: <Clock size={16} className="text-muted-foreground" />,
  dollar: <DollarSign size={16} className="text-muted-foreground" />,
};

// Parse value string to extract numeric part and formatting
const parseValue = (value: string) => {
  const match = value.match(/^([^\d]*)(\d+\.?\d*)([^\d]*)$/);
  if (match) {
    return {
      prefix: match[1] || '',
      number: parseFloat(match[2]) || 0,
      suffix: match[3] || '',
      decimals: match[2].includes('.') ? (match[2].split('.')[1]?.length || 0) : 0,
    };
  }
  return { prefix: '', number: 0, suffix: '', decimals: 0 };
};

const MetricCard: React.FC<MetricCardProps> = memo(({
  label,
  value,
  change,
  changeType,
  growthRate,
  icon,
}) => {
  const changeColorClass = 
    changeType === 'positive' ? 'text-success' : 
    changeType === 'negative' ? 'text-destructive' : 
    'text-muted-foreground';

  const growthValue = parseFloat(growthRate);
  const growthColorClass = growthValue > 0 ? 'bg-success' : growthValue < 0 ? 'bg-destructive' : 'bg-muted';
  const progressValue = Math.min(Math.abs(growthValue) * 20, 100);

  const parsed = parseValue(value);

  return (
    <article className="metric-card card-hover cursor-pointer" aria-label={`${label}: ${value}`}>
      <div className="flex items-start justify-between mb-2 sm:mb-3">
        <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</span>
        <div className="p-1.5 sm:p-2 rounded-md bg-background border border-border flex-shrink-0">
          {iconMap[icon] || <Info size={16} className="text-muted-foreground" />}
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-xl sm:text-2xl font-semibold text-foreground">
          <AnimatedNumber 
            value={parsed.number} 
            prefix={parsed.prefix} 
            suffix={parsed.suffix}
            decimals={parsed.decimals}
            duration={1200}
          />
        </span>
        <span className={`text-[10px] sm:text-xs font-medium ${changeColorClass}`}>{change}</span>
      </div>

      <div className="text-[10px] sm:text-xs text-muted-foreground mb-2">vs previous period</div>
      
      <div className="flex items-center gap-2">
        <span className={`text-[10px] sm:text-xs font-medium ${changeColorClass}`}>{growthRate}</span>
        <AnimatedProgress 
          value={progressValue} 
          barClassName={growthColorClass}
          className="flex-1 h-1"
          duration={1000}
          delay={200}
        />
      </div>
    </article>
  );
});

MetricCard.displayName = 'MetricCard';

export default MetricCard;
