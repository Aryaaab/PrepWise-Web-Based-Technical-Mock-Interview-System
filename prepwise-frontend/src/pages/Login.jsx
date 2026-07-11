import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { API_BASE } from '../config';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/api/auth/login`, formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userName', res.data.name);
      localStorage.setItem('userId', res.data._id);
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      setErrors({ general: err.response?.data?.message || 'Login failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white flex-col justify-center px-12 lg:px-16 xl:px-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-3.5 mb-10">
            <div className="w-13 h-13 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg shadow-indigo-900/20" style={{width: '52px', height: '52px'}}>P</div>
            <span className="text-3xl font-bold tracking-tight">PrepWise</span>
          </div>
          <h1 className="text-5xl font-bold leading-[1.15] mb-7 animate-fadeIn">Master Your Technical Interviews</h1>
          <p className="text-indigo-200 text-xl leading-relaxed mb-10 animate-slideIn">AI-powered mock interviews, curated study materials, and performance analytics — all in one platform.</p>
          <div className="space-y-5">
            {[
              { icon: '🎯', text: 'AI Mock Interviews with Voice & Text' },
              { icon: '📊', text: 'Smart Answer Evaluation & Feedback' },
              { icon: '📈', text: 'Track Your Progress Over Time' },
              { icon: '🎓', text: 'Placement-Ready Preparation' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center text-lg">{item.icon}</div>
                <span className="text-indigo-100 text-base font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Floating elements */}
        <div className="absolute top-20 right-20 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-28 h-28 bg-purple-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 right-10 w-20 h-20 bg-indigo-400/10 rounded-full blur-lg"></div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md animate-fadeIn">
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">P</div>
            <span className="text-2xl font-bold text-slate-800 tracking-tight">PrepWise</span>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-3">Welcome back</h2>
            <p className="text-slate-500 text-lg">Sign in to continue your preparation journey</p>
          </div>

          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl text-sm mb-7 flex items-center gap-2.5 animate-fadeIn font-medium">
              <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-4 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all duration-200 bg-white ${
                    errors.email ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="text-red-600 text-xs mt-2 flex items-center gap-1.5 font-medium"><FiAlertCircle className="w-3 h-3" />{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-12 py-4 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all duration-200 bg-white ${
                    errors.password ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-600 text-xs mt-2 flex items-center gap-1.5 font-medium"><FiAlertCircle className="w-3 h-3" />{errors.password}</p>}
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">Forgot password?</Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-10">
            <p className="text-slate-500 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">Create account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
