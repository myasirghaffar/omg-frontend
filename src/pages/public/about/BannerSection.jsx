import bannerImage from "@/assets/images/banner-img.png";

import { useEffect, useRef, useState } from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const BannerSection = () => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => e.forEach((x) => setInView(x.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Build animated text without breaking words across lines
  const renderAnimatedQuote = () => {
    const text =
      '"At our core, Opulence Music Group is a hybrid platform — blending top-tier distribution, marketing, and artist services with CRM-driven automation to make career growth scalable, transparent, and accessible."';
    const tokens = text.split(/(\s+)/); // keep spaces as tokens
    const elements = [];
    let charIndex = 0;
    tokens.forEach((token, tokenIdx) => {
      const isSpace = /\s+/.test(token);
      if (isSpace) {
        // render spaces as normal text to allow wrapping between words only
        elements.push(<span key={`space-${tokenIdx}`}>{token}</span>);
        return;
      }
      // Wrap each word to prevent breaking inside the word
      elements.push(
        <span key={`word-${tokenIdx}`} className="inline-block">
          {Array.from(token).map((ch) => {
            const el = (
              <span
                key={`ch-${charIndex}`}
                className="char"
                style={{ animationDelay: `${charIndex * 6}ms` }}
              >
                {ch}
              </span>
            );
            charIndex += 1;
            return el;
          })}
        </span>
      );
    });
    return elements;
  };
  const renderAnimatedQuote2 = () => {
    const text =
      "We serve artists, managers, and independent labels who want more than just access — they want advantage.";
    const tokens = text.split(/(\s+)/); // keep spaces as tokens
    const elements = [];
    let charIndex = 0;
    tokens.forEach((token, tokenIdx) => {
      const isSpace = /\s+/.test(token);
      if (isSpace) {
        elements.push(<span key={`space-${tokenIdx}`}>{token}</span>);
        return;
      }
      elements.push(
        <span key={`word-${tokenIdx}`} className="inline-block">
          {Array.from(token).map((ch) => {
            const el = (
              <span
                key={`ch-${charIndex}`}
                className="char"
                style={{ animationDelay: `${charIndex * 6}ms` }}
              >
                {ch}
              </span>
            );
            charIndex += 1;
            return el;
          })}
        </span>
      );
    });
    return elements;
  };
  return (
    <section ref={ref} className="w-full bg-[#0A0E17] py-12 sm:py-16 md:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <div className="relative w-full lg:w-[68.75rem] lg:h-[25.125rem] rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-[0_4px_32px_rgba(0,0,0,0.4)]">
          {/* Background image */}
          <img
            src={bannerImage}
            alt="Mission banner"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 rounded-xl" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 md:px-8 py-8 md:py-12">
            <button
              className={`flex items-center gap-2 mb-4 border border-white/40 px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-full text-gray-200 text-xs sm:text-sm font-poppins shadow enter-in ${
                inView ? "in-view" : ""
              }`}
              style={{ "--enter-delay": "60ms" }}
            >
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              What We Do
            </button>

            <h4
              className={`text-center text-white font-semibold font-body tracking-wide mx-auto max-w-[60rem] text-xl leading-relaxed split-in ${
                inView ? "in-view" : ""
              }`}
            >
              {renderAnimatedQuote()}
            </h4>
            <p
              className={`text-center text-white font-body tracking-wide mx-auto max-w-[30rem] text-md leading-relaxed split-in mt-6 ${
                inView ? "in-view" : ""
              }`}
            >
              {renderAnimatedQuote2()}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
