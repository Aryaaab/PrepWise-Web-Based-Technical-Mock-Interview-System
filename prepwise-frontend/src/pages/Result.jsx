import { useLocation, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiAlertCircle, FiArrowRight, FiRotateCcw, FiClock, FiAward, FiBook, FiBarChart2 } from 'react-icons/fi';
import Layout from '../components/Layout';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  if (!result) {
    return (
      <Layout>
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <FiBarChart2 className="w-8 h-8 text-slate-300" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-3">No Results Found</h2>
          <p className="text-slate-500 mb-8 text-base">Complete an interview to see your results here.</p>
          <button onClick={() => navigate('/subjects')} className="px-8 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all duration-200 shadow-md shadow-indigo-200">
            Start Interview
          </button>
        </div>
      </Layout>
    );
  }

  const getGrade = (score) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-green-600', bg: 'bg-green-50', ring: 'ring-green-500', gradient: 'from-green-500 to-emerald-500' };
    if (score >= 60) return { label: 'Good', color: 'text-indigo-600', bg: 'bg-indigo-50', ring: 'ring-indigo-500', gradient: 'from-indigo-500 to-blue-500' };
    if (score >= 40) return { label: 'Fair', color: 'text-amber-600', bg: 'bg-amber-50', ring: 'ring-amber-500', gradient: 'from-amber-500 to-orange-500' };
    return { label: 'Needs Work', color: 'text-red-600', bg: 'bg-red-50', ring: 'ring-red-500', gradient: 'from-red-500 to-rose-500' };
  };

  const grade = getGrade(result.score);
  const allStrengths = [...new Set(result.answers.flatMap(a => a.strengths || []))].slice(0, 4);
  const allImprovements = [...new Set(result.answers.flatMap(a => a.improvements || []))].slice(0, 4);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto animate-fadeIn space-y-10">
        {/* Score header */}
        <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl border border-slate-200/80 p-12 text-center relative overflow-hidden shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-purple-50/30"></div>
          <div className="relative z-10">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold mb-5">
                <FiAward className="w-4 h-4" />
                Interview Complete
              </span>
              <h1 className="text-4xl font-bold text-slate-800 mb-3">{result.subject} Interview Results</h1>
              <p className="text-slate-500 text-lg">{result.totalQuestions} questions answered • {new Date().toLocaleDateString('en-IN', { 
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
              })}</p>
            </div>

            <div className={`w-36 h-36 rounded-full mx-auto flex flex-col items-center justify-center ring-8 ${grade.ring} ${grade.bg} shadow-2xl mb-8`}>
              <span className={`text-5xl font-bold ${grade.color}`}>{result.score}%</span>
              <span className={`text-sm font-semibold ${grade.color} mt-1`}>{grade.label}</span>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
              <div className="text-center bg-white/60 backdrop-blur rounded-xl p-4">
                <div className="text-2xl font-bold text-slate-800">{result.totalQuestions}</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Questions</div>
              </div>
              <div className="text-center bg-white/60 backdrop-blur rounded-xl p-4">
                <div className="text-2xl font-bold text-green-600">{allStrengths.length}</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Strengths</div>
              </div>
              <div className="text-center bg-white/60 backdrop-blur rounded-xl p-4">
                <div className="text-2xl font-bold text-amber-600">{allImprovements.length}</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Improve</div>
              </div>
            </div>
          </div>
        </div>

        {/* Strengths & Improvements */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300">
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <FiCheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Your Strengths</h3>
                <p className="text-sm text-slate-400 mt-0.5">What you did well</p>
              </div>
            </div>
            <ul className="space-y-3.5">
              {allStrengths.map((s, i) => (
                <li key={i} className="flex items-start gap-3 p-4 bg-green-50/70 rounded-xl border border-green-100/50">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FiCheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-slate-700 leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300">
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <FiAlertCircle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Areas to Improve</h3>
                <p className="text-sm text-slate-400 mt-0.5">Focus on these for better results</p>
              </div>
            </div>
            <ul className="space-y-3.5">
              {allImprovements.map((s, i) => (
                <li key={i} className="flex items-start gap-3 p-4 bg-amber-50/70 rounded-xl border border-amber-100/50">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FiAlertCircle className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="text-sm text-slate-700 leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Per-question breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
          <div className="flex items-center gap-3.5 mb-8">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <FiClock className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Question Breakdown</h3>
              <p className="text-sm text-slate-400 mt-0.5">Detailed analysis of your responses</p>
            </div>
          </div>
          <div className="space-y-5">
            {result.answers.map((ans, i) => {
              const g = getGrade(ans.score);
              return (
                <details key={i} className="bg-slate-50/80 rounded-2xl border border-slate-200/60 group overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none hover:bg-slate-100/80 transition-all duration-200">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${g.bg} ${g.color} shadow-sm`}>
                        {ans.score}
                      </div>
                      <div>
                        <p className="text-base font-semibold text-slate-800 line-clamp-2">Q{i + 1}: {ans.questionText}</p>
                        <p className="text-sm text-slate-400 mt-1">{g.label} • {ans.matchedKeywords.length}/{ans.expectedKeywords.length} keywords matched</p>
                      </div>
                    </div>
                    <FiArrowRight className="w-5 h-5 text-slate-400 group-open:rotate-90 transition-transform duration-200" />
                  </summary>
                  <div className="px-6 pb-6 space-y-5 border-t border-slate-200/60 pt-5">
                    <div>
                      <p className="text-sm font-bold text-slate-700 mb-3">Your Answer</p>
                      <p className="text-sm text-slate-600 bg-white rounded-xl p-5 border border-slate-200 leading-relaxed">{ans.userAnswer || 'No answer provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700 mb-3">Keyword Analysis</p>
                      <div className="flex flex-wrap gap-2.5">
                        {ans.expectedKeywords.map((kw, j) => (
                          <span key={j} className={`px-3.5 py-2 rounded-xl text-xs font-semibold border
                            ${ans.matchedKeywords.includes(kw) 
                              ? 'bg-green-50 text-green-800 border-green-200' 
                              : 'bg-red-50 text-red-800 border-red-200'}`}>
                            {ans.matchedKeywords.includes(kw) ? '✓' : '✗'} {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-100">
                      <p className="text-sm font-bold text-indigo-800 mb-2">AI Feedback</p>
                      <p className="text-sm text-indigo-700 leading-relaxed">{ans.feedback}</p>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-4">
          <button onClick={() => navigate('/subjects')} 
            className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-2xl text-base font-bold transition-all duration-300 shadow-xl shadow-indigo-200 hover:shadow-2xl transform hover:-translate-y-1">
            <FiRotateCcw className="w-5 h-5" />
            <span>Practice Again</span>
          </button>
          <button onClick={() => navigate('/history')} 
            className="flex items-center gap-3 px-10 py-4 border-2 border-slate-200 text-slate-700 rounded-2xl text-base font-bold hover:bg-slate-50 transition-all duration-200">
            <FiClock className="w-5 h-5" />
            <span>View History</span>
          </button>
          <button onClick={() => navigate('/prep-hub')} 
            className="flex items-center gap-3 px-10 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl text-base font-bold hover:bg-slate-50 transition-all duration-200">
            <FiBook className="w-5 h-5" />
            <span>Study More</span>
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default Result;
