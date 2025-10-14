import React, { useEffect, useRef, useState } from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const steps = [
  {
    num: "01",
    title: "Algorithmic Playlisting",
    desc: "Platforms like Spotify auto-places songs using data.",
    highlight: true,
  },
  {
    num: "02",
    title: "User-Curated Playlists",
    desc: "Made by individuals or brands; submit via pitching or networking.",
  },
  {
    num: "03",
    title: "Editorial Playlists",
    desc: "Curated by platform teams; highly competitive.",
  },
  {
    num: "04",
    title: "Distribution + Metadata",
    desc: "Proper release, tags, and metadata needed.",
  },
];

const StepCard = ({ step }) => {
  const { num, title, desc } = step;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-primary-500/20 bg-[#0F131A] p-6 md:p-8 transition-colors duration-300 hover:border-primary-500/40 h-full flex flex-col">
      {/* hover gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:backdrop-blur-[20px]"
        style={{
          background:
            "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
        }}
      />
      <div className="relative z-10">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center text-xl font-semibold font-playfair rounded-full border border-primary-500/40 text-primary-500 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#FDC700] group-hover:to-[#FE9A00] group-hover:text-black group-hover:border-transparent">
            {num}
          </div>
        </div>
        <h3 className="mb-2 text-lg md:text-xl font-semibold text-white font-heading group-hover:text-primary-500">
          {title}
        </h3>
        <p className="text-sm md:text-base text-gray-400">{desc}</p>
      </div>
    </div>
  );
};

const OurProgress = () => {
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
    <section
      ref={sectionRef}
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
        <div
          className={`mb-6 flex justify-center enter-in ${
            inView ? "in-view" : ""
          }`}
        >
          <div className="inline-flex items-center rounded-full border border-primary-500 px-4 py-2">
            <span className="flex items-center gap-2 text-sm font-poppins text-primary-500">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Our Process
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2
          className={`mb-3 text-center font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 split-in text-golden-glow ${
            inView ? "in-view" : ""
          }`}
        >
          {Array.from("HOW DOES PLAYLISTING WORK?").map((ch, i) => (
            <span
              key={i}
              className="char"
              style={{ animationDelay: `${i * 18}ms` }}
            >
              {ch}
            </span>
          ))}
        </h2>
        <p
          className={`mx-auto mb-12 max-w-2xl text-center text-gray-300 text-sm md:text-base enter-in ${
            inView ? "in-view" : ""
          }`}
        >
          The process behind playlist placement and exposure.
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 items-stretch">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className={`enter-in ${inView ? "in-view" : ""} h-full`}
              style={{ "--enter-delay": `${idx * 300}ms` }}
            >
              <StepCard step={s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProgress;
