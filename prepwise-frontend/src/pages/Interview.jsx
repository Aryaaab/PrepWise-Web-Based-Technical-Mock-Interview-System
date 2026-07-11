import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiMic, FiMicOff, FiType, FiClock, FiHash, FiChevronRight, FiSend, FiTrash2 } from 'react-icons/fi';
import Layout from '../components/Layout';
import { API_BASE } from '../config';

function Interview() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [inputMode, setInputMode] = useState('voice');
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [speakingDuration, setSpeakingDuration] = useState(0);
  const [timer, setTimer] = useState(0);

  const recognitionRef = useRef(null);
  const speakingTimerRef = useRef(null);
  const questionTimerRef = useRef(null);

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    fetchQuestions();
    return () => {
      clearInterval(speakingTimerRef.current);
      clearInterval(questionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setTimer(0);
    questionTimerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(questionTimerRef.current);
  }, [currentIndex]);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/interview/questions/${subject}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setQuestions(res.data);
    } catch (err) {
      setError('Failed to load questions.');
    } finally {
      setLoading(false);
    }
  };

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setError('Speech recognition not supported. Use Chrome or switch to text mode.'); return; }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let final = '', interim = '';
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) final += event.results[i][0].transcript + ' ';
        else interim += event.results[i][0].transcript;
      }
      setTranscript(final + interim);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => { setIsRecording(false); clearInterval(speakingTimerRef.current); };

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
    setSpeakingDuration(0);
    speakingTimerRef.current = setInterval(() => setSpeakingDuration(d => d + 1), 1000);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
    clearInterval(speakingTimerRef.current);
  };

  const wordCount = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;

  const saveAndNext = () => {
    if (isRecording) stopRecording();
    const updated = [...answers, { questionId: questions[currentIndex]._id, userAnswer: transcript }];
    setAnswers(updated);
    setTranscript('');
    setSpeakingDuration(0);
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
    else submitAll(updated);
  };

  const submitAll = async (allAnswers) => {
    setSubmitting(true);
    try {
      const res = await axios.post(`${API_BASE}/api/interview/evaluate`,
        { subject, answers: allAnswers },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/result', { state: { result: res.data } });
    } catch (err) {
      setError('Submission failed. Please try again.');
      setSubmitting(false);
    }
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-indigo-200 border-t-indigo-600"></div>
          <span className="text-sm text-slate-500 font-medium">Loading questions...</span>
        </div>
      </div>
    </Layout>
  );

  if (error && questions.length === 0) return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-200 text-sm font-medium">{error}</div>
      </div>
    </Layout>
  );

  const q = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto animate-fadeIn space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 mb-1">{subject} Mock Interview</h1>
            <p className="text-sm text-slate-400">Question {currentIndex + 1} of {questions.length}</p>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <FiClock className="w-4 h-4 text-indigo-500" />
            <span className="font-mono font-semibold">{formatTime(timer)}</span>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-slate-500">Progress</span>
            <span className="text-xs font-bold text-indigo-600">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
            Question {currentIndex + 1}
          </span>
          <p className="text-lg font-medium text-slate-800 mt-4 leading-relaxed">{q.questionText}</p>
        </div>

        {/* Input mode toggle */}
        <div className="flex bg-white rounded-xl p-1.5 w-fit border border-slate-200 shadow-sm">
          <button onClick={() => setInputMode('voice')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${inputMode === 'voice' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'text-slate-500 hover:text-slate-700'}`}>
            <FiMic className="w-4 h-4" /> Voice Input
          </button>
          <button onClick={() => setInputMode('text')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${inputMode === 'text' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'text-slate-500 hover:text-slate-700'}`}>
            <FiType className="w-4 h-4" /> Text Input
          </button>
        </div>

        {/* Voice input */}
        {inputMode === 'voice' && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 space-y-5 shadow-sm">
            <div className="flex items-center justify-center">
              <button onClick={isRecording ? stopRecording : startRecording}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg
                  ${isRecording ? 'bg-red-500 text-white animate-pulse-ring shadow-red-200' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 shadow-indigo-100 hover:scale-110'}`}>
                {isRecording ? <FiMicOff className="w-7 h-7" /> : <FiMic className="w-7 h-7" />}
              </button>
            </div>
            <p className="text-center text-sm text-slate-500 font-medium">
              {isRecording ? 'Recording — speak your answer clearly...' : 'Click the microphone to start recording'}
            </p>

            {(isRecording || transcript) && (
              <div className="flex justify-center gap-8">
                {[
                  { value: formatTime(speakingDuration), label: 'Duration' },
                  { value: wordCount, label: 'Words' },
                  { value: wordCount >= 30 ? 'High' : wordCount >= 10 ? 'Medium' : 'Low', label: 'Confidence' },
                ].map((m, i) => (
                  <div key={i} className="text-center bg-slate-50 px-5 py-3 rounded-xl">
                    <p className="text-lg font-bold text-slate-800">{m.value}</p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            )}

            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Your spoken answer will appear here. You can also edit it before submitting..."
              rows={5}
              className="w-full border border-slate-200 rounded-xl px-5 py-4 text-sm text-slate-700 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none leading-relaxed"
            />
          </div>
        )}

        {/* Text input */}
        {inputMode === 'text' && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 space-y-4 shadow-sm">
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Type your answer here..."
              rows={7}
              className="w-full border border-slate-200 rounded-xl px-5 py-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none leading-relaxed"
            />
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5"><FiHash className="w-3.5 h-3.5" />{wordCount} words</span>
              <span>{transcript.length} characters</span>
            </div>
          </div>
        )}

        {error && <div className="bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl text-sm font-medium">{error}</div>}

        {/* Actions */}
        {submitting ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-indigo-200 border-t-indigo-600 mx-auto mb-3"></div>
            <span className="text-slate-500 font-medium">Evaluating your answers...</span>
          </div>
        ) : (
          <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
            <button onClick={() => setTranscript('')} disabled={!transcript}
              className="flex items-center gap-2 px-5 py-2.5 text-sm text-slate-500 hover:text-red-500 rounded-xl transition-all duration-200 disabled:opacity-30 font-medium hover:bg-red-50">
              <FiTrash2 className="w-4 h-4" /> Clear
            </button>
            <button onClick={saveAndNext} disabled={!transcript.trim()}
              className="flex items-center gap-2.5 px-7 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-xl text-sm font-bold transition-all duration-300 disabled:opacity-40 shadow-lg shadow-indigo-200 hover:shadow-xl">
              {currentIndex < questions.length - 1 ? (
                <><span>Next Question</span><FiChevronRight className="w-4 h-4" /></>
              ) : (
                <><span>Submit All</span><FiSend className="w-4 h-4" /></>
              )}
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Interview;
