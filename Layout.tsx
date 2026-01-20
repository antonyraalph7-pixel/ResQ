import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Ambulance, LogOut, User } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';

export const Layout: React.FC = () => {
  const { currentUserRole, setCurrentUserRole, logoutDriver, currentDriver } = useEmergency();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutDriver();
    setCurrentUserRole(null);
    navigate('/');
  };

  // Check if we are in auth screens to adjust layout if needed
  const isAuthScreen = location.pathname.includes('/login') || location.pathname.includes('/register');
  const isLanding = location.pathname === '/';

  if (isLanding) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Web Header */}
      <header className="bg-red-600 text-white shadow-md z-50 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => navigate(currentUserRole === 'driver' ? '/driver' : '/citizen')}
          >
            <div className="bg-white/20 p-2 rounded-lg">
              <Ambulance className="h-6 w-6" />
            </div>
            <span className="font-bold text-xl tracking-tight">ResQ Alert</span>
          </div>

          <div className="flex items-center gap-4">
            {currentUserRole === 'driver' && currentDriver && (
              <div className="hidden md:flex items-center gap-3 bg-red-700/50 py-1 px-3 rounded-full">
                <span className="text-sm font-medium">{currentDriver.name}</span>
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              </div>
            )}
            
            {!isAuthScreen && (currentUserRole || location.pathname !== '/') && (
              <button 
                onClick={handleLogout} 
                className="flex items-center gap-2 bg-red-700 hover:bg-red-800 transition-colors px-4 py-2 rounded-lg text-sm font-medium"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area - Full width/height responsive container */}
      <main className="flex-1 relative overflow-hidden flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};
