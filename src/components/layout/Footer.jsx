import { FaInstagram, FaSoundcloud, FaYoutube } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa6";
import footerbg from "../../assets/images/footerbg.jpg";
import { FaRegCircleDot } from "react-icons/fa6";
import omglogo from "/OMGLogo.svg";
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };
  return (
    <footer className="relative overflow-hidden pb-17 bg-gradient-to-b from-black to-black">
      {/* Background Image Effect */}
      <div className="absolute inset-0">
        <img
          src={footerbg}
          alt="Footer Background"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Column 1: Discover */}
          <div>
            <h3 className="text-white  text-xl mb-6 font-body">Discover</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation("/about")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/marketing-promotions")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Marketing & Promotions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/services")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/contact")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Helps And Faq */}
          {/* <div>
            <h3 className="text-white text-xl mb-6 font-body">Helps And Faq</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation("/info")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  My Info Here
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/help")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Help centre
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/privacy")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/hire")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Hire us
                </button>
              </li>
            </ul>
          </div> */}

          {/* Column 3: Meet Us */}
          <div>
            <h3 className="text-white text-xl mb-6 font-body">Meet Us</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation("/team")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Team
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/mentors")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Mentors
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/executives")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/consultation")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Consultation
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/omg-labels#demo-form")}
                  className="text-white/60 text-md hover:text-primary-500 transition-colors font-body text-left w-full"
                >
                  Demo Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: OMG */}
          <div>
            <button onClick={() => handleNavigation("/")} className="block">
              <img src={omglogo} alt="OMG Logo" className="w-48 h-auto mb-6" />
            </button>

            {/* Social Media Icons */}
            <div className="flex space-x-3 mb-6">
              <button
                onClick={() => handleNavigation("/social/facebook")}
                className="w-10 h-10 bg-[#FFFFFF1F] rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <FaFacebookF className="text-white text-lg" />
              </button>
              <button
                onClick={() => handleNavigation("/social/twitter")}
                className="w-10 h-10 bg-[#FFFFFF1F] rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <FaTiktok className="text-white text-lg" />
              </button>
              <button
                onClick={() => handleNavigation("/social/instagram")}
                className="w-10 h-10 bg-[#FFFFFF1F] rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <FaInstagram className="text-white text-lg" />
              </button>
              <button
                onClick={() => handleNavigation("/social/soundcloud")}
                className="w-10 h-10 bg-[#FFFFFF1F] rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <FaSoundcloud className="text-white text-lg" />
              </button>
              <button
                onClick={() => handleNavigation("/social/youtube")}
                className="w-10 h-10 bg-[#FFFFFF1F] rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <FaYoutube className="text-white text-lg" />
              </button>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-center space-x-2">
              <svg
                width="17"
                height="18"
                viewBox="0 0 17 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="0.5"
                  y="0.810547"
                  width="16"
                  height="16"
                  rx="8"
                  stroke="#343434"
                />
                <rect
                  x="5.5"
                  y="6.31055"
                  width="6"
                  height="6"
                  rx="3"
                  fill="#D4AF37"
                />
              </svg>

              <span className="text-white/60 text-sm font-body">
                Agree with our terms & conditions
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        {/* <div className="border-t border-white/10 mt-12 pt-8">
          <div className="text-center">
            <p className="text-white/60 text-sm font-body">
              © 2024 OMG. All rights reserved.
            </p>
          </div>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
