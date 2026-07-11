import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiClock, FiFilter, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';
import Layout from '../components/Layout';
import { API_BASE } from '../config';

function History() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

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

  const filtered = filter === 'ALL' ? history : history.filter(h => h.subject === filter);
  const subjects = ['ALL', ...new Set(history.map(h => h.subject))];

  const getGradeStyle = (score) => {
    if (score >= 80) return 'bg-green-50 text-green-700 border-green-200';
    if (score >= 60) return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    if (score >= 40) return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-red-50 text-red-700 border-red-200';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-100 text-green-700';
    if (score >= 60) return 'bg-indigo-100 text-indigo-700';
    if (score >= 40) return 'bg-amber-100 text-amber-700';
    return 'bg-red-100 text-red-700';
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-indigo-200 border-t-indigo-600"></div>
          <span className="text-sm text-slate-500 font-medium">Loading history...</span>
        </div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="animate-fadeIn space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Interview History</h1>
            <p className="text-slate-500 text-base">Track your progress across all sessions.</p>
          </div>
          {history.length > 0 && (
            <div className="hidden md:flex items-center gap-2.5 px-4 py-2 bg-indigo-50 rounded-xl border border-indigo-100">
              <FiBarChart2 className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-semibold text-indigo-700">{history.length} Total</span>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <FiFilter className="w-4 h-4" />
            <span className="font-medium">Filter:</span>
          </div>
          {subjects.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200
                ${filter === s ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-indigo-200'}`}>
              {s}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200/80">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiClock className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-500 text-base mb-6">No interviews found.</p>
            <button onClick={() => navigate('/subjects')}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all duration-200 shadow-md shadow-indigo-200">
              Start Interview
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm">
            <table className="w-full">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">#</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Subject</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Score</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Questions</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Performance</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={r._id} className="border-t border-slate-100 hover:bg-slate-50/80 transition-all duration-200">
                    <td className="px-6 py-4.5 text-sm text-slate-400 font-medium">{i + 1}</td>
                    <td className="px-6 py-4.5">
                      <span className="text-sm font-semibold text-slate-700">{r.subject}</span>
                    </td>
                    <td className="px-6 py-4.5">
                      <div className={`inline-flex items-center justify-center w-12 h-8 rounded-lg text-sm font-bold ${getScoreBg(r.score)}`}>
                        {r.score}%
                      </div>
                    </td>
                    <td className="px-6 py-4.5 text-sm text-slate-500">{r.totalQuestions}</td>
                    <td className="px-6 py-4.5">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${getGradeStyle(r.score)}`}>
                        {r.score >= 80 ? 'Excellent' : r.score >= 60 ? 'Good' : r.score >= 40 ? 'Fair' : 'Needs Work'}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-sm text-slate-400">{formatDate(r.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default History;
