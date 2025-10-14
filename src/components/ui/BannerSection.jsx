import bannerImage from "@/assets/images/banner-img.png";

import { useEffect, useRef, useState } from "react";
import starsgolden from "../../assets/icons/starsgolden.svg";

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
      '"To Democratize Access To The Music Industry\'s Inner Circle And Transform Talented Artists Into Global Superstars Through The Power Of Authentic Relationships And Strategic Partnerships."';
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
              className={`flex items-center gap-2 mb-4 border border-white/40 px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-full text-gray-200 text-xs sm:text-sm font-medium shadow enter-in ${
                inView ? "in-view" : ""
              }`}
              style={{ "--enter-delay": "60ms" }}
            >
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
              Mission Statement
            </button>

            <h4
              className={`text-center text-white tracking-wide mx-auto max-w-[60rem] text-lg lg:text-[26px] font-playfair leading-relaxed split-in ${
                inView ? "in-view" : ""
              }`}
            >
              {renderAnimatedQuote()}
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
