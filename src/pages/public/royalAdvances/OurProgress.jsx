import React, { useEffect, useRef, useState } from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const steps = [
  {
    num: "01",
    title: "Submit Your Catalog",
    desc: "Share your Spotify, Apple Music, or YouTube artist page — we'll analyze your performance data and historical earnings.",
    highlight: true,
  },
  {
    num: "02",
    title: "Instant Valuation",
    desc: "Our system calculates your earning potential using AI and predictive analytics, similar to RoyFi and BeatBread.",
  },
  {
    num: "03",
    title: "Get an Offer",
    desc: "You'll receive a custom royalty advance offer — with repayment terms based on your past and projected streams.",
  },
  {
    num: "04",
    title: "Choose Your Terms",
    desc: "Select the term length, repayment cap, and payout method that fits your needs.",
  },
  {
    num: "05",
    title: "Get Funded Fast",
    desc: "Once approved, you can receive funds in as little as 3-5 business days.",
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
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center text-xl font-semibold font-playfair rounded-full border border-primary-500/40 text-primary-500 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#FDC700] group-hover:to-[#FE9A00] group-hover:text-black group-hover:border-transparent">
            {num}
          </div>
        </div>
        <h3 className="mb-3 text-lg md:text-xl text-center font-semibold text-white group-hover:text-primary-500 font-heading uppercase">
          {title}
        </h3>
        <p className="text-sm md:text-base text-white/70 leading-relaxed text-center">
          {desc}
        </p>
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
          className={`mb-8 text-center font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 split-in text-golden-glow ${
            inView ? "in-view" : ""
          }`}
        >
          {Array.from("HOW IT WORKS").map((ch, i) => (
            <span
              key={i}
              className="char"
              style={{ animationDelay: `${i * 18}ms` }}
            >
              {ch}
            </span>
          ))}
        </h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
          {/* First row - 3 cards */}
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {steps.slice(0, 3).map((s, idx) => (
              <div
                key={idx}
                className={`enter-in ${inView ? "in-view" : ""} h-full`}
                style={{ "--enter-delay": `${idx * 300}ms` }}
              >
                <StepCard step={s} />
              </div>
            ))}
          </div>

          {/* Second row - 2 cards centered */}
          <div className="md:col-span-3 flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {steps.slice(3, 5).map((s, idx) => (
                <div
                  key={idx + 3}
                  className={`enter-in ${inView ? "in-view" : ""} h-full`}
                  style={{ "--enter-delay": `${(idx + 3) * 300}ms` }}
                >
                  <StepCard step={s} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProgress;
