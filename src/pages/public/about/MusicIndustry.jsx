import React from "react";
import { Check } from "lucide-react";
import { FaMusic } from "react-icons/fa";
import { IoShirtSharp } from "react-icons/io5";
import { MdOutlineMic } from "react-icons/md";
import moneyImage from "@/assets/images/cash.png"; // You'll need to add this image
import { CiLogin } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

const MusicIndustry = () => {
  const navigate = useNavigate();
  return (
    <section
      className="w-full py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          {/* Image Section */}
          <div className="flex-1">
            <img
              src={moneyImage}
              alt="Money Bills"
              className="rounded-xl shadow-lg object-cover w-full h-80 lg:h-96"
            />
          </div>

          {/* Text Section */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 mb-4 text-golden-glow">
              ARTIST ROYALTY ADVANCES
            </h2>
            <p className="text-white text-lg md:text-xl mb-8">
              Fast-Forward your master and publishing royalties by up to 2 Years
            </p>

            <div className="mb-8">
              <h3 className="text-primary-500 text-xl md:text-2xl font-semibold mb-4 text-left">
                BENEFITS :
              </h3>
              <ul className="space-y-3 text-white text-left">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base">
                    Our advances start at $2,500
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base">
                    We advance from multiple sources (PRO/Distributor/Label)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base">
                    It's like a line of credit backed by your royalties, without
                    the risk of foreclosure
                  </span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate("/royal-advances")}
              className="bg-primary-500 text-black px-6 py-3 rounded-md font-normal text-md hover:bg-primary-400 transition-colors flex items-center font-body holo-btn cursor-pointer"
            >
              Royalty Advance
              <CiLogin className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Feature Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1 */}
          <div className="relative rounded-xl border-2 border-primary-500/50 bg-gradient-to-br from-[#ffd700]/15 to-black/80 backdrop-blur-sm p-6 md:p-4 hover:border-primary-500/50 transition-colors">
            <div className="flex items-start gap-4 items-center">
              <div className="h-16 w-16 shrink-0 rounded-full border border-primary-500/50 flex items-center justify-center bg-black/30 text-primary-500">
                <FaMusic className="h-6 w-6" />
              </div>
              <p className="text-white text-sm md:text-base leading-relaxed">
                Have a song blowing up on TikTok or Spotify and need funding to
                seize the moment?
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative rounded-xl border-2 border-primary-500/50 bg-gradient-to-br from-[#ffd700]/15 to-black/80 backdrop-blur-sm p-6 md:p-4 hover:border-primary-500/50 transition-colors">
            <div className="flex items-start gap-4 items-center">
              <div className="h-16 w-16 shrink-0 rounded-full border border-primary-500/50 flex items-center justify-center bg-black/30 text-primary-500">
                <IoShirtSharp className="h-6 w-6" />
              </div>
              <p className="text-white text-sm md:text-base leading-relaxed">
                Need merch for an upcoming tour but don't want to pay 30-40% for
                a Shopify advance?
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative rounded-xl border-2 border-primary-500/50 bg-gradient-to-br from-[#ffd700]/15 to-black/80 backdrop-blur-sm p-6 md:p-4 hover:border-primary-500/50 transition-colors">
            <div className="flex items-start gap-4 items-center">
              <div className="h-16 w-16 shrink-0 rounded-full border border-primary-500/50 flex items-center justify-center bg-black/30 text-primary-500">
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.7827 4.07227C21.1827 4.07227 23.7827 7.71227 23.7827 12.0723V17.0723C23.7827 17.3375 23.6774 17.5918 23.4898 17.7794C23.3023 17.9669 23.0479 18.0723 22.7827 18.0723H21.6117C21.4047 18.6571 21.0215 19.1634 20.5149 19.5215C20.0083 19.8796 19.4031 20.0719 18.7827 20.0719C18.1623 20.0719 17.5572 19.8796 17.0505 19.5215C16.5439 19.1634 16.1607 18.6571 15.9537 18.0723H9.61172C9.4047 18.6571 9.02151 19.1634 8.51489 19.5215C8.00827 19.8796 7.40312 20.0719 6.78271 20.0719C6.16231 20.0719 5.55716 19.8796 5.05054 19.5215C4.54392 19.1634 4.16073 18.6571 3.95371 18.0723H2.78271C2.5175 18.0723 2.26314 17.9669 2.07561 17.7794C1.88807 17.5918 1.78271 17.3375 1.78271 17.0723V6.07227C1.78271 5.54183 1.99343 5.03312 2.3685 4.65805C2.74357 4.28298 3.25228 4.07227 3.78271 4.07227H17.7827ZM6.78271 16.0723C6.5175 16.0723 6.26314 16.1776 6.07561 16.3652C5.88807 16.5527 5.78271 16.807 5.78271 17.0723C5.78271 17.3375 5.88807 17.5918 6.07561 17.7794C6.26314 17.9669 6.5175 18.0723 6.78271 18.0723C7.04793 18.0723 7.30229 17.9669 7.48982 17.7794C7.67736 17.5918 7.78271 17.3375 7.78271 17.0723C7.78271 16.807 7.67736 16.5527 7.48982 16.3652C7.30229 16.1776 7.04793 16.0723 6.78271 16.0723ZM18.7827 16.0723C18.5175 16.0723 18.2631 16.1776 18.0756 16.3652C17.8881 16.5527 17.7827 16.807 17.7827 17.0723C17.7827 17.3375 17.8881 17.5918 18.0756 17.7794C18.2631 17.9669 18.5175 18.0723 18.7827 18.0723C19.0479 18.0723 19.3023 17.9669 19.4898 17.7794C19.6774 17.5918 19.7827 17.3375 19.7827 17.0723C19.7827 16.807 19.6774 16.5527 19.4898 16.3652C19.3023 16.1776 19.0479 16.0723 18.7827 16.0723ZM18.0227 6.08327L19.0907 11.0723H21.7267C21.4137 8.31627 19.8317 6.25227 18.0227 6.08327ZM6.78271 6.07227H3.78271V9.07227H6.78271V6.07227ZM11.7827 6.07227H8.78271V9.07227H11.7827V6.07227ZM15.9737 6.07227H13.7827V9.07227H16.6167L15.9737 6.07227Z"
                    fill="#D4AF35"
                  />
                </svg>
              </div>
              <p className="text-white text-sm md:text-base leading-relaxed">
                Need tour support but don't want to sign a 360 deal?
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="relative rounded-xl border-2 border-primary-500/50 bg-gradient-to-br from-[#ffd700]/15 to-black/80 backdrop-blur-sm p-6 md:p-4 hover:border-primary-500/50 transition-colors">
            <div className="flex items-start gap-4 items-center">
              <div className="h-16 w-16 shrink-0 rounded-full border border-primary-500/50 flex items-center justify-center bg-black/30 text-primary-500">
                <MdOutlineMic className="h-6 w-6" />
              </div>
              <p className="text-white text-sm md:text-base leading-relaxed">
                Need to fund a follow-up recording but don't want to surrender
                your rights to a label or publisher?
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicIndustry;
