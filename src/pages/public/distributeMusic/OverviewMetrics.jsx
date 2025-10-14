import React from "react";
import { Award, DollarSign, Users, Music2 } from "lucide-react";
import { CiLogin } from "react-icons/ci";
import { FaRegStar } from "react-icons/fa";
import { IoPlayOutline } from "react-icons/io5";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const StatCard = ({ icon: Icon, value, label }) => (
  <div className="relative">
    <div className="rounded-2xl bg-gradient-to-br from-[#FDC700]/10 to-[#0b0f17]">
      <div className="rounded-2xl h-full w-full  px-8 py-6 border-2 border-[#FDC700]/50">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="h-8 w-8 flex items-center justify-center text-primary-500">
            <Icon className="h-6 w-6" />
          </div>
          <div className="text-primary-500 text-2xl font-semibold font-heading tracking-wide">
            {value}
          </div>
          <div className="text-gray-400 text-xs">{label}</div>
        </div>
      </div>
    </div>
  </div>
);

const OverviewMetrics = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left copy */}
          <div>
            <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-6">
              <span className="flex items-center gap-2 text-primary-500 text-sm font-poppins">
                <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
                Overall Overview
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl uppercase font-heading font-semibold text-primary-500 tracking-[0.2rem] lg:leading-tight mb-4 text-golden-glow">
              Distribute Everywhere
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-7 max-w-xl mb-6">
              We offer 18 powerhouse services grouped into three strategic
              packages—Starter, Growth, and Elite—designed to elevate your brand
              visibility and fan engagement. Whether you're just starting out or
              scaling up, our solutions cover everything.
            </p>
            <button className="inline-flex items-center gap-2 border border-primary-500 rounded-md px-4 py-2 bg-primary-500 text-black holo-btn">
              Request Demo
              <CiLogin className="w-5 h-5" />
            </button>
          </div>

          {/* Right metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <StatCard icon={Award} value="50+" label="Grammy Awards" />
            <StatCard icon={FaRegStar} value="$5B+" label="Revenue Generated" />
            <StatCard icon={Users} value="1000+" label="Artists Launched" />
            <StatCard icon={IoPlayOutline} value="200+" label="Chart Toppers" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OverviewMetrics;
