import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { FiMic, FiBook, FiClock, FiTrendingUp, FiArrowRight, FiAward, FiTarget, FiZap, FiBarChart2 } from 'react-icons/fi';
import Layout from '../components/Layout';
import { API_BASE } from '../config';

function Dashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Student';
  const token = localStorage.getItem('token');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/interview/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const totalInterviews = history.length;
  const avgScore = totalInterviews > 0 ? Math.round(history.reduce((a, h) => a + h.score, 0) / totalInterviews) : 0;
  const bestScore = totalInterviews > 0 ? Math.max(...history.map(h => h.score)) : 0;
  const recentScore = history.length > 0 ? history[0].score : 0;
  const improvement = totalInterviews > 1 ? recentScore - history[1]?.score : 0;

  const subjectMap = {};
  history.forEach(h => {
    if (!subjectMap[h.subject]) subjectMap[h.subject] = { total: 0, count: 0 };
    subjectMap[h.subject].total += h.score;
    subjectMap[h.subject].count += 1;
  });
  const barData = Object.entries(subjectMap).map(([subject, data]) => ({
    subject, avg: Math.round(data.total / data.count), count: data.count,
  }));

  const trendData = [...history].reverse().slice(-7).map((h, i) => ({
    name: `Day ${i + 1}`, score: h.score,
  }));

  const pieData = Object.entries(subjectMap).map(([subject, data], i) => ({
    name: subject, value: data.count, color: ['#4F46E5', '#0D9488', '#F59E0B', '#EF4444', '#8B5CF6'][i % 5],
  }));

  const stats = [
    { icon: FiMic, label: 'Total Interviews', value: totalInterviews, color: 'text-indigo-600', bg: 'bg-indigo-50', iconBg: 'bg-indigo-100', desc: 'Mock interviews completed' },
    { icon: FiTrendingUp, label: 'Average Score', value: `${avgScore}%`, color: 'text-teal-600', bg: 'bg-teal-50', iconBg: 'bg-teal-100', desc: 'Overall performance' },
    { icon: FiAward, label: 'Best Score', value: `${bestScore}%`, color: 'text-amber-600', bg: 'bg-amber-50', iconBg: 'bg-amber-100', desc: 'Personal best' },
    { icon: FiTarget, label: 'Recent Score', value: `${recentScore}%`, color: 'text-purple-600', bg: 'bg-purple-50', iconBg: 'bg-purple-100', desc: improvement > 0 ? `+${improvement}% from last` : improvement < 0 ? `${improvement}% from last` : 'Consistent' },
  ];

  const quickActions = [
    { icon: FiMic, title: 'AI Mock Interview', desc: 'Practice with voice or text input', path: '/subjects', color: 'from-indigo-500 to-indigo-600', badge: 'AI-Powered' },
    { icon: FiBook, title: 'Prep Hub', desc: 'Study materials, roadmaps & PYQs', path: '/prep-hub', color: 'from-teal-500 to-teal-600', badge: 'Comprehensive' },
    { icon: FiBarChart2, title: 'View History', desc: 'Review past interview scores', path: '/history', color: 'from-slate-600 to-slate-700', badge: 'Analytics' },
    { icon: FiZap, title: 'Coding Practice', desc: 'Solve coding problems', path: '/coding', color: 'from-orange-500 to-red-500', badge: 'Interactive' },
  ];

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-indigo-200 border-t-indigo-600"></div>
          <span className="text-sm text-slate-500 font-medium">Loading dashboard...</span>
        </div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="animate-fadeIn space-y-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome back, {userName}!</h1>
            <p className="text-slate-500 text-lg">Here's your preparation progress overview</p>
          </div>
          <div className="hidden md:flex items-center gap-2.5 px-5 py-2.5 bg-indigo-50 rounded-full border border-indigo-100">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-indigo-700">Active Learning</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 group hover:-translate-y-0.5">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 ${s.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                {s.label === 'Recent Score' && improvement !== 0 && (
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${improvement > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {improvement > 0 ? '↗' : '↘'} {Math.abs(improvement)}%
                  </span>
                )}
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800 mb-1.5">{s.value}</p>
                <p className="text-sm font-semibold text-slate-600">{s.label}</p>
                <p className="text-xs text-slate-400 mt-1.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        {totalInterviews > 0 && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-7 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Subject Performance</h3>
                  <p className="text-sm text-slate-400 mt-1">Average scores by subject</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg">
                  <FiBarChart2 className="w-4 h-4" />
                  <span className="font-medium">Analytics</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    formatter={(value, name) => [`${value}%`, 'Average Score']}
                  />
                  <Bar dataKey="avg" fill="#4F46E5" radius={[8, 8, 0, 0]} name="Avg Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-7 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300">
              <div className="mb-8">
                <h3 className="text-lg font-bold text-slate-800">Subject Distribution</h3>
                <p className="text-sm text-slate-400 mt-1">Interview attempts</p>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={95}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} interviews`, 'Count']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-3 mt-5">
                {pieData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs bg-slate-50 px-2.5 py-1.5 rounded-lg">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }}></div>
                    <span className="text-slate-600 font-medium">{entry.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Performance Trend */}
        {trendData.length > 1 && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-7 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Performance Trend</h3>
                <p className="text-sm text-slate-400 mt-1">Your score trajectory</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg">
                <FiTrendingUp className="w-4 h-4" />
                <span className="font-medium">Last 7 interviews</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`${value}%`, 'Score']}
                />
                <Line type="monotone" dataKey="score" stroke="#0D9488" strokeWidth={3} dot={{ r: 6, fill: '#0D9488' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Quick Actions */}
        <div>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-800">Continue Your Preparation</h3>
            <p className="text-sm text-slate-400 mt-1">Pick up where you left off</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickActions.map((action, i) => (
              <button key={i} onClick={() => navigate(action.path)}
                className="bg-white rounded-2xl border border-slate-200/80 p-7 text-left hover:shadow-xl hover:shadow-slate-200/50 hover:border-indigo-200 transition-all duration-300 group relative overflow-hidden hover:-translate-y-1">
                <div className="absolute top-0 right-0 bg-indigo-50 text-indigo-700 text-[11px] font-semibold px-3 py-1.5 rounded-bl-xl">
                  {action.badge}
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-slate-800 text-base mb-2">{action.title}</h4>
                <p className="text-sm text-slate-500 mb-5 leading-relaxed">{action.desc}</p>
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                  <span>Get started</span>
                  <FiArrowRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        {history.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-7 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Recent Interviews</h3>
                <p className="text-sm text-slate-400 mt-1">Your latest performance</p>
              </div>
              <button onClick={() => navigate('/history')} className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-50 transition-all duration-200">
                View all →
              </button>
            </div>
            <div className="space-y-3">
              {history.slice(0, 3).map((h, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-slate-50/80 rounded-xl hover:bg-slate-100/80 transition-all duration-200 border border-transparent hover:border-slate-200">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shadow-sm
                      ${h.score >= 80 ? 'bg-green-100 text-green-700' : h.score >= 60 ? 'bg-indigo-100 text-indigo-700' : h.score >= 40 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {h.score}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-800">{h.subject} Interview</p>
                      <p className="text-sm text-slate-400">{new Date(h.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-semibold px-4 py-1.5 rounded-full
                    ${h.score >= 80 ? 'bg-green-100 text-green-700' : h.score >= 60 ? 'bg-indigo-100 text-indigo-700' : h.score >= 40 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                    {h.score >= 80 ? 'Excellent' : h.score >= 60 ? 'Good' : h.score >= 40 ? 'Fair' : 'Needs Work'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Dashboard;
