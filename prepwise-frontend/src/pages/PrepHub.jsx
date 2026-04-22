import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBook, FiMap, FiFileText, FiMic, FiArrowRight, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import Layout from '../components/Layout';

const tabs = [
  { id: 'study', label: 'Study Material', icon: FiBook },
  { id: 'roadmaps', label: 'Roadmaps', icon: FiMap },
  { id: 'pyqs', label: 'PYQs', icon: FiFileText },
  { id: 'mock', label: 'AI Mock Interview', icon: FiMic },
];

/* ===== Study Material Data ===== */
const studyData = {
  OS: { title: 'Operating Systems', topics: [
    { name: 'Process Management', points: ['Process vs Thread', 'Process states & lifecycle', 'Context switching', 'Inter-process communication (IPC)', 'Process scheduling algorithms (FCFS, SJF, Round Robin, Priority)'] },
    { name: 'Memory Management', points: ['Paging and segmentation', 'Virtual memory', 'Page replacement algorithms (FIFO, LRU, Optimal)', 'Thrashing', 'Memory allocation strategies'] },
    { name: 'Deadlocks', points: ['Conditions for deadlock (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait)', 'Deadlock prevention, avoidance, detection', 'Banker\'s algorithm', 'Resource allocation graph'] },
    { name: 'File Systems', points: ['File organization methods', 'Directory structure', 'Disk scheduling algorithms (FCFS, SSTF, SCAN, C-SCAN)', 'File allocation methods'] },
  ]},
  DBMS: { title: 'Database Management Systems', topics: [
    { name: 'Relational Model', points: ['Keys (Primary, Foreign, Candidate, Super)', 'Relational algebra', 'Integrity constraints', 'ER diagrams'] },
    { name: 'Normalization', points: ['Functional dependencies', '1NF, 2NF, 3NF, BCNF', 'Decomposition techniques', 'Anomalies (Insert, Update, Delete)'] },
    { name: 'Transactions & Concurrency', points: ['ACID properties', 'Serializability', 'Locking protocols (2PL)', 'Timestamp ordering', 'Deadlock handling'] },
    { name: 'SQL & Indexing', points: ['DDL, DML, DCL commands', 'Joins (Inner, Outer, Cross)', 'Subqueries and views', 'B-tree and B+ tree indexing', 'Hashing techniques'] },
  ]},
  CN: { title: 'Computer Networks', topics: [
    { name: 'Network Models', points: ['OSI 7-layer model', 'TCP/IP model', 'Comparison between OSI and TCP/IP', 'Protocols at each layer'] },
    { name: 'Transport Layer', points: ['TCP vs UDP', 'Three-way handshake', 'Flow control and congestion control', 'Sliding window protocol'] },
    { name: 'Network Layer', points: ['IP addressing (IPv4, IPv6)', 'Subnetting and CIDR', 'Routing algorithms (Distance Vector, Link State)', 'NAT and DHCP'] },
    { name: 'Application Layer', points: ['HTTP/HTTPS', 'DNS resolution', 'FTP, SMTP, POP3', 'SSL/TLS encryption'] },
  ]},
  OOPS: { title: 'Object-Oriented Programming', topics: [
    { name: 'Core Concepts', points: ['Classes and Objects', 'Encapsulation — data hiding with access modifiers', 'Abstraction — abstract classes and interfaces', 'Inheritance — single, multiple, multilevel, hierarchical', 'Polymorphism — compile-time (overloading) vs runtime (overriding)'] },
    { name: 'Advanced Concepts', points: ['Virtual functions and vtable', 'Friend functions and classes', 'Operator overloading', 'Templates and generics', 'SOLID principles'] },
    { name: 'Design Patterns', points: ['Singleton, Factory, Observer patterns', 'Constructor and destructor', 'Copy constructor and deep vs shallow copy', 'Memory management in OOP'] },
  ]},
  DSA: { title: 'Data Structures & Algorithms', topics: [
    { name: 'Linear Data Structures', points: ['Arrays — operations and time complexity', 'Linked Lists — singly, doubly, circular', 'Stacks — applications (expression evaluation, function calls)', 'Queues — circular queue, priority queue, deque'] },
    { name: 'Non-Linear Structures', points: ['Trees — binary tree, BST, AVL, heap', 'Tree traversals (Inorder, Preorder, Postorder)', 'Graphs — BFS, DFS, representations', 'Shortest path (Dijkstra, Bellman-Ford)', 'MST (Prim, Kruskal)'] },
    { name: 'Algorithms', points: ['Sorting — Bubble, Selection, Insertion, Merge, Quick, Heap', 'Searching — Linear, Binary', 'Dynamic Programming — Knapsack, LCS, LIS', 'Greedy algorithms', 'Time and Space complexity — Big-O notation'] },
  ]},
};

/* ===== Roadmap Data ===== */
const roadmapSteps = [
  { step: 1, title: 'Strengthen CS Fundamentals', desc: 'Master OS, DBMS, CN, OOPS — spend 2-3 weeks per subject', status: 'Foundation' },
  { step: 2, title: 'Learn DSA Basics', desc: 'Arrays, Strings, Linked Lists, Stacks, Queues — focus on implementation', status: 'Core DSA' },
  { step: 3, title: 'Intermediate DSA', desc: 'Trees, Graphs, Hashing, Heaps — solve 50+ problems per topic', status: 'Problem Solving' },
  { step: 4, title: 'Advanced DSA', desc: 'Dynamic Programming, Greedy, Backtracking — practice on coding platforms', status: 'Advanced' },
  { step: 5, title: 'System Design Basics', desc: 'Scalability, load balancing, database design — understand high-level architecture', status: 'Design' },
  { step: 6, title: 'Mock Interviews', desc: 'Practice verbal communication — use PrepWise AI Mock Interview to simulate real interviews', status: 'Practice' },
  { step: 7, title: 'Aptitude & HR Prep', desc: 'Quantitative aptitude, logical reasoning, HR questions — round out your preparation', status: 'Final Prep' },
];

/* ===== PYQ Data ===== */
const pyqData = [
  { company: 'Amazon', subjects: ['DSA', 'OS', 'DBMS'], questions: ['Explain LRU cache implementation', 'Difference between process and thread', 'What is normalization? Explain 3NF'] },
  { company: 'TCS', subjects: ['CN', 'OOPS', 'DBMS'], questions: ['Explain TCP 3-way handshake', 'What are the 4 pillars of OOP?', 'Difference between WHERE and HAVING'] },
  { company: 'Infosys', subjects: ['OS', 'DSA', 'CN'], questions: ['What is deadlock? How to prevent it?', 'Explain BFS vs DFS', 'What is DNS and how does it work?'] },
  { company: 'Wipro', subjects: ['OOPS', 'DBMS', 'OS'], questions: ['Explain polymorphism with examples', 'What are ACID properties?', 'What is virtual memory?'] },
  { company: 'Google', subjects: ['DSA', 'OS'], questions: ['Design a LRU cache with O(1) operations', 'Explain memory management in modern OS', 'Implement a thread-safe queue'] },
];

function PrepHub() {
  const [activeTab, setActiveTab] = useState('study');
  const [openSubject, setOpenSubject] = useState('OS');
  const [openTopics, setOpenTopics] = useState({});
  const navigate = useNavigate();

  const toggleTopic = (key) => setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <Layout>
      <div className="animate-fadeIn space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Prep Hub</h1>
          <p className="text-slate-500 text-lg leading-relaxed">Everything you need for placement preparation — comprehensive study materials, structured roadmaps, previous year questions, and AI-powered mock interviews.</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center">
          <div className="flex bg-white rounded-2xl p-1.5 w-fit shadow-lg shadow-slate-200/50 border border-slate-200/60">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}>
                <tab.icon className="w-4.5 h-4.5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Study Material */}
        {activeTab === 'study' && (
          <div className="space-y-6">
            <div className="flex gap-2.5 flex-wrap justify-center">
              {Object.keys(studyData).map(s => (
                <button key={s} onClick={() => setOpenSubject(s)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${openSubject === s ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-indigo-200'}`}>
                  {s}
                </button>
              ))}
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-800">{studyData[openSubject]?.title}</h3>
                <p className="text-sm text-slate-400 mt-0.5">{studyData[openSubject]?.topics.length} topics</p>
              </div>
              {studyData[openSubject]?.topics.map((topic, i) => {
                const key = `${openSubject}-${i}`;
                return (
                  <div key={i}>
                    <button onClick={() => toggleTopic(key)} className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-slate-50/80 transition-all duration-200">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 text-xs font-bold">{i + 1}</div>
                        <span className="font-semibold text-sm text-slate-700">{topic.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">{topic.points.length} points</span>
                        {openTopics[key] ? <FiChevronUp className="w-4 h-4 text-slate-400" /> : <FiChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>
                    {openTopics[key] && (
                      <ul className="px-6 pb-5 space-y-2.5 animate-fadeIn ml-11">
                        {topic.points.map((p, j) => (
                          <li key={j} className="text-sm text-slate-600 flex items-start gap-3 leading-relaxed">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 shrink-0"></span>{p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Roadmaps */}
        {activeTab === 'roadmaps' && (
          <div className="space-y-4 max-w-3xl mx-auto">
            {roadmapSteps.map((step, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 flex items-start gap-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-0.5">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md shadow-indigo-200">
                  {step.step}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-bold text-base text-slate-800">{step.title}</h4>
                    <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-semibold">{step.status}</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
                {i < roadmapSteps.length - 1 && (
                  <div className="hidden md:block absolute -bottom-4 left-9 w-0.5 h-4 bg-indigo-200"></div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PYQs */}
        {activeTab === 'pyqs' && (
          <div className="grid md:grid-cols-2 gap-5">
            {pyqData.map((company, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-7 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-lg font-bold text-slate-600">
                      {company.company.charAt(0)}
                    </div>
                    <h4 className="font-bold text-base text-slate-800">{company.company}</h4>
                  </div>
                  <div className="flex gap-1.5">
                    {company.subjects.map(s => (
                      <span key={s} className="text-[11px] bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full font-semibold">{s}</span>
                    ))}
                  </div>
                </div>
                <ul className="space-y-3">
                  {company.questions.map((q, j) => (
                    <li key={j} className="text-sm text-slate-600 flex items-start gap-3 p-3 bg-slate-50/50 rounded-xl leading-relaxed">
                      <span className="text-indigo-500 font-bold text-xs mt-0.5 min-w-[16px]">{j + 1}.</span>{q}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Mock Interview redirect */}
        {activeTab === 'mock' && (
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl border border-indigo-200/60 p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-300">
                <FiMic className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mb-4">AI Mock Interview</h3>
              <p className="text-slate-600 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Experience realistic technical interviews with our AI-powered system. Practice with voice or text input, receive detailed feedback, and track your improvement over time.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
                {[
                  { icon: '🎤', title: 'Voice & Text Input', desc: 'Choose your preferred input method' },
                  { icon: '🤖', title: 'AI Evaluation', desc: 'Get intelligent feedback and scores' },
                  { icon: '📊', title: 'Progress Tracking', desc: 'Monitor your improvement journey' }
                ].map((feature, i) => (
                  <div key={i} className="bg-white/80 backdrop-blur rounded-2xl p-7 shadow-lg border border-white/50">
                    <div className="text-3xl mb-4">{feature.icon}</div>
                    <h4 className="font-bold text-slate-800 mb-2">{feature.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/subjects')}
                className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl text-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-xl shadow-indigo-200 hover:shadow-2xl transform hover:-translate-y-1">
                <span>Start AI Mock Interview</span>
                <FiArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default PrepHub;
