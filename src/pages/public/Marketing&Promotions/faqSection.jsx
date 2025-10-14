import React, { useState } from "react";
import faqimage from "../../../assets/images/faqimage.jpg";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(1); // Q2 is open by default

  const faqs = [
    {
      question: "Can you guarantee placements?",
      answer:
        "Only Platinum Tier offers guaranteed editorial placement due to insider access. Bronze and Gold are based on strategic submission and curation but cannot promise placements.",
    },
    {
      question: "How long does a playlist campaign take?",
      answer:
        "Typically, 2–6 weeks from submission to first results, depending on the tier and release date coordination.",
    },
    {
      question: "What genres do you specialize in?",
      answer:
        "We work across all genres: Hip-Hop, R&B, Pop, EDM, Afrobeats, Latin, Alternative, Country, and more.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-8">
              <span className="text-primary-500 text-sm flex items-center gap-2">
                <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
                FAQs
              </span>
            </div>

            <h2 className="font-heading font-semibold text-primary-500 text-3xl sm:text-4xl md:text-5xl leading-tight tracking-wide mb-8 uppercase text-golden-glow">
              Frequently Asked Questions
            </h2>

            {/* FAQ Accordion */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`border border-primary-500/20 rounded-2xl overflow-hidden transition-all duration-300 relative ${
                    openIndex === index
                      ? "border-primary-500/40"
                      : "bg-[#0F131A] hover:border-primary-500/30"
                  }`}
                  style={
                    openIndex === index
                      ? {
                          background:
                            "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
                        }
                      : {}
                  }
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className={`w-full px-6 py-4 text-left flex items-center justify-between transition-colors duration-300 relative z-10 ${
                      openIndex === index
                        ? "text-primary-500"
                        : "text-white hover:text-primary-500"
                    }`}
                  >
                    <span className="font-medium text-sm md:text-base">
                      Q{index + 1}. {faq.question}
                    </span>
                    <div className="flex-shrink-0 ml-4">
                      {openIndex === index ? (
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M20 12H4"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      )}
                    </div>
                  </button>

                  {openIndex === index && (
                    <div className="px-6 pb-4 relative z-10">
                      <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative rounded-3xl overflow-hidden border border-[#FFFFFF14] shadow-2xl">
            <img
              src={faqimage}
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

export default FaqSection;
