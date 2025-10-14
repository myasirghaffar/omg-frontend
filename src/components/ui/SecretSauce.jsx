import { useEffect, useRef, useState } from "react";
import starsgolden from "../../assets/icons/starsgolden.svg";

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  cardStyle = "bg-[#0F131A]",
  hoverGradient = "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
}) => {
  return (
    <div
      className={`flex flex-col ${cardStyle} justify-center backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8 transition-all duration-300 group hover:border-primary-500 relative overflow-hidden`}
    >
      {/* Gradient overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:backdrop-blur-[20px] transition-opacity duration-300"
        style={{
          background: hoverGradient,
        }}
      />
      {/* Content wrapper to stay above gradient */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="bg-[#D4AF371A] w-12 h-12 rounded-full flex items-center border border-primary-500/50 justify-center mb-6 group-hover:bg-gradient-to-r group-hover:from-[#FDC700] group-hover:to-[#FE9A00]">
          <Icon className="w-6 h-6 text-primary-500 group-hover:text-black" />
        </div>
        <h3 className="text-xl md:text-xl font-semibold text-white group-hover:text-primary-500 mb-4 font-heading">
          {title}
        </h3>
        <p className="text-white/80 font-normal text-[1rem] group-hover:text-white">
          {description}
        </p>
      </div>
    </div>
  );
};

const SecretSauce = ({
  tagline = "Our Secret Sauce",
  heading = "WHERE EXPERIENCE MEETS \n OPPORTUNITY",
  description = "",
  features = [],
  background = "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
  cardStyle,
  hoverGradient,
}) => {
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
    <section ref={sectionRef} className="py-20 relative" style={{ background }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-primary-500/20 to-transparent opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Tagline */}
        {tagline && (
          <div
            className={`flex justify-center mb-6 enter-in ${
              inView ? "in-view" : ""
            }`}
            style={{ "--enter-delay": "50ms" }}
          >
            <div className="inline-flex items-center gap-2 border border-primary-500 px-4 py-2 rounded-full select-text">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
              <span
                className={`flex items-center text-primary-500 text-sm font-heading split-in ${
                  inView ? "in-view" : ""
                }`}
              >
                {Array.from(tagline).map((ch, i) => (
                  <span
                    key={i}
                    className="char"
                    style={{ animationDelay: `${i * 12}ms` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </div>
          </div>
        )}

        {/* Main Heading */}
        {heading && (
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 text-center mb-6 font-heading select-text split-in text-golden-glow ${
              inView ? "in-view" : ""
            }`}
          >
            {heading.split("\n").map((line, i) => {
              let idxCounter = 0;
              const tokens = line.split(/(\s+)/);
              return (
                <div key={i}>
                  {tokens.map((token, tIdx) => {
                    const isSpace = /\s+/.test(token);
                    if (isSpace)
                      return <span key={`sp-${i}-${tIdx}`}>{token}</span>;
                    return (
                      <span key={`wd-${i}-${tIdx}`} className="inline-block">
                        {Array.from(token).map((ch) => {
                          const el = (
                            <span
                              key={`ch-${i}-${idxCounter}`}
                              className="char"
                              style={{ animationDelay: `${idxCounter * 20}ms` }}
                            >
                              {ch}
                            </span>
                          );
                          idxCounter += 1;
                          return el;
                        })}
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </h2>
        )}

        {/* Description */}
        {description && (
          <p
            className={`text-gray-300 text-center max-w-3xl mx-auto mb-16 font-normal text-[1rem] select-text split-in ${
              inView ? "in-view" : ""
            }`}
          >
            {(() => {
              const tokens = description.split(/(\s+)/);
              const elements = [];
              let i = 0;
              tokens.forEach((token, tIdx) => {
                const isSpace = /\s+/.test(token);
                if (isSpace) {
                  elements.push(<span key={`sp-desc-${tIdx}`}>{token}</span>);
                  return;
                }
                elements.push(
                  <span key={`wd-desc-${tIdx}`} className="inline-block">
                    {Array.from(token).map((ch) => {
                      const el = (
                        <span
                          key={`ch-desc-${i}`}
                          className="char"
                          style={{ animationDelay: `${i * 5}ms` }}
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
          </p>
        )}

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`enter-in ${inView ? "in-view" : ""}`}
              style={{ "--enter-delay": `${index * 400}ms` }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                cardStyle={cardStyle}
                hoverGradient={hoverGradient}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecretSauce;
