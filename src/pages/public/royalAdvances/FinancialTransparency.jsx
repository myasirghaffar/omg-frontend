import React from "react";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import bannerImage from "@/assets/images/revenue-tracking.jpg";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const Feature = ({ icon, title, desc }) => (
  <div className="rounded-xl border border-primary-500/30 bg-black/20 hover:bg-gradient-to-br hover:from-[#FDC700]/20 hover:to-[#0b0f17] backdrop-blur-sm p-4 md:p-5 transition-all duration-300">
    <div className="flex items-start gap-4">
      <div className="h-10 w-10 rounded-full border border-primary-500/40 text-primary-500 flex items-center justify-center bg-[#D4AF371A]">
        {typeof icon === "string" ? (
          <img src={icon} alt={title} className="h-6 w-6" />
        ) : (
          // support lucide-react or other icon components
          React.createElement(icon, { className: "h-5 w-5" })
        )}
      </div>
      <div>
        <h4 className="text-primary-500 font-semibold text-sm md:text-base mb-1">
          {title}
        </h4>
        <p className="text-gray-400 text-xs md:text-sm">{desc}</p>
      </div>
    </div>
  </div>
);

const FinancialTransparency = () => {
  return (
    <section
      className="py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left copy */}
          <div>
            <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-6">
              <span className="flex items-center gap-2 text-primary-500 text-sm font-heading">
                <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
                Who Qualifies?
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-heading font-semibold text-primary-500  uppercase mb-6 text-golden-glow">
              Who Qualifies?
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-7 max-w-xl mb-6">
              Artists who meet these minimum qualifications may be eligible:
            </p>

            <div className="space-y-4">
              <Feature
                icon={IoCheckmarkDoneSharp}
                title="Streaming History"
                desc="At least 12 months of streaming history"
              />
              <Feature
                icon={IoCheckmarkDoneSharp}
                title="Monthly Revenue"
                desc="Minimum $1,000/month in streaming revenue"
              />
              <Feature
                icon={IoCheckmarkDoneSharp}
                title="Rights Ownership"
                desc="You own or control the master rights"
              />
              <Feature
                icon={IoCheckmarkDoneSharp}
                title="Distribution"
                desc="OMG Distribution or approved channels"
              />
            </div>
          </div>

          {/* Right graphic */}
          <div>
            <div className="rounded-2xl overflow-hidden  md:h-[38rem] md:w-[38rem] border border-primary-500/30 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <img
                src={bannerImage}
                alt="Revenue Visualization"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialTransparency;
