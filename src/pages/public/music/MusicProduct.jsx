import React, { useEffect, useRef } from "react";
import musicInstruments from "@/assets/images/musicinstrument.jpg";

import vectorherobg from "@/assets/icons/vectorherobg01.svg";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const MusicProduct = () => {
  const audioRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const handleMouseMove = () => {
      if (!hasPlayedRef.current && audioRef.current) {
        audioRef.current.play();
        hasPlayedRef.current = true;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className=" bg-[#0A0E17] text-white pt-32 font-body">
      {/* <Navbar /> */}
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        preload="auto"
      />
      <section
        className="relative w-full flex flex-col items-center overflow-hidden"
        style={{ background: "#0A0E17" }}
      >
        {/* Decorative Vector Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none select-none z-0">
          <div
            className="absolute"
            style={{
              width: "771.67px",
              height: "625.91px",
              top: "-150px",
              left: "-150px",
              transform: "rotate(-10deg)",
            }}
          >
            <img
              src={vectorherobg}
              alt="Hero Background"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="w-full max-w-[1213px] px-4 md:px-8 mx-auto pt-10 pb-16">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-primary-500 text-4xl md:text-[56px] lg:text-[76px] font-semibold block leading-tight uppercase text-golden-glow">
              OUR PRODUCTION
              <br className="hidden md:block" /> SERVICES
            </h1>
            <p className="text-lg md:text-lg text-white/80 max-w-xl mx-auto mt-8">
              From songwriting to mastering, our award-winning producers and
              engineers deliver radio-ready music designed to elevate your
              sound.
            </p>
          </div>
          {/* Our Services Button */}
          <div className="flex justify-start mb-8">
            <button className="flex items-center gap-2 border border-primary-500 text-primary-500 font-poppins px-4 py-2 rounded-full text-sm bg-transparent transition">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Our Services
            </button>
          </div>
          {/* Section Title and Arrows */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl lg:text-5xl font-semibold text-primary-500 tracking-wide uppercase text-golden-glow">
              Production Changes
            </h2>
            {/* <div className="flex gap-3">
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-primary-500 bg-transparent hover:bg-yellow-400 hover:text-[#0A0E17] transition">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-primary-500 bg-transparent hover:bg-yellow-400 hover:text-[#0A0E17] transition">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div> */}
          </div>
          {/* Service Card Section */}
          <div className="flex flex-col md:flex-row gap-8 items-stretch">
            {/* Image Card */}
            <div className="flex-1 bg-[#181C23] rounded-2xl overflow-hidden shadow-lg flex items-center justify-center max-w-xl w-full">
              <img
                src={musicInstruments}
                alt="Songwriting"
                className="rounded-2xl shadow-lg object-cover w-full max-w-xl h-[220px] sm:h-[300px] md:h-[340px] lg:h-[400px] xl:h-[420px]"
              />
            </div>
            {/* Text Card */}
            <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto md:mx-0">
              <h3 className="text-2xl lg:text-5xl font-semibold text-primary-500 mb-4 text-golden-glow">
                1. PRODUCTION
              </h3>
              <p className="text-gray-300 mb-6 text-md lg:text-lg">
                OMG Music Production delivers world-class artistry through
                legendary producers whose collective experience spans
                chart-topping hits, Grammy wins, and groundbreaking sounds,
                empowering artists with creativity, innovation, and proven
                commercial success.
              </p>
              <div className="flex gap-6 flex-wrap">
                <div
                  className="flex flex-col items-left bg-[#101522] border-2 border-primary-500 rounded-lg px-8 py-4 min-w-[120px] relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 215, 0, 0.08) 0%, rgba(0, 0, 0, 0) 60%)",
                    boxShadow: "inset 0 12px 48px rgba(255, 215, 0, 0.06)",
                  }}
                >
                  <span
                    className="text-primary-500 text-xl lg:text-[34px]"
                    style={{
                      fontFamily: "Poppins, serif",
                      fontWeight: 600,
                      fontStyle: "SemiBold",
                      lineHeight: "36px",
                      letterSpacing: "0%",
                      verticalAlign: "middle",
                    }}
                  >
                    35B+
                  </span>
                  <span
                    className="text-gray-300 mt-1 text-center text-xs"
                    style={{
                      fontFamily: "Poppins, ui-sans-serif, system-ui",
                      fontWeight: 400,
                      fontStyle: "Regular",
                      lineHeight: "20px",
                      letterSpacing: "0%",
                      textAlign: "left",
                      verticalAlign: "middle",
                    }}
                  >
                    Catalog Streams from <br />
                    Produced Tracks
                  </span>
                </div>
                <div
                  className="flex flex-col items-left bg-[#101522] border-2 border-primary-500 rounded-lg px-8 py-4 min-w-[120px] relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 215, 0, 0.08) 0%, rgba(0, 0, 0, 0) 60%)",
                    boxShadow: "inset 0 12px 48px rgba(255, 215, 0, 0.06)",
                  }}
                >
                  <span
                    className="text-primary-500 text-xl lg:text-[34px]"
                    style={{
                      fontFamily: "Poppins, serif",
                      fontWeight: 600,
                      fontStyle: "SemiBold",
                      lineHeight: "36px",
                      letterSpacing: "0%",
                      verticalAlign: "middle",
                    }}
                  >
                    75%
                  </span>
                  <span
                    className="text-gray-300 mt-1 text-center"
                    style={{
                      fontFamily: "Segoe UI Symbol, ui-sans-serif, system-ui",
                      fontWeight: 400,
                      fontStyle: "Regular",
                      fontSize: "12px",
                      lineHeight: "20px",
                      letterSpacing: "0%",
                      textAlign: "center",
                      verticalAlign: "middle",
                    }}
                  >
                    Hit Potential Realization
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MusicProduct;
