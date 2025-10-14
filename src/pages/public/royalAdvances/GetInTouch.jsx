import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import getintouchbg from "../../../assets/images/getintouchbg.png";
import girlwithheadphones from "../../../assets/images/girl.png";
import { CiLogin } from "react-icons/ci";
import { FaCalendarAlt } from "react-icons/fa";
import starsblack from "../../../assets/icons/starsblack.svg";

const GetInTouch = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={sectionRef} className="py-8 sm:py-12 md:py-16 bg-[#0A0E17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl  overflow-hidden shadow-2xl">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={getintouchbg}
              alt="Get In Touch Background"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="relative z-10 bg-[#D4AF3799]"
            style={{ height: "100%" }}
          >
            <div
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-center relative"
              style={{ height: "100%" }}
            >
              {/* Left Section - Text Content */}
              <div className="p-6 sm:p-8 lg:p-12">
                {/* Tagline */}
                <div
                  className={`inline-flex items-center border border-[#02030566] bg-transparent px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6 enter-in ${
                    inView ? "in-view" : ""
                  }`}
                >
                  <span className="flex items-center gap-2 text-[#020305] text-sm font-heading">
                    <img
                      src={starsblack}
                      alt="Stars Golden"
                      className="w-4 h-4"
                    />
                    Craft your Sound
                  </span>
                </div>

                {/* Main Heading */}
                <h2
                  className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#020305] mb-3 sm:mb-4 md:mb-6 leading-tight font-heading tracking-[3px] split-in uppercase ${
                    inView ? "in-view" : ""
                  }`}
                >
                  {(() => {
                    const text = "Ready to Unlock Your Earnings?";
                    const tokens = text.split(/(\s+)/);
                    const elements = [];
                    let i = 0;
                    tokens.forEach((token, tIdx) => {
                      const isSpace = /\s+/.test(token);
                      if (isSpace) {
                        elements.push(<span key={`sp-${tIdx}`}>{token}</span>);
                        return;
                      }
                      elements.push(
                        <span key={`wd-${tIdx}`} className="inline-block">
                          {Array.from(token).map((ch) => {
                            const el = (
                              <span
                                key={`ch-${i}`}
                                className="char"
                                style={{ animationDelay: `${i * 14}ms` }}
                              >
                                {ch}
                              </span>
                            );
                            i += 1;
                            return el;
                          })}
                        </span>
                      );
                    });
                    return elements;
                  })()}
                </h2>

                {/* Description */}
                <p
                  className={`text-sm sm:text-base text-[#0F0F0F99] mb-6 sm:mb-8 leading-relaxed font-body split-in enter-in ${
                    inView ? "in-view" : ""
                  }`}
                  style={{ "--enter-delay": "100ms" }}
                >
                  Let's put your catalog to work — so you can keep building,
                  touring, and releasing without slowing down.
                </p>
              </div>

              {/* Right Section - Image Content */}
              <div className="relative">
                <div className="h-full">
                  {/* Main Image - Full height to touch bottom boundary */}
                  <div className="inset-0 flex items-end justify-left pt-8 sm:pt-14">
                    <img
                      src={girlwithheadphones}
                      alt="Woman with headphones and phone"
                      className="w-auto h-[180px] sm:h-[240px] md:h-[300px] lg:h-[340px] xl:h-[360.92px] object-contain object-bottom"
                      style={{ maxHeight: "360.92px" }}
                    />
                  </div>
                </div>
              </div>

              {/* Call-to-Action Buttons - Positioned over the image */}
              <div
                className={`absolute bottom-6 left-6 right-6 lg:left-12 lg:right-12 enter-in ${
                  inView ? "in-view" : ""
                }`}
                style={{ "--enter-delay": "200ms" }}
              >
                <div className="flex flex-col sm:flex-row gap-3 justify-start pr-0 lg:pr-32">
                  {/* Primary Button */}
                  <button
                    onClick={() => navigate("/contact")}
                    className="flex-1 bg-white text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-start text-sm sm:text-base shadow-lg font-body cursor-pointer"
                  >
                    Apply for a Royalty Advance
                    <CiLogin className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </button>

                  {/* Secondary Button */}
                  <button
                    onClick={() => navigate("/contact")}
                    className="flex-1 bg-transparent border border-gray-300 text-white hover:text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-start text-sm sm:text-base font-body cursor-pointer"
                  >
                    Schedule a Free Consultation
                    <FaCalendarAlt className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </button>

                  {/* Tertiary Button */}
                  <button
                    onClick={() => navigate("/contact")}
                    className="flex-1 bg-transparent border border-gray-300 text-white hover:text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-start text-sm sm:text-base font-body cursor-pointer"
                  >
                    See If You Qualify Instantly
                    <CiLogin className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
