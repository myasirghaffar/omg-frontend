import { useState } from "react";
import {
  Menu,
  X,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Search,
} from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
  };

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="flex h-screen bg-[#0B0F17]">
      {/* Sidebar - Hidden on mobile, visible on desktop */}
      <div className={`fixed inset-y-0 left-0 z-50 lg:relative lg:block ${
        sidebarOpen ? 'block' : 'hidden'
      }`}>
        <Sidebar 
          onClose={() => setSidebarOpen(false)} 
          isCollapsed={isCollapsed}
          onToggleCollapse={handleToggleCollapse}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content area with header */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
        isCollapsed ? 'lg:ml-0' : 'lg:ml-0'
      }`}>
        {/* Dashboard Header */}
        <header className="bg-[#191D23] shadow-sm flex-shrink-0 z-40 mx-4 rounded-lg">
          <div className="flex items-center justify-between px-4 py-3 lg:px-6 lg:py-4">
            {/* Left side - Search bar and Mobile menu button */}
            <div className="flex items-center space-x-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden text-gray-400 hover:text-primary-500 focus:outline-none focus:text-primary-500"
              >
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              
              {/* Search Bar */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-[#262C36] text-gray-300 placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 w-[18.75rem] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                />
              </div>
            </div>

            {/* Right side - Notifications and Profile */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-white focus:outline-none focus:text-white transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 border-[1px] border-[#191D23] right-2 h-2 w-2 bg-[#F9837C] rounded-full"></span>
              </button>

              {/* Profile Section */}
              <div className="flex items-center space-x-3">
                {/* Profile Picture */}
                <div className="w-10 h-10 rounded-full border border-gray-300 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* User Info */}
                <div className="hidden md:block text-left">
                  <p className="text-[0.875rem] font-medium text-[#E3E3E3]">
                    Mark Ferdinand
                  </p>
                  <p className="text-[0.625rem] text-[#B8C0CC]">
                    mkferdinand@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Main content area */}
        <main 
          className="flex-1 overflow-y-auto p-4 lg:p-6 xl:p-8 bg-[#0B0F17] min-h-0 [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {children}
        </main>
      </div>

      {/* Click outside to close profile dropdown */}
      {profileDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setProfileDropdownOpen(false)}
        />
      )}
    </div>
  );
};

export default DashboardLayout;
