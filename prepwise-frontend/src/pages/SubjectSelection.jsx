import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { FiArrowRight } from 'react-icons/fi';

const subjects = [
  { code: 'OS', name: 'Operating Systems', icon: '🖥️', desc: 'Processes, threads, memory management, scheduling algorithms', color: 'from-indigo-500 to-indigo-600', border: 'hover:border-indigo-300' },
  { code: 'DBMS', name: 'Database Management', icon: '🗄️', desc: 'SQL, normalization, ACID properties, indexing & joins', color: 'from-teal-500 to-teal-600', border: 'hover:border-teal-300' },
  { code: 'CN', name: 'Computer Networks', icon: '🌐', desc: 'OSI model, TCP/UDP, DNS, HTTP/HTTPS protocols', color: 'from-amber-500 to-amber-600', border: 'hover:border-amber-300' },
  { code: 'OOPS', name: 'Object-Oriented Programming', icon: '🧩', desc: 'Encapsulation, inheritance, polymorphism, abstraction', color: 'from-purple-500 to-purple-600', border: 'hover:border-purple-300' },
  { code: 'DSA', name: 'Data Structures & Algorithms', icon: '📊', desc: 'Arrays, trees, graphs, sorting, time complexity', color: 'from-rose-500 to-rose-600', border: 'hover:border-rose-300' },
];

function SubjectSelection() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="animate-fadeIn space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-800 mb-3">AI Mock Interview</h1>
          <p className="text-slate-500 text-base leading-relaxed">Select a subject to begin your mock interview session. Our AI will generate relevant technical questions for you.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((subject) => (
            <button
              key={subject.code}
              onClick={() => navigate(`/interview/${subject.code}`)}
              className={`bg-white rounded-2xl border-2 border-slate-200 ${subject.border} p-7 text-left transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 group hover:-translate-y-1`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${subject.color} rounded-2xl flex items-center justify-center mb-5 text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {subject.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-2">{subject.name}</h3>
              <p className="text-sm text-slate-500 mb-5 leading-relaxed">{subject.desc}</p>
              <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                <span>Start Interview</span><FiArrowRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default SubjectSelection;
