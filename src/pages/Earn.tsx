import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { DollarSign, TrendingUp, CreditCard, Gift, Users, ChevronDown, Check, Clock, Eye, EyeOff } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

interface RevenueSource {
  id: string;
  name: string;
  icon: React.ReactNode;
  amount: number;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
}

interface Payout {
  id: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'processing';
  method: string;
}

const revenueSources: RevenueSource[] = [
  {
    id: '1',
    name: 'Ad Revenue',
    icon: <TrendingUp size={20} />,
    amount: 2340,
    change: '+12.4%',
    changeType: 'positive',
  },
  {
    id: '2',
    name: 'Memberships',
    icon: <Users size={20} />,
    amount: 890,
    change: '+8.2%',
    changeType: 'positive',
  },
  {
    id: '3',
    name: 'Super Thanks',
    icon: <Gift size={20} />,
    amount: 220,
    change: '+15.0%',
    changeType: 'positive',
  },
];

const payouts: Payout[] = [
  {
    id: '1',
    amount: 2450,
    date: 'Jan 15, 2024',
    status: 'paid',
    method: 'Bank Transfer',
  },
  {
    id: '2',
    amount: 2180,
    date: 'Dec 15, 2023',
    status: 'paid',
    method: 'Bank Transfer',
  },
  {
    id: '3',
    amount: 1950,
    date: 'Nov 15, 2023',
    status: 'paid',
    method: 'Bank Transfer',
  },
  {
    id: '4',
    amount: 3450,
    date: 'Feb 15, 2024',
    status: 'pending',
    method: 'Bank Transfer',
  },
];

type TabOption = 'overview' | 'payouts';

const Earn: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabOption>('overview');
  const [isIncomeHidden, setIsIncomeHidden] = useState(false);

  const totalEarnings = useCountUp({ end: 3450, duration: 800, prefix: '$', decimals: 0 });
  const monthlyRevenue = useCountUp({ end: 2340, duration: 800, prefix: '$', decimals: 0 });
  const pendingPayout = useCountUp({ end: 3450, duration: 800, prefix: '$', decimals: 0 });

  const getStatusBadge = (status: Payout['status']) => {
    switch (status) {
      case 'paid':
        return (
          <span className="badge-success flex items-center gap-1">
            <Check size={12} />
            Paid
          </span>
        );
      case 'pending':
        return (
          <span className="badge-warning flex items-center gap-1">
            <Clock size={12} />
            Pending
          </span>
        );
      case 'processing':
        return (
          <span className="badge-draft flex items-center gap-1">
            <Clock size={12} />
            Processing
          </span>
        );
    }
  };

  return (
    <MainLayout>
      <header className="px-4 sm:px-6 py-4 border-b border-border bg-background">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-foreground">Earn</h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Track your revenue and payouts</p>
          </div>
          <button className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-card border border-border rounded-lg text-xs sm:text-sm text-foreground hover:bg-accent transition-smooth justify-center">
            <span>Last 28 Days</span>
            <ChevronDown size={16} />
          </button>
        </div>

        {/* Tabs */}
        <nav className="flex gap-1 mt-4 overflow-x-auto pb-1 -mb-1" role="tablist">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'payouts', label: 'Payouts' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabOption)}
              className={`tab-item whitespace-nowrap ${activeTab === tab.id ? 'active' : ''}`}
              role="tab"
              aria-selected={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="p-4 sm:p-6 animate-fade-in">
        {activeTab === 'overview' && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="bg-card border border-border rounded-md p-3 sm:p-4 transition-smooth hover:bg-accent/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-success/15 flex items-center justify-center">
                      <DollarSign size={18} className="text-success sm:hidden" />
                      <DollarSign size={20} className="text-success hidden sm:block" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-semibold text-foreground">
                        {isIncomeHidden ? '••••••' : totalEarnings}
                      </p>
                      <p className="text-xs text-muted-foreground">Total This Month</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsIncomeHidden(!isIncomeHidden)}
                    className="p-1.5 sm:p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth"
                    aria-label={isIncomeHidden ? 'Show income' : 'Hide income'}
                  >
                    {isIncomeHidden ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="bg-card border border-border rounded-md p-3 sm:p-4 transition-smooth hover:bg-accent/30">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-primary/15 flex items-center justify-center">
                    <TrendingUp size={18} className="text-primary sm:hidden" />
                    <TrendingUp size={20} className="text-primary hidden sm:block" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-semibold text-foreground">{monthlyRevenue}</p>
                    <p className="text-xs text-muted-foreground">Ad Revenue</p>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-border rounded-md p-3 sm:p-4 transition-smooth hover:bg-accent/30 sm:col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-warning/15 flex items-center justify-center">
                    <CreditCard size={18} className="text-warning sm:hidden" />
                    <CreditCard size={20} className="text-warning hidden sm:block" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-semibold text-foreground">{pendingPayout}</p>
                    <p className="text-xs text-muted-foreground">Pending Payout</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue Sources */}
            <div className="bg-card border border-border rounded-md">
              <div className="px-4 py-3 border-b border-border">
                <h2 className="text-sm font-medium text-foreground">Revenue Sources</h2>
              </div>
              <div className="divide-y divide-border">
                {revenueSources.map((source) => (
                  <div
                    key={source.id}
                    className="px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between transition-smooth hover:bg-accent/30"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-muted flex items-center justify-center text-muted-foreground">
                        {source.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{source.name}</p>
                        <p className="text-xs text-muted-foreground hidden sm:block">Revenue stream</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-foreground">${source.amount.toLocaleString()}</p>
                      <p className={`text-xs ${source.changeType === 'positive' ? 'text-success' : 'text-muted-foreground'}`}>
                        {source.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'payouts' && (
          <div className="bg-card border border-border rounded-md overflow-hidden">
            {/* Mobile Card View */}
            <div className="block sm:hidden divide-y divide-border">
              {payouts.map((payout) => (
                <div key={payout.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-foreground">
                      ${payout.amount.toLocaleString()}
                    </span>
                    {getStatusBadge(payout.status)}
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{payout.date}</span>
                    <span>{payout.method}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Date</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Amount</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Method</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payouts.map((payout) => (
                    <tr
                      key={payout.id}
                      className="border-b border-border last:border-b-0 transition-smooth hover:bg-accent/30"
                    >
                      <td className="px-4 py-3">
                        <span className="text-sm text-foreground">{payout.date}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-semibold text-foreground">
                          ${payout.amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-muted-foreground">{payout.method}</span>
                      </td>
                      <td className="px-4 py-3">{getStatusBadge(payout.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Earn;
