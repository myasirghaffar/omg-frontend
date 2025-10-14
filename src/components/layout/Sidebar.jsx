import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoGridOutline } from "react-icons/io5";
import { LuBox } from "react-icons/lu";
import { FaTrophy } from "react-icons/fa6";
import { MdMusicNote, MdSchedule, MdFolder } from "react-icons/md";
import { HiUsers, HiFolder, HiShoppingBag } from "react-icons/hi";
import { LuUsers } from "react-icons/lu";
import { BsFolder } from "react-icons/bs";
import { TbShoppingBag } from "react-icons/tb";
import { FiSettings } from "react-icons/fi";
import { RiLogoutCircleLine } from "react-icons/ri";
import MusicAnimationSidebar from "../ui/MusicAnimationSidebar";

const Sidebar = ({ onClose, isCollapsed, onToggleCollapse }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Mock user data for now - you can replace with real auth context later
  const user = { role: "admin" };
  const logout = () => {
    navigate("/login", { replace: true });
  };

  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: IoGridOutline,
      requiredRole: null,
    },
    {
      name: "Lead Management",
      href: "/dashboard/LeadManagement",
      icon: LuBox,
      requiredRole: null,
    },
    {
      name: "Demo Submission",
      href: "/dashboard/DemoSubmissions",
      // icon: HiUsers,
      icon: LuUsers,
      requiredRole: null,
    },
    {
      name: "Appointments",
      href: "/dashboard/Appointments",
      icon: BsFolder,
      requiredRole: null,
    },
    {
      name: "File Management",
      href: "/dashboard/FileManagement",
      icon: TbShoppingBag,
      requiredRole: null,
    },
  ];

  const canAccess = (item) => {
    if (!item.requiredRole) return true;
    return user?.role === item.requiredRole || user?.role === "admin";
  };

  const handleNavigation = () => {
    // If we're on mobile drawer, clicking should close drawer
    if (onClose && typeof window !== "undefined" && window.innerWidth < 1024) {
      onClose();
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
    if (onClose) onClose();
  };

  const handleSettings = () => {
    navigate("/dashboard/settings");
    if (onClose) onClose();
  };

  return (
    <div
      className={`flex flex-col bg-[#191D23] relative h-screen transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Music Animation Background */}
      <MusicAnimationSidebar isCollapsed={isCollapsed} />
      {/* Header with logo and close button (works on mobile and desktop) */}
      <div
        className={`flex items-center ${
          isCollapsed ? "px-3 justify-center" : "px-6 justify-center"
        } py-6 relative`}
      >
        {isCollapsed ? (
          <img src="/football.svg" alt="logo" className="h-10 w-10" />
        ) : (
          <span className="text-[2.25rem] font-semibold text-[#D4AF37] font-['Jost'] leading-[84px] tracking-[-0.3px] text-center align-middle omg-logo">
            OMG
          </span>
        )}
        <button
          onClick={() => {
            if (typeof window !== "undefined" && window.innerWidth >= 1024) {
              onToggleCollapse?.();
            } else {
              onClose?.();
            }
          }}
          className={`absolute top-1/2 -right-4 -translate-y-1/2 bg-[#191D23] border-2 border-[#1E1B3A] rounded-full text-white transform transition-transform ${
            isCollapsed ? "p-1 scale-75" : "p-1 scale-100"
          }`}
          aria-label="Toggle sidebar"
        >
          <svg width="24" height="24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="11"
              fill="#191D23"
              stroke="transparent"
              strokeWidth="2"
            />
            {isCollapsed ? (
              <path
                d="M9 8l6 4-6 4"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M15 8l-6 4 6 4"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 h-full flex flex-col gap-2 mt-4 overflow-y-auto pb-24">
        {navigation.filter(canAccess).map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={handleNavigation}
              className={`group relative flex items-center ${
                isCollapsed ? "justify-center" : "gap-3 px-6"
              } py-3 text-base font-medium w-[90%] rounded-r-2xl  transition ${
                isActive
                  ? "bg-black border-2 border-l-0 border-r-[#D4AF374D] border-y-[#D4AF374D]  text-white "
                  : "text-[#b2b2d6] hover:bg-[#262C36] hover:text-white"
              }`}
            >
              {!isCollapsed && isActive && (
                <span className="absolute -left-2 top-1/2 -translate-y-1/2">
                  <svg
                    width="24"
                    height="56"
                    viewBox="0 0 12 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M-0.000976562 14.7015C-0.000976562 15.0399 0.26907 15.3166 0.607422 15.3247C6.85515 15.621 11.8232 20.4522 11.8232 26.3687C11.8232 36.2083 -0.000976562 45.4037 -0.000976562 55.2434V69.1182C-0.000976562 71.2952 -1.76582 73.0601 -3.94287 73.0601C-6.11992 73.0601 -7.88477 71.2952 -7.88477 69.1182V44.0415C-7.88477 38.0623 -11.8262 32.3478 -11.8262 26.3687C-11.8261 20.3889 -7.88477 14.6737 -7.88477 8.69393V-12.6943C-7.88477 -14.8714 -6.11992 -16.6362 -3.94287 -16.6362C-1.76582 -16.6362 -0.000976562 -14.8714 -0.000976562 -12.6943V14.7015Z"
                      fill="#D4AF37"
                    />
                  </svg>
                </span>
              )}
              {typeof item.icon === "string" ? (
                <span
                  className={`h-5 w-5 inline-block ${
                    isActive
                      ? "bg-primary-600"
                      : "bg-[#88d866] group-hover:bg-white"
                  }`}
                  style={{
                    WebkitMaskImage: `url(${item.icon})`,
                    maskImage: `url(${item.icon})`,
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
              ) : (
                <item.icon
                  className={`h-5 w-5 ${
                    isActive
                      ? "text-primary-600"
                      : "text-[#b2b2d6] group-hover:text-white"
                  }`}
                />
              )}
              {!isCollapsed && (
                <span className="whitespace-nowrap text-[0.875rem] font-poppins font-normal">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Settings & Logout */}
      <div
        className={`${
          isCollapsed ? "px-0" : "px-6"
        } py-6 absolute bottom-0 left-0 right-0 bg-[#191D23]`}
      >
        {/* Settings */}
        <button
          onClick={handleSettings}
          className={`w-full flex items-center ${
            isCollapsed ? "justify-center" : "gap-2"
          } text-[#b2b2d6] hover:text-white text-base font-medium mb-8`}
        >
          <FiSettings />
          {!isCollapsed && (
            <span className="text-[0.875rem] font-normal font-poppins">Settings</span>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className={`w-full flex items-center ${
            isCollapsed ? "justify-center" : "gap-2"
          } text-[#b2b2d6] hover:text-white text-base font-medium`}
        >
          <RiLogoutCircleLine />
          {!isCollapsed && (
            <span className="text-[0.875rem] font-normal font-poppins">Logout</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
