import React from "react";
import beingheard from "@/assets/images/beingheard.jpg";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const OverviewSection = () => {
  return (
    <section className="py-16 md:py-20 bg-[#0A0E17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-8">
              <span className="flex items-center gap-2 text-primary-500 text-sm font-poppins">
                <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
                Overall Overview
              </span>
            </div>

            <h2 className="font-heading font-semibold text-primary-500 text-3xl sm:text-4xl md:text-5xl leading-tight tracking-wide mb-8 uppercase text-golden-glow">
              YOUR MUSIC DESERVES <br /> THE SPOTLIGHT
            </h2>
            <p className="text-gray-300 text-base leading-7">
              We offer 18 powerhouse services designed to elevate your brand
              visibility and fan engagement. Whether you're just starting out or
              scaling up, our solutions cover everything from social media buzz
              and press coverage to playlist pitching and street-level promo
              activations.
            </p>
          </div>

          {/* Right: Image */}
          <div className="relative rounded-3xl overflow-hidden border border-[#FFFFFF14] shadow-2xl">
            <img
              src={beingheard}
              alt="Team standing together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent md:bg-gradient-to-tr md:from-black/10 md:via-transparent md:to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
