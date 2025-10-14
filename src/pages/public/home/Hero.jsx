import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CiLogin } from "react-icons/ci";
import vectorherobg from "../../../assets/icons/vectorherobg01.svg";
import starsgolden from "../../../assets/icons/starsgolden.svg";
const Hero = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);

  useEffect(() => {
    let intervalId;
    const move = () => {
      const container = containerRef.current;
      const width = container?.offsetWidth ?? window.innerWidth;
      const height = container?.offsetHeight ?? 600;
      // Compute a movement range based on container size
      const rangeX = Math.max(120, Math.floor((width - 600) / 2));
      const rangeY = Math.max(80, Math.floor((height - 400) / 2));
      const nextX = Math.round((Math.random() * 2 - 1) * rangeX);
      const nextY = Math.round((Math.random() * 2 - 1) * rangeY);
      setOffset({ x: nextX, y: nextY });
    };

    move();
    intervalId = setInterval(move, 9000);
    return () => clearInterval(intervalId);
  }, []);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Word-safe animated description with highlighted segment
  const buildDescriptionSpans = () => {
    const parts = [
      {
        text: "Built on 40+ years of real industry relationships, OMG is not just a record label — it's a fully integrated ecosystem offering elite music services, global distribution, and industry-grade branding to both signed and independent artists. ",
      },
    ];
    const elements = [];
    let index = 0;
    parts.forEach((part, partIdx) => {
      const tokens = part.text.split(/(\s+)/); // keep spaces
      tokens.forEach((token, tokenIdx) => {
        const isSpace = /\s+/.test(token);
        if (isSpace) {
          elements.push(
            <span key={`space-${partIdx}-${tokenIdx}`}>{token}</span>
          );
          return;
        }
        elements.push(
          <span
            key={`word-${partIdx}-${tokenIdx}`}
            className={`inline-block ${
              part.highlight ? "text-primary-500" : ""
            }`}
          >
            {Array.from(token).map((ch) => {
              const el = (
                <span
                  key={`desc-${index}`}
                  className="char"
                  style={{ animationDelay: `${index * 8}ms` }}
                >
                  {ch}
                </span>
              );
              index += 1;
              return el;
            })}
          </span>
        );
      });
      // Insert a deliberate line break after the third segment to match layout
      if (partIdx === 2) {
        elements.push(<br key="desc-br" className="hidden md:block" />);
      }
    });
    return elements;
  };
  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-[#0A0E17] flex items-center justify-center overflow-hidden z-10 pt-8 pb-8"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute"
          style={{
            width: "771.6652796528106px",
            height: "625.9072847179522px",
            top: "",
            left: "",
            transform: `translate(${offset.x}px, ${offset.y}px) rotate(-100deg)`,
            transition: "transform 10s ease-in-out",
            // opacity: '.1',
          }}
        >
          <img
            src={vectorherobg}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Tagline Box */}
        <div
          className={`inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-8 enter-in ${
            inView ? "in-view" : ""
          }`}
          style={{ "--enter-delay": "100ms" }}
        >
          {/* <Zap className="h-4 w-4 text-primary-500 mr-2" /> */}
          <span className="flex items-center gap-2 text-primary-500 text-sm font-medium font-heading">
            <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
            THE MUSIC INDUSTRY'S MOST POWERFUL NETWORK
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl md:text-7xl lg:text-8xl font-semibold mb-8 leading-tight font-heading gap-8 text-golden-glow">
          <span
            className={`text-primary-500 text-4xl md:text-[56px] lg:text-[66px] block leading-tight split-in ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("WHERE LEGENDS FUEL").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                {ch}
              </span>
            ))}
          </span>
          <span
            className={`text-white text-4xl md:text-[56px] lg:text-[66px] block leading-tight split-in ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("THE FUTURE").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                {ch}
              </span>
            ))}
          </span>
        </h1>

        {/* Description */}
        <p
          className={`text-lg md:text-lg text-white max-w-5xl mx-auto mb-12 leading-relaxed font-body split-in font-normal text-[#FFFFFFCC] ${
            inView ? "in-view" : ""
          }`}
        >
          {buildDescriptionSpans()}
        </p>
        <p
          className={`text-lg md:text-xl text-white max-w-4xl mx-auto mb-12 leading-relaxed font-body split-in font-normal text-white ${
            inView ? "in-view" : ""
          }`}
        >
          {Array.from(
            "Our exclusive network opens doors that others can't even see."
          ).map((ch, i) => (
            <span
              key={i}
              className="char"
              style={{ animationDelay: `${i * 35}ms` }}
            >
              {ch}
            </span>
          ))}
        </p>

        {/* Call-to-Action Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center enter-in ${
            inView ? "in-view" : ""
          }`}
          style={{ "--enter-delay": "200ms" }}
        >
          <button
            onClick={() => navigate("/omg-labels#demo-form")}
            className="bg-primary-500 text-black px-8 py-4 rounded-md hover:bg-primary-400 transition-colors flex items-center text-md font-body holo-btn cursor-pointer"
            style={{ "--enter-delay": "220ms" }}
          >
            Submit your Demo
            <CiLogin className="ml-2 h-5 w-5" />
          </button>
          <button
            onClick={() => navigate("/about")}
            className="border border-primary-500 text-primary-500 px-8 py-4 rounded-md hover:bg-primary-500 hover:text-black transition-colors flex items-center text-md font-body holo-btn"
            style={{ "--enter-delay": "260ms" }}
          >
            Explore Our World
            <CiLogin className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
