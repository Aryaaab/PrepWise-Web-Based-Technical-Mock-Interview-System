import { useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { FiPlay, FiTrash2, FiCopy, FiCode, FiCheck } from 'react-icons/fi';
import Layout from '../components/Layout';

const problems = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', desc: 'Given an array of integers and a target, return indices of two numbers that add up to the target.', template: '// Write your solution here\nfunction twoSum(nums, target) {\n  // Your code\n}\n\n// Example: twoSum([2, 7, 11, 15], 9) => [0, 1]' },
  { id: 2, title: 'Reverse String', difficulty: 'Easy', desc: 'Write a function that reverses a string.', template: '// Write your solution here\nfunction reverseString(str) {\n  // Your code\n}\n\n// Example: reverseString("hello") => "olleh"' },
  { id: 3, title: 'Palindrome Check', difficulty: 'Easy', desc: 'Check if a given string is a palindrome (reads same forwards and backwards).', template: '// Write your solution here\nfunction isPalindrome(str) {\n  // Your code\n}\n\n// Example: isPalindrome("racecar") => true' },
  { id: 4, title: 'FizzBuzz', difficulty: 'Easy', desc: 'Print numbers 1 to n. For multiples of 3 print "Fizz", for 5 print "Buzz", for both print "FizzBuzz".', template: '// Write your solution here\nfunction fizzBuzz(n) {\n  // Your code\n}\n\n// Example: fizzBuzz(15)' },
  { id: 5, title: 'Find Maximum', difficulty: 'Easy', desc: 'Find the maximum element in an array without using built-in functions.', template: '// Write your solution here\nfunction findMax(arr) {\n  // Your code\n}\n\n// Example: findMax([3, 1, 4, 1, 5, 9]) => 9' },
  { id: 6, title: 'Binary Search', difficulty: 'Medium', desc: 'Implement binary search on a sorted array. Return the index if found, -1 otherwise.', template: '// Write your solution here\nfunction binarySearch(arr, target) {\n  // Your code\n}\n\n// Example: binarySearch([1, 3, 5, 7, 9], 5) => 2' },
];

function CodingPractice() {
  const [selected, setSelected] = useState(problems[0]);
  const [code, setCode] = useState(problems[0].template);
  const [output, setOutput] = useState('');
  const [lang, setLang] = useState('javascript');
  const [copied, setCopied] = useState(false);

  const handleProblemSelect = (p) => {
    setSelected(p);
    setCode(p.template);
    setOutput('');
  };

  const runCode = () => {
    try {
      let logs = [];
      const mockConsole = { log: (...args) => logs.push(args.join(' ')) };
      const fn = new Function('console', code);
      fn(mockConsole);
      setOutput(logs.length > 0 ? logs.join('\n') : 'Code executed successfully. (No console.log output)');
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDifficultyColor = (d) => {
    if (d === 'Easy') return 'bg-green-50 text-green-700 border-green-200';
    if (d === 'Medium') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-red-50 text-red-700 border-red-200';
  };

  return (
    <Layout>
      <div className="animate-fadeIn space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Coding Practice</h1>
          <p className="text-slate-500 text-lg leading-relaxed">Sharpen your programming skills with interactive coding challenges. Practice algorithms, data structures, and problem-solving techniques.</p>
        </div>

        <div className="grid lg:grid-cols-[340px_1fr] gap-8">
          {/* Problem list */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm h-fit overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <FiCode className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700">Coding Problems</p>
                  <p className="text-xs text-slate-400">{problems.length} challenges</p>
                </div>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {problems.map(p => (
                <button key={p.id} onClick={() => handleProblemSelect(p)}
                  className={`w-full text-left px-6 py-4.5 hover:bg-slate-50/80 transition-all duration-200 flex items-center justify-between group
                    ${selected.id === p.id ? 'bg-indigo-50/50 border-l-[3px] border-l-indigo-500' : 'border-l-[3px] border-l-transparent'}`}>
                  <div className="flex-1">
                    <span className={`text-sm font-semibold block mb-1.5 ${selected.id === p.id ? 'text-indigo-700' : 'text-slate-800'}`}>{p.title}</span>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${getDifficultyColor(p.difficulty)}`}>
                      {p.difficulty}
                    </span>
                  </div>
                  {selected.id === p.id && <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>}
                </button>
              ))}
            </div>
          </div>

          {/* Editor area */}
          <div className="space-y-6">
            {/* Problem description */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-2xl font-bold text-slate-800">{selected.title}</h3>
                <span className={`text-sm font-semibold px-4 py-2 rounded-xl border ${getDifficultyColor(selected.difficulty)}`}>{selected.difficulty}</span>
              </div>
              <p className="text-slate-600 text-base leading-relaxed">{selected.desc}</p>
            </div>

            {/* Language selector + actions */}
            <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold text-slate-700">Language:</span>
                  <select value={lang} onChange={(e) => setLang(e.target.value)}
                    className="text-sm border border-slate-200 rounded-xl px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition font-medium text-slate-700">
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2.5">
                <button onClick={copyCode}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-all duration-200 border border-slate-200 font-medium">
                  {copied ? <FiCheck className="w-4 h-4 text-green-600" /> : <FiCopy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button onClick={() => { setCode(selected.template); setOutput(''); }}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-all duration-200 border border-slate-200 font-medium">
                  <FiTrash2 className="w-4 h-4" /> Reset
                </button>
                <button onClick={runCode}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl text-sm font-bold transition-all duration-300 shadow-lg shadow-green-200 hover:shadow-xl transform hover:-translate-y-0.5">
                  <FiPlay className="w-4 h-4" /> Run Code
                </button>
              </div>
            </div>

            {/* Code editor */}
            <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
              <CodeMirror
                value={code}
                height="400px"
                theme={vscodeDark}
                extensions={[lang === 'javascript' ? javascript() : python()]}
                onChange={(val) => setCode(val)}
                className="text-base"
              />
            </div>

            {/* Output */}
            <div className="bg-slate-900 rounded-2xl p-7 shadow-lg">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-sm font-bold text-slate-300 uppercase tracking-wider">Console Output</p>
              </div>
              <pre className="text-sm text-green-400 font-mono whitespace-pre-wrap min-h-[80px] leading-relaxed">
                {output || 'Click "Run Code" to execute your solution and see the output here...'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default CodingPractice;
