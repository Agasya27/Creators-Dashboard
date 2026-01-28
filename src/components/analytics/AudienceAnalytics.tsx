import React, { memo } from 'react';
import { Users, Globe, Clock, Smartphone } from 'lucide-react';
import { AnimatedProgress, AnimatedNumber } from '@/components/ui/animated-progress';

const AudienceAnalytics: React.FC = memo(() => {
  const audienceMetrics = [
    { label: 'Unique Viewers', value: 89400, suffix: '', change: '+8.2%', icon: Users },
    { label: 'Returning Viewers', value: 45200, suffix: '', change: '+3.1%', icon: Users },
    { label: 'Avg. View Duration', value: '4:32', change: '+12%', icon: Clock },
    { label: 'Subscribers Gained', value: 3200, prefix: '+', suffix: '', change: '+5.4%', icon: Users },
  ];

  const ageGroups = [
    { range: '13-17', percentage: 8 },
    { range: '18-24', percentage: 32 },
    { range: '25-34', percentage: 38 },
    { range: '35-44', percentage: 14 },
    { range: '45-54', percentage: 5 },
    { range: '55+', percentage: 3 },
  ];

  const topCountries = [
    { country: 'United States', viewers: '42.3K', percentage: 35 },
    { country: 'India', viewers: '28.1K', percentage: 23 },
    { country: 'United Kingdom', viewers: '12.4K', percentage: 10 },
    { country: 'Canada', viewers: '8.9K', percentage: 7 },
    { country: 'Germany', viewers: '6.2K', percentage: 5 },
  ];

  const deviceTypes = [
    { type: 'Mobile', percentage: 58, icon: Smartphone },
    { type: 'Desktop', percentage: 32, icon: Globe },
    { type: 'Tablet', percentage: 7, icon: Smartphone },
    { type: 'TV', percentage: 3, icon: Globe },
  ];

  const genderSplit = [
    { gender: 'Male', percentage: 68 },
    { gender: 'Female', percentage: 28 },
    { gender: 'Other', percentage: 4 },
  ];

  const formatLargeNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Audience Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {audienceMetrics.map((metric) => (
          <div key={metric.label} className="bg-card rounded-md p-4 border border-border card-hover">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <metric.icon size={14} />
              <p className="text-xs">{metric.label}</p>
            </div>
            <p className="text-2xl font-semibold text-foreground">
              {typeof metric.value === 'number' ? (
                <>
                  {metric.prefix}
                  <AnimatedNumber value={metric.value / 1000} decimals={1} suffix="K" duration={1200} />
                </>
              ) : (
                metric.value
              )}
            </p>
            <p className="text-xs text-success mt-1">↑ {metric.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Age Demographics */}
        <div className="bg-card rounded-md p-4 border border-border">
          <h3 className="text-sm font-medium text-foreground mb-4">Age Demographics</h3>
          <div className="space-y-3">
            {ageGroups.map((group, index) => (
              <div key={group.range} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-12">{group.range}</span>
                <AnimatedProgress 
                  value={group.percentage} 
                  className="flex-1"
                  duration={800}
                  delay={index * 100}
                />
                <span className="text-xs text-foreground w-10 text-right">
                  <AnimatedNumber value={group.percentage} suffix="%" duration={800} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Gender Split */}
        <div className="bg-card rounded-md p-4 border border-border">
          <h3 className="text-sm font-medium text-foreground mb-4">Gender</h3>
          <div className="space-y-3">
            {genderSplit.map((item, index) => (
              <div key={item.gender} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-16">{item.gender}</span>
                <AnimatedProgress 
                  value={item.percentage} 
                  className="flex-1"
                  duration={800}
                  delay={index * 100}
                />
                <span className="text-xs text-foreground w-10 text-right">
                  <AnimatedNumber value={item.percentage} suffix="%" duration={800} />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-foreground mb-4">Device Types</h3>
            <div className="grid grid-cols-2 gap-3">
              {deviceTypes.map((device) => (
                <div key={device.type} className="flex items-center gap-2 p-2 bg-muted/50 rounded-md">
                  <device.icon size={14} className="text-muted-foreground" />
                  <span className="text-xs text-foreground">{device.type}</span>
                  <span className="text-xs text-muted-foreground ml-auto">
                    <AnimatedNumber value={device.percentage} suffix="%" duration={800} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Countries */}
      <div className="bg-card rounded-md p-4 border border-border">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={14} className="text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">Top Countries</h3>
        </div>
        <div className="space-y-3">
          {topCountries.map((country, index) => (
            <div key={country.country} className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-4">{index + 1}</span>
              <span className="text-sm text-foreground flex-1">{country.country}</span>
              <span className="text-xs text-muted-foreground">{country.viewers}</span>
              <AnimatedProgress 
                value={country.percentage} 
                className="w-24"
                duration={800}
                delay={index * 100}
              />
              <span className="text-xs text-foreground w-10 text-right">
                <AnimatedNumber value={country.percentage} suffix="%" duration={800} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

AudienceAnalytics.displayName = 'AudienceAnalytics';

export default AudienceAnalytics;
