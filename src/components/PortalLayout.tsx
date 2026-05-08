import React, { useEffect, useState, Component } from 'react';
import {
  Outlet,
  Link,
  useLocation,
  useParams,
  useNavigate } from
'react-router-dom';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CreditCard,
  ClipboardList,
  Newspaper,
  Settings,
  Layers3,
  LogOut,
  Search,
  Menu,
  X,
  User } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { SchoolLogo } from './SchoolLogo';
const campusDetails: Record<
  string,
  {
    name: string;
    color: string;
  }> =
{
  muhammad: {
    name: 'Muhammad Campus',
    color: 'bg-emerald-600'
  },
  ayesha: {
    name: 'Ayesha Siddiqua Campus',
    color: 'bg-blue-600'
  },
  baitul: {
    name: 'Baitul Huffaz Campus',
    color: 'bg-purple-600'
  }
};
export function PortalLayout() {
  const { campusId } = useParams<{
    campusId: string;
  }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const campus =
  campusId && campusDetails[campusId] ?
  campusDetails[campusId] :
  campusDetails['muhammad'];
  const isSuperAdmin = campusId === 'muhammad';
  const navItems = [
  ...(isSuperAdmin ? [{
    icon: LayoutDashboard,
    label: 'Overview',
    path: `/portal/dashboard/${campusId}/overview`
  }] : []),
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    path: `/portal/dashboard/${campusId}`
  },
  {
    icon: Layers3,
    label: 'Classes',
    path: `/portal/dashboard/${campusId}/classes`
  },
  {
    icon: Users,
    label: 'Students',
    path: `/portal/dashboard/${campusId}/students`
  },
  {
    icon: ClipboardList,
    label: 'Admissions',
    path: `/portal/dashboard/${campusId}/admissions`
  },
  {
    icon: Newspaper,
    label: 'News',
    path: `/portal/dashboard/${campusId}/news`
  },
  {
    icon: GraduationCap,
    label: 'Teachers',
    path: `/portal/dashboard/${campusId}/teachers`
  },
  {
    icon: CreditCard,
    label: 'Fees',
    path: `/portal/dashboard/${campusId}/fees`
  },
  {
    icon: Settings,
    label: 'Settings',
    path: `/portal/dashboard/${campusId}/settings`
  }];

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);
  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(
        `/portal/dashboard/${campusId}/students?q=${encodeURIComponent(searchQuery)}`
      );
      setSearchQuery('');
    }
  };
  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.success('Logged out successfully');
    navigate('/portal');
  };
  return (
    <div className="min-h-screen bg-slate-50 flex font-garamond overflow-x-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm" />

        }
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-slate-900 text-white transition-all duration-300 flex flex-col
        ${mobileMenuOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'}
        ${sidebarOpen ? 'lg:w-64' : 'lg:w-20'}
      `}>
        
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          {(sidebarOpen || mobileMenuOpen) &&
          <SchoolLogo
            compact
          />
          }
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:block p-2 hover:bg-slate-800 rounded-lg text-slate-400">
            
            <Menu size={20} />
          </button>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-400">
            
            <X size={20} />
          </button>
        </div>

        <div className="p-4 border-b border-slate-800">
          <div
            className={`flex items-center gap-3 ${!sidebarOpen && !mobileMenuOpen && 'lg:justify-center'}`}>
            
            <div
              className={`w-10 h-10 rounded-xl ${campus.color} flex items-center justify-center flex-shrink-0 font-bold text-white shadow-inner`}>
              
              {campus.name.charAt(0)}
            </div>
            {(sidebarOpen || mobileMenuOpen) &&
            <div className="overflow-hidden">
                <div className="font-bold text-sm truncate text-white">
                  {campus.name}
                </div>
                <div className="text-xs text-slate-400 truncate">
                  {isSuperAdmin ? 'Super Admin' : 'Campus Admin'}
                </div>
              </div>
            }
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item, index) => {
            // Match exact path or sub-paths
            const isActive =
            location.pathname === item.path ||
            location.pathname.startsWith(item.path) &&
            item.path !== `/portal/dashboard/${campusId}`;
            return (
              <Link
                key={index}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${isActive ? 'bg-primary-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'} ${!sidebarOpen && !mobileMenuOpen && 'lg:justify-center'}`}
                title={item.label}>
                
                <item.icon size={20} className="flex-shrink-0" />
                {(sidebarOpen || mobileMenuOpen) &&
                <span className="font-medium">{item.label}</span>
                }
              </Link>);

          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors ${!sidebarOpen && !mobileMenuOpen && 'lg:justify-center'}`}>
            
            <LogOut size={20} className="flex-shrink-0" />
            {(sidebarOpen || mobileMenuOpen) &&
            <span className="font-medium">Logout</span>
            }
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 w-full
        ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}
      `}>
        
        {/* Topbar */}
        <header className="min-h-16 bg-white border-b border-slate-200 flex items-center justify-between px-3 sm:px-4 lg:px-6 py-3 sticky top-0 z-30 shadow-sm gap-3">
          <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
            <button
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
              onClick={() => setMobileMenuOpen(true)}>
              
              <Menu size={24} />
            </button>

            <div className="relative w-full max-w-md hidden sm:block min-w-0">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18} />
              
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                placeholder="Search students... (Press Enter)"
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-full focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none text-sm" />
              
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-4 flex-shrink-0">
            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                }}
                className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm border border-primary-200 hover:bg-primary-200 transition-colors">
                
                A
              </button>

              <AnimatePresence>
                {profileOpen &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    y: 10
                  }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                  
                    <div className="p-4 border-b border-slate-100">
                      <p className="font-bold text-slate-900 truncate">
                        Super Admin
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        TMSSCHOOL1979@gmail.com
                      </p>
                    </div>
                    <div className="p-2">
                      <Link
                      to={`/portal/dashboard/${campusId}/settings`}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      
                        <User size={16} /> Profile
                      </Link>
                      <Link
                      to={`/portal/dashboard/${campusId}/settings`}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      
                        <Settings size={16} /> Settings
                      </Link>
                      <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-1">
                      
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </motion.div>
                }
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-3 sm:p-4 lg:p-6 overflow-x-hidden">
          <Outlet />
        </div>
      </main>
    </div>);

}
