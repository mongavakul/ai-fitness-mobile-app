import React, { useMemo, useState } from 'react';
import {
  Activity,
  Bell,
  Bot,
  CreditCard,
  Dumbbell,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Send,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  ADMIN_KPI,
  AI_COST_BREAKDOWN,
  AdminChallengeRecord,
  AdminNotificationCampaign,
  AdminUserRecord,
  INITIAL_ADMIN_CHALLENGES,
  INITIAL_ADMIN_USERS,
  INITIAL_CAMPAIGNS,
  NUTRITION_ANALYTICS,
  REVENUE_SERIES,
  WORKOUT_CATEGORY_ANALYTICS,
} from './data/mockAdminData';

type ModuleId =
  | 'overview'
  | 'users'
  | 'active_users'
  | 'subscriptions'
  | 'workouts_nutrition'
  | 'ai_usage'
  | 'challenges'
  | 'notifications';

const NAV_ITEMS: {
  id: ModuleId;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'active_users', label: 'Active Users', icon: Activity },
  { id: 'subscriptions', label: 'Subscriptions & Revenue', icon: CreditCard },
  { id: 'workouts_nutrition', label: 'Workouts & Nutrition', icon: Dumbbell },
  { id: 'ai_usage', label: 'AI Usage & Costs', icon: Bot },
  { id: 'challenges', label: 'Challenge Management', icon: Trophy },
  { id: 'notifications', label: 'Notification Campaigns', icon: Bell },
];

export function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [users, setUsers] = useState<AdminUserRecord[]>(INITIAL_ADMIN_USERS);
  const [userSearch, setUserSearch] = useState('');
  const [planFilter, setPlanFilter] = useState<'All' | 'Free' | 'Pro Annual'>('All');

  const [challenges, setChallenges] = useState<AdminChallengeRecord[]>(
    INITIAL_ADMIN_CHALLENGES,
  );
  const [newChallengeTitle, setNewChallengeTitle] = useState('');
  const [newChallengeType, setNewChallengeType] = useState<'Group' | 'Individual'>('Group');

  const [campaigns, setCampaigns] = useState<AdminNotificationCampaign[]>(
    INITIAL_CAMPAIGNS,
  );
  const [campaignTitle, setCampaignTitle] = useState('');
  const [campaignSegment, setCampaignSegment] =
    useState<AdminNotificationCampaign['segment']>('All Users');

  const filteredUsers = useMemo(
    () =>
      users.filter(u => {
        const matchesQuery =
          u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
          u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
          u.goal.toLowerCase().includes(userSearch.toLowerCase());
        const matchesPlan = planFilter === 'All' || u.plan === planFilter;
        return matchesQuery && matchesPlan;
      }),
    [users, userSearch, planFilter],
  );

  const toggleUserPlan = (id: string) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === id
          ? { ...u, plan: u.plan === 'Pro Annual' ? 'Free' : 'Pro Annual' }
          : u,
      ),
    );
  };

  const toggleUserStatus = (id: string) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === id
          ? { ...u, status: u.status === 'Active' ? 'Paused' : 'Active' }
          : u,
      ),
    );
  };

  const handleAddChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChallengeTitle.trim()) {
      return;
    }
    const created: AdminChallengeRecord = {
      id: `ch-${Date.now()}`,
      title: newChallengeTitle.trim(),
      type: newChallengeType,
      participants: 1,
      completionRate: 0,
      daysRemaining: 14,
      status: 'Active',
    };
    setChallenges(prev => [created, ...prev]);
    setNewChallengeTitle('');
  };

  const toggleChallengeStatus = (id: string) => {
    setChallenges(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, status: c.status === 'Active' ? 'Archived' : 'Active' }
          : c,
      ),
    );
  };

  const handleDispatchCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignTitle.trim()) {
      return;
    }
    const deliveredCount =
      campaignSegment === 'All Users'
        ? 31840
        : campaignSegment === 'Pro Annual'
          ? 9410
          : campaignSegment === 'Free Tier'
            ? 22430
            : 4120;
    const created: AdminNotificationCampaign = {
      id: `cmp-${Date.now()}`,
      title: campaignTitle.trim(),
      segment: campaignSegment,
      channel: 'Push + In-App',
      sentAt: 'Just now',
      delivered: deliveredCount,
      openRate: 'Pending',
    };
    setCampaigns(prev => [created, ...prev]);
    setCampaignTitle('');
  };

  const currentLabel = NAV_ITEMS.find(n => n.id === activeModule)?.label ?? 'Overview';

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">V</div>
          <div>
            <div className="brand-title">
              VITALFIT <span>AI</span>
            </div>
            <div className="brand-sub">Admin Console • Mock Data</div>
          </div>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-btn ${activeModule === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveModule(item.id);
                  setSidebarOpen(false);
                }}>
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="card" style={{ padding: 12 }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>
            PROTOTYPE ENVIRONMENT
          </div>
          <div style={{ fontSize: 12.5, marginTop: 4, color: 'var(--text-secondary)' }}>
            Simulated telemetry & cost modeling. Zero backend dependencies.
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(prev => !prev)}
              aria-label="Toggle navigation">
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div>
              <h1 style={{ fontSize: 18, fontWeight: 800 }}>{currentLabel}</h1>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                VITALFIT AI Platform Telemetry & Operations
              </p>
            </div>
          </div>
          <span className="badge badge-primary">LIVE DEMO MODE</span>
        </header>

        <main className="content">
          {/* OVERVIEW */}
          {activeModule === 'overview' && (
            <>
              <div className="kpi-grid">
                <div className="card">
                  <div className="card-sub">Total Registered Users</div>
                  <div className="kpi-value">{ADMIN_KPI.totalUsers.toLocaleString()}</div>
                  <div className="kpi-delta" style={{ color: 'var(--success)' }}>
                    +12.4% MoM
                  </div>
                </div>
                <div className="card">
                  <div className="card-sub">Daily / Monthly Active</div>
                  <div className="kpi-value">
                    {ADMIN_KPI.dailyActiveUsers.toLocaleString()} / {ADMIN_KPI.monthlyActiveUsers.toLocaleString()}
                  </div>
                  <div className="kpi-delta" style={{ color: 'var(--secondary)' }}>
                    45.9% DAU/MAU stickiness
                  </div>
                </div>
                <div className="card">
                  <div className="card-sub">Monthly Recurring Revenue</div>
                  <div className="kpi-value">${ADMIN_KPI.mrrUsd.toLocaleString()}</div>
                  <div className="kpi-delta" style={{ color: 'var(--primary)' }}>
                    ARR ${(ADMIN_KPI.arrUsd / 1000).toFixed(1)}K • {ADMIN_KPI.conversionRate}% Pro
                  </div>
                </div>
                <div className="card">
                  <div className="card-sub">Estimated Monthly AI Cost</div>
                  <div className="kpi-value">${ADMIN_KPI.estimatedMonthlyAiCostUsd.toLocaleString()}</div>
                  <div className="kpi-delta" style={{ color: 'var(--ai)' }}>
                    ${ADMIN_KPI.estimatedDailyAiCostUsd.toFixed(2)}/day • {(ADMIN_KPI.aiCoachQueriesToday + ADMIN_KPI.aiMealScansToday).toLocaleString()} reqs
                  </div>
                </div>
              </div>

              <div className="grid-2">
                <div className="card">
                  <div className="card-title">MRR Growth Trajectory (USD)</div>
                  <div className="card-sub">6-month subscription expansion</div>
                  <div className="chart-bars">
                    {REVENUE_SERIES.map(pt => (
                      <div key={pt.label} className="chart-col">
                        <div className="chart-track">
                          <div
                            className="chart-fill"
                            style={{ height: `${Math.round((pt.mrr / 80000) * 100)}%` }}
                          />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                          {pt.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <div className="card-title">Workout Disciplines Breakdown</div>
                  <div className="card-sub">Weekly completed sessions across categories</div>
                  <div style={{ marginTop: 14 }}>
                    {WORKOUT_CATEGORY_ANALYTICS.map(cat => (
                      <div key={cat.label} className="bar-row">
                        <div className="bar-meta">
                          <span>{cat.label}</span>
                          <span style={{ fontWeight: 700 }}>{cat.sessions.toLocaleString()}</span>
                        </div>
                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{ width: `${cat.pct}%`, background: cat.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* USER MANAGEMENT */}
          {activeModule === 'users' && (
            <div className="card">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 16,
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Search size={16} color="var(--text-muted)" />
                  <input
                    className="input"
                    placeholder="Search name, email, or goal..."
                    value={userSearch}
                    onChange={e => setUserSearch(e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['All', 'Pro Annual', 'Free'] as const).map(filter => (
                    <button
                      key={filter}
                      className={`btn ${planFilter === filter ? 'btn-primary' : ''}`}
                      onClick={() => setPlanFilter(filter)}>
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Athlete</th>
                      <th>Goal</th>
                      <th>Plan</th>
                      <th>Streak</th>
                      <th>Workouts</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(user => (
                      <tr key={user.id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{user.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {user.email} • {user.platform}
                          </div>
                        </td>
                        <td>{user.goal}</td>
                        <td>
                          <span
                            className={`badge ${
                              user.plan === 'Pro Annual' ? 'badge-primary' : 'badge-neutral'
                            }`}>
                            {user.plan}
                          </span>
                        </td>
                        <td>{user.streakDays}d</td>
                        <td>{user.workoutsCompleted}</td>
                        <td>
                          <span
                            className={`badge ${
                              user.status === 'Active' ? 'badge-success' : 'badge-warning'
                            }`}>
                            {user.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn" onClick={() => toggleUserPlan(user.id)}>
                              Toggle Plan
                            </button>
                            <button className="btn" onClick={() => toggleUserStatus(user.id)}>
                              {user.status === 'Active' ? 'Pause' : 'Activate'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ACTIVE USERS */}
          {activeModule === 'active_users' && (
            <>
              <div className="kpi-grid">
                <div className="card">
                  <div className="card-sub">Daily Active Users (DAU)</div>
                  <div className="kpi-value">{ADMIN_KPI.dailyActiveUsers.toLocaleString()}</div>
                </div>
                <div className="card">
                  <div className="card-sub">Monthly Active Users (MAU)</div>
                  <div className="kpi-value">{ADMIN_KPI.monthlyActiveUsers.toLocaleString()}</div>
                </div>
                <div className="card">
                  <div className="card-sub">Avg Workouts / User / Week</div>
                  <div className="kpi-value">{ADMIN_KPI.avgWorkoutsWeek}</div>
                </div>
                <div className="card">
                  <div className="card-sub">iOS / Android Split</div>
                  <div className="kpi-value">58% / 42%</div>
                </div>
              </div>
              <div className="card">
                <div className="card-title">Daily Active Users Growth</div>
                <div className="chart-bars">
                  {REVENUE_SERIES.map(pt => (
                    <div key={pt.label} className="chart-col">
                      <div className="chart-track">
                        <div
                          className="chart-fill"
                          style={{
                            height: `${Math.round((pt.dau / 16000) * 100)}%`,
                            background: 'linear-gradient(180deg, #22d3ee, #0891b2)',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                        {pt.label} ({(pt.dau / 1000).toFixed(1)}k)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* SUBSCRIPTIONS & REVENUE */}
          {activeModule === 'subscriptions' && (
            <>
              <div className="kpi-grid">
                <div className="card">
                  <div className="card-sub">Pro Annual Subscribers</div>
                  <div className="kpi-value">{ADMIN_KPI.proSubscribers.toLocaleString()}</div>
                </div>
                <div className="card">
                  <div className="card-sub">MRR / ARR</div>
                  <div className="kpi-value">
                    ${ADMIN_KPI.mrrUsd.toLocaleString()} / ${(ADMIN_KPI.arrUsd / 1000).toFixed(0)}K
                  </div>
                </div>
                <div className="card">
                  <div className="card-sub">Trial-to-Paid Conversion</div>
                  <div className="kpi-value" style={{ color: 'var(--primary)' }}>
                    {ADMIN_KPI.conversionRate}%
                  </div>
                </div>
                <div className="card">
                  <div className="card-sub">Monthly Churn Rate</div>
                  <div className="kpi-value" style={{ color: 'var(--success)' }}>
                    2.4%
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-title">Subscription Funnel</div>
                <div style={{ marginTop: 14 }}>
                  {[
                    { label: 'Onboarding Completed', val: '48,290 (100%)', pct: 100, color: '#94a3b8' },
                    { label: 'AI Plan Generated', val: '43,940 (91%)', pct: 91, color: '#22d3ee' },
                    { label: '7-Day Active Retained', val: '29,450 (61%)', pct: 61, color: '#a78bfa' },
                    { label: 'Pro Annual Converted', val: '9,410 (19.5%)', pct: 20, color: '#2dd4bf' },
                  ].map(step => (
                    <div key={step.label} className="bar-row">
                      <div className="bar-meta">
                        <span>{step.label}</span>
                        <span style={{ fontWeight: 700 }}>{step.val}</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${step.pct}%`, background: step.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* WORKOUTS & NUTRITION */}
          {activeModule === 'workouts_nutrition' && (
            <div className="grid-2">
              <div className="card">
                <div className="card-title">Workout Analytics</div>
                <div className="card-sub">Weekly sessions by training modality</div>
                <div style={{ marginTop: 14 }}>
                  {WORKOUT_CATEGORY_ANALYTICS.map(cat => (
                    <div key={cat.label} className="bar-row">
                      <div className="bar-meta">
                        <span>{cat.label}</span>
                        <span>{cat.sessions.toLocaleString()} sessions</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${cat.pct}%`, background: cat.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div className="card-title">Nutrition & AI Meal Scanner Analytics</div>
                <div className="card-sub">Daily adherence & vision scanner adoption</div>
                <div style={{ marginTop: 14 }}>
                  {NUTRITION_ANALYTICS.map(n => (
                    <div key={n.label} className="bar-row">
                      <div className="bar-meta">
                        <span>{n.label}</span>
                        <span style={{ fontWeight: 700 }}>{n.value}</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${n.pct}%`, background: n.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI USAGE & ESTIMATED COSTS */}
          {activeModule === 'ai_usage' && (
            <>
              <div className="kpi-grid">
                <div className="card">
                  <div className="card-sub">AI Coach Queries Today</div>
                  <div className="kpi-value">{ADMIN_KPI.aiCoachQueriesToday.toLocaleString()}</div>
                </div>
                <div className="card">
                  <div className="card-sub">AI Meal Scans Today</div>
                  <div className="kpi-value">{ADMIN_KPI.aiMealScansToday.toLocaleString()}</div>
                </div>
                <div className="card">
                  <div className="card-sub">Estimated Daily AI Infra Cost</div>
                  <div className="kpi-value" style={{ color: 'var(--primary)' }}>
                    ${ADMIN_KPI.estimatedDailyAiCostUsd.toFixed(2)}
                  </div>
                </div>
                <div className="card">
                  <div className="card-sub">Monthly AI Budget Utilization</div>
                  <div className="kpi-value">
                    ${ADMIN_KPI.estimatedMonthlyAiCostUsd.toLocaleString()} / ${ADMIN_KPI.monthlyBudgetUsd.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-title">AI Infrastructure Cost Breakdown (Estimated)</div>
                <div className="card-sub" style={{ marginBottom: 14 }}>
                  Token & vision inference cost distribution across mobile features
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Feature Pipeline</th>
                        <th>Requests / Day</th>
                        <th>Avg Tokens</th>
                        <th>Daily Cost</th>
                        <th>Share</th>
                      </tr>
                    </thead>
                    <tbody>
                      {AI_COST_BREAKDOWN.map(row => (
                        <tr key={row.feature}>
                          <td style={{ fontWeight: 700 }}>{row.feature}</td>
                          <td>{row.requestsToday}</td>
                          <td>{row.avgTokens}</td>
                          <td style={{ color: 'var(--primary)', fontWeight: 700 }}>
                            ${row.dailyCostUsd.toFixed(2)}
                          </td>
                          <td>{row.sharePct}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* CHALLENGE MANAGEMENT */}
          {activeModule === 'challenges' && (
            <>
              <form
                onSubmit={handleAddChallenge}
                className="card"
                style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                <input
                  className="input"
                  style={{ flex: 1, minWidth: 220 }}
                  placeholder="New challenge title (e.g. December 50K Club)"
                  value={newChallengeTitle}
                  onChange={e => setNewChallengeTitle(e.target.value)}
                />
                <select
                  className="input"
                  value={newChallengeType}
                  onChange={e => setNewChallengeType(e.target.value as 'Group' | 'Individual')}>
                  <option value="Group">Group Challenge</option>
                  <option value="Individual">Individual Challenge</option>
                </select>
                <button type="submit" className="btn btn-primary">
                  <Plus size={16} /> Create Challenge
                </button>
              </form>

              <div className="card table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Challenge</th>
                      <th>Type</th>
                      <th>Participants</th>
                      <th>Completion</th>
                      <th>Days Left</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {challenges.map(ch => (
                      <tr key={ch.id}>
                        <td style={{ fontWeight: 700 }}>{ch.title}</td>
                        <td>
                          <span className={`badge ${ch.type === 'Group' ? 'badge-ai' : 'badge-neutral'}`}>
                            {ch.type}
                          </span>
                        </td>
                        <td>{ch.participants.toLocaleString()}</td>
                        <td>{ch.completionRate}%</td>
                        <td>{ch.daysRemaining}d</td>
                        <td>
                          <span className={`badge ${ch.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}>
                            {ch.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn" onClick={() => toggleChallengeStatus(ch.id)}>
                            {ch.status === 'Active' ? 'Archive' : 'Re-activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* NOTIFICATION MANAGEMENT */}
          {activeModule === 'notifications' && (
            <>
              <form
                onSubmit={handleDispatchCampaign}
                className="card"
                style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                <input
                  className="input"
                  style={{ flex: 1, minWidth: 220 }}
                  placeholder="Campaign title (e.g. Monday Strength Kickoff)"
                  value={campaignTitle}
                  onChange={e => setCampaignTitle(e.target.value)}
                />
                <select
                  className="input"
                  value={campaignSegment}
                  onChange={e =>
                    setCampaignSegment(
                      e.target.value as AdminNotificationCampaign['segment'],
                    )
                  }>
                  <option value="All Users">All Users</option>
                  <option value="Pro Annual">Pro Annual</option>
                  <option value="Free Tier">Free Tier</option>
                  <option value="At-Risk 7d">At-Risk 7d</option>
                </select>
                <button type="submit" className="btn btn-primary">
                  <Send size={15} /> Dispatch Campaign
                </button>
              </form>

              <div className="card table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Campaign</th>
                      <th>Segment</th>
                      <th>Channel</th>
                      <th>Sent</th>
                      <th>Delivered</th>
                      <th>Open Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map(cmp => (
                      <tr key={cmp.id}>
                        <td style={{ fontWeight: 700 }}>{cmp.title}</td>
                        <td>
                          <span className="badge badge-primary">{cmp.segment}</span>
                        </td>
                        <td>{cmp.channel}</td>
                        <td>{cmp.sentAt}</td>
                        <td>{cmp.delivered.toLocaleString()}</td>
                        <td style={{ color: 'var(--success)', fontWeight: 700 }}>{cmp.openRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

