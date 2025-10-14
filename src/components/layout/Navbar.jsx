import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User, LogOut, ChevronDown, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { CiLogin } from "react-icons/ci";
import omglogo from "/OMGLogo.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (to) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(to);
  };

  const linkBase =
    "transition-colors font-normal text-sm font-body text-white/80 hover:text-primary-500 px-3 py-1 rounded-full border border-transparent";
  const activePill =
    "text-primary-500 border-primary-500/30 ring-1 ring-primary-500/30";
  const idleText = "text-white";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navBgClass = isScrolled || isOpen ? "bg-[#0A0E17]" : "bg-transparent";

  return (
    <nav
      className={`text-white border-b border-secondary-700 fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navBgClass}`}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/">
            <div className="flex items-center">
              <img src={omglogo} alt="OMG Logo" className="w-48 h-auto" />
            </div>
          </Link>
          <div className="hidden xl:block self-stretch w-px bg-secondary-700" />
          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-6">
            <Link
              to="/"
              className={`${linkBase} ${isActive("/") ? activePill : idleText}`}
            >
              Home
            </Link>
            <div className="relative group">
              <button
                className={`${linkBase} ${
                  isActive("/about") ||
                  isActive("/team") ||
                  isActive("/mentors")
                    ? activePill
                    : idleText
                } flex items-center`}
                aria-haspopup="true"
                aria-expanded="false"
              >
                About
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {/* About Dropdown */}
              <div className="invisible opacity-0 scale-95 group-hover:visible group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 absolute left-1/2 -translate-x-1/2 mt-2 w-48 rounded-xl bg-black/90 backdrop-blur-md border border-white/10 shadow-xl z-50">
                <div className="p-2">
                  <Link
                    to="/about"
                    className="block px-4 py-3 rounded-lg text-sm text-white/90 hover:text-white hover:bg-white/5 font-body"
                  >
                    About
                  </Link>
                  <Link
                    to="/team"
                    className="block px-4 py-3 rounded-lg text-sm text-white/90 hover:text-white hover:bg-white/5 font-body"
                  >
                    Team
                  </Link>
                  <Link
                    to="/mentors"
                    className="block px-4 py-3 rounded-lg text-sm text-white/90 hover:text-white hover:bg-white/5 font-body"
                  >
                    Mentors
                  </Link>
                </div>
              </div>
            </div>
            <Link
              to="/music-production"
              className={`${linkBase} ${
                isActive("/music-production") ? activePill : idleText
              }`}
            >
              Music Production
            </Link>
            <Link
              to="/omg-labels"
              className={`${linkBase} ${
                isActive("/omg-labels") ? activePill : idleText
              }`}
            >
              OMG Labels
            </Link>
            <Link
              to="/marketing-promotions"
              className={`${linkBase} ${
                isActive("/marketing-promotions") ? activePill : idleText
              }`}
            >
              Marketing & Promotions
            </Link>
            <Link
              to="/distribute-music"
              className={`${linkBase} ${
                isActive("/distribute-music") ? activePill : idleText
              }`}
            >
              Distribute Music
            </Link>
            <Link
              to="/contact"
              className={`${linkBase} ${
                isActive("/contact") ? activePill : idleText
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Get in Touch Button */}
          <div className="hidden xl:flex items-center">
            <button
              onClick={() => navigate("/contact")}
              className="bg-primary-500 text-black px-6 py-2 rounded-md font-normal text-[14px] hover:bg-primary-400 transition-colors flex items-center font-body holo-btn cursor-pointer"
            >
              Get in Touch
              <CiLogin className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary-500 focus:outline-none focus:text-primary-500"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="xl:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black shadow-lg">
            <Link
              to="/"
              className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              Home
            </Link>
            {/* Mobile About dropdown */}
            <button
              onClick={() => setIsPagesOpen((p) => !p)}
              className="w-full flex items-center justify-between text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              <span>About</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  isPagesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isPagesOpen && (
              <div className="ml-3 pl-3 border-l border-white/10 space-y-1">
                <Link
                  to="/about"
                  className="block text-white/90 hover:text-white px-3 py-2 rounded-md text-[14px] font-normal font-body"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/team"
                  className="block text-white/90 hover:text-white px-3 py-2 rounded-md text-[14px] font-normal font-body"
                  onClick={() => setIsOpen(false)}
                >
                  Team
                </Link>
                <Link
                  to="/mentors"
                  className="block text-white/90 hover:text-white px-3 py-2 rounded-md text-[14px] font-normal font-body"
                  onClick={() => setIsOpen(false)}
                >
                  Mentors
                </Link>
              </div>
            )}
            <Link
              to="/music-production"
              className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              Music Production
            </Link>
            <Link
              to="/omg-labels"
              className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              OMG Labels
            </Link>
            <Link
              to="/marketing-promotions"
              className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              Marketing & Promotions
            </Link>
            <Link
              to="/distribute-music"
              className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              Distribute Music
            </Link>
            <Link
              to="/contact"
              className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
            >
              Contact
            </Link>

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="block text-white hover:text-primary-500 px-3 py-2 rounded-md text-[14px] font-normal font-body"
              >
                Login
              </Link>
            )}

            <button
              onClick={() => navigate("/contact")}
              className="w-full bg-primary-500 text-black px-6 py-2 rounded-md font-normal text-[14px] hover:bg-primary-400 transition-colors flex items-center justify-center mt-4 font-body cursor-pointer"
            >
              Get in Touch
              <CiLogin className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
