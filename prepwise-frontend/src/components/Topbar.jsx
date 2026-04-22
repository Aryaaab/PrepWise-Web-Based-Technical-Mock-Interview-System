import { useNavigate, useLocation } from 'react-router-dom';
import { FiLogOut, FiUser, FiMenu, FiChevronRight } from 'react-icons/fi';

const pageNames = {
  '/dashboard': 'Dashboard',
  '/subjects': 'AI Mock Interview',
  '/prep-hub': 'Prep Hub',
  '/coding': 'Coding Practice',
  '/history': 'Interview History',
};

function Topbar({ onMenuClick, isMobile }) {
  const navigate = useNavigate();
  const location = useLocation();
  const userName = localStorage.getItem('userName') || 'User';

  const currentPage = Object.entries(pageNames).find(
    ([path]) => location.pathname === path || location.pathname.startsWith(path + '/')
  );

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  return (
    <header className="h-[72px] bg-white/80 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-5 sm:px-8 lg:px-10 sticky top-0 z-30 shadow-sm shadow-slate-100/50">
      <div className="flex items-center gap-4">
        {isMobile && (
          <button
            onClick={onMenuClick}
            className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all duration-200"
          >
            <FiMenu className="w-5 h-5" />
          </button>
        )}
        <div>
          {currentPage && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
              <span>Home</span>
              <FiChevronRight className="w-3 h-3" />
              <span className="text-slate-600 font-medium">{currentPage[1]}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <h2 className="text-[15px] font-semibold text-slate-800">
              Welcome back, <span className="text-indigo-600">{userName}</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <FiUser className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-medium text-slate-700">{userName}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 border border-transparent hover:border-red-200"
        >
          <FiLogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
