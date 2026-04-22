import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiMic, FiBook, FiCode, FiClock, FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';

const navItems = [
  { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
  { path: '/subjects', icon: FiMic, label: 'AI Mock Interview' },
  { path: '/prep-hub', icon: FiBook, label: 'Prep Hub' },
  { path: '/coding', icon: FiCode, label: 'Coding Practice' },
  { path: '/history', icon: FiClock, label: 'History' },
];

function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen, isMobile }) {
  const location = useLocation();

  const sidebarWidth = isMobile ? 'w-72' : collapsed ? 'w-[72px]' : 'w-64';
  const translateClass = isMobile
    ? mobileOpen ? 'translate-x-0' : '-translate-x-full'
    : 'translate-x-0';

  const handleLinkClick = () => {
    if (isMobile) setMobileOpen(false);
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-white/95 backdrop-blur-xl border-r border-slate-200/80 z-40 flex flex-col transition-all duration-300 ease-in-out shadow-sm ${sidebarWidth} ${translateClass}`}
    >
      {/* Brand */}
      <div className="h-[72px] flex items-center justify-between px-5 border-b border-slate-100/80">
        <Link to="/dashboard" className="flex items-center gap-3 overflow-hidden" onClick={handleLinkClick}>
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md shadow-indigo-200">P</div>
          {(!collapsed || isMobile) && (
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              Prep<span className="text-indigo-600">Wise</span>
            </span>
          )}
        </Link>
        {isMobile && mobileOpen && (
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all duration-200"
          >
            <FiX className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav section label */}
      {(!collapsed || isMobile) && (
        <div className="px-5 pt-6 pb-2">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Navigation</p>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 py-2 px-3 space-y-1.5 overflow-y-auto">
        {navItems.map(item => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={handleLinkClick}
              className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-[13px] font-medium transition-all duration-200 group relative
                ${isActive
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              title={collapsed && !isMobile ? item.label : undefined}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-7 bg-indigo-600 rounded-r-full" />
              )}
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200
                ${isActive
                  ? 'bg-indigo-100 text-indigo-600'
                  : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600'
                }`}>
                <item.icon className="w-[18px] h-[18px]" />
              </div>
              {(!collapsed || isMobile) && (
                <span className="truncate">{item.label}</span>
              )}
              {isActive && (!collapsed || isMobile) && (
                <div className="ml-auto w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-slate-100/80 p-3">
        {/* Collapse toggle (desktop only) */}
        {!isMobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full p-2.5 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all duration-200 flex items-center justify-center gap-2"
          >
            {collapsed ? <FiChevronRight className="w-4 h-4" /> : <FiChevronLeft className="w-4 h-4" />}
            {!collapsed && <span className="text-xs font-medium">Collapse</span>}
          </button>
        )}
      </div>
    </aside>
  );
}

export { navItems };
export default Sidebar;
