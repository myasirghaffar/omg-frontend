import React from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const steps = [
  {
    num: "01",
    title: "Upload & Manage",
    desc: "Add tracks, metadata, and artwork in minutes.",
    highlight: true,
  },
  {
    num: "02",
    title: "Distribute Everywhere",
    desc: "Reach 200+ stores and streaming platforms.",
  },
  {
    num: "03",
    title: "Track & Report",
    desc: "See real-time revenue and performance data.",
  },
  {
    num: "04",
    title: "White-Label Control",
    desc: "Your branding across the artist experience.",
  },
];

const StepCard = ({ step }) => {
  const { num, title, desc } = step;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-primary-500/20 bg-[#0F131A] p-6 md:p-8 transition-colors duration-300 hover:border-primary-500/40">
      {/* hover gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
        }}
      />
      <div className="relative z-10">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center text-xl font-bold font-playfair rounded-full border border-primary-500/40 text-primary-500 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#FDC700] group-hover:to-[#FE9A00] group-hover:text-black group-hover:border-transparent">
            {num}
          </div>
        </div>
        <h3 className="mb-2 text-lg md:text-xl font-semibold text-white font-heading group-hover:text-primary-500 ">
          {title}
        </h3>
        <p className="text-sm md:text-base text-gray-400">{desc}</p>
      </div>
    </div>
  );
};

const SystemWorks = () => {
  return (
    <section
      className="relative py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
      }}
    >
      {/* soft radial bg */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-radial from-primary-500/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tag */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-primary-500 px-4 py-2">
            <span className="flex items-center gap-2 text-sm text-primary-500 font-poppins">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Our Process
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="mb-6 text-center uppercase font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 text-golden-glow">
          how the system works end-to-end.
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-300 text-sm md:text-base">
          From concept to chart-ready master
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <StepCard key={idx} step={s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SystemWorks;
