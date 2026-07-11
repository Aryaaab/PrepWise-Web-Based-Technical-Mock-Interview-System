import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiUser, FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, FiAlertCircle, FiCheck } from 'react-icons/fi';
import { API_BASE } from '../config';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email address';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) newErrors.password = 'Password must contain uppercase, lowercase, and number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const getPasswordStrength = () => {
    const p = formData.password;
    if (p.length === 0) return { label: '', color: '', width: '0%', checks: [] };
    const checks = [
      { test: p.length >= 8, text: '8+ characters' },
      { test: /[A-Z]/.test(p), text: 'Uppercase letter' },
      { test: /[a-z]/.test(p), text: 'Lowercase letter' },
      { test: /\d/.test(p), text: 'Number' },
      { test: /[!@#$%^&*]/.test(p), text: 'Special character' },
    ];
    const passed = checks.filter(c => c.test).length;
    if (passed < 2) return { label: 'Weak', color: 'bg-red-500', width: '33%', checks };
    if (passed < 4) return { label: 'Medium', color: 'bg-yellow-500', width: '66%', checks };
    return { label: 'Strong', color: 'bg-green-500', width: '100%', checks };
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/api/auth/register`, formData);
      navigate('/login');
    } catch (err) {
      setErrors({ general: err.response?.data?.message || 'Registration failed. Please try again.' });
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
          <h1 className="text-5xl font-bold leading-[1.15] mb-7 animate-fadeIn">Start Your Placement Journey</h1>
          <p className="text-indigo-200 text-xl leading-relaxed mb-10 animate-slideIn">Join thousands of students preparing smarter with AI-powered interview practice and comprehensive study materials.</p>
          <div className="space-y-5">
            {[
              { icon: '🚀', text: 'AI-Powered Mock Interviews' },
              { icon: '📚', text: 'Curated Study Resources' },
              { icon: '📊', text: 'Progress Tracking & Analytics' },
              { icon: '🎯', text: 'Placement-Ready Skills' }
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

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md animate-fadeIn">
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">P</div>
            <span className="text-2xl font-bold text-slate-800 tracking-tight">PrepWise</span>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-3">Create your account</h2>
            <p className="text-slate-500 text-lg">Join the community of successful placement candidates</p>
          </div>

          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl text-sm mb-7 flex items-center gap-2.5 animate-fadeIn font-medium">
              <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-4 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all duration-200 bg-white ${
                    errors.name ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="John Doe"
                />
              </div>
              {errors.name && <p className="text-red-600 text-xs mt-2 flex items-center gap-1.5 font-medium"><FiAlertCircle className="w-3 h-3" />{errors.name}</p>}
            </div>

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
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
              {formData.password && (
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-xs text-slate-500 font-medium">Password strength:</span>
                    <span className={`text-xs font-bold ${
                      strength.label === 'Weak' ? 'text-red-600' :
                      strength.label === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                    }`}>{strength.label}</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                    <div className={`h-full rounded-full transition-all duration-300 ${strength.color}`} style={{ width: strength.width }}></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {strength.checks.map((check, i) => (
                      <div key={i} className={`flex items-center gap-1.5 text-xs font-medium ${check.test ? 'text-green-600' : 'text-slate-400'}`}>
                        {check.test ? <FiCheck className="w-3.5 h-3.5" /> : <div className="w-3.5 h-3.5 rounded-full border-[1.5px] border-current"></div>}
                        {check.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {errors.password && <p className="text-red-600 text-xs mt-2 flex items-center gap-1.5 font-medium"><FiAlertCircle className="w-3 h-3" />{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating account...
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-10">
            <p className="text-slate-500 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
