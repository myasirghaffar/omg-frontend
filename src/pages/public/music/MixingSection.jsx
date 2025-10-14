import React from "react";
import Navbar from "@/components/layout/Navbar";
import mixingImg from "@/assets/images/mixing-img.jpg"; // Replace with your own image
import { ArrowLeft, ArrowRight } from "lucide-react";
import RecordingSection from "./RecordingSection";

const MixingSection = () => (
  <div className="min-h-auto bg-[#0A0E17] text-white font-body">
    {/* <Navbar /> */}
    <section
      className="relative w-full flex flex-col items-center"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
        maxWidth: "1920px",
        margin: "0 auto",
      }}
    >
      <div className="w-full max-w-[1213px] px-4 md:px-8 mx-auto pt-10 pb-16">
        {/* Service Card Section */}
        <div className="flex flex-col md:flex-row gap-8 items-stretch">
          {/* Text Card */}
          <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto md:mx-0">
            <h3 className="text-2xl lg:text-5xl font-semibold text-primary-500 mb-4 text-golden-glow">
              4. MIXING
            </h3>
            <p className="text-gray-300 mb-6 text-md lg:text-lg">
              Our expert mixing engineers bring your song to life by balancing
              every element for maximum impact. We ensure each instrument and
              vocal shines, creating a powerful and immersive sound that
              connects with listeners instantly.{" "}
            </p>
            <div className="flex gap-6 flex-wrap">
              <div
                className="flex flex-col items-left bg-[#101522] border border-primary-500 rounded-lg px-8 py-4 min-w-[120px]"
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
                  30B+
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
                  Streams from Mixed Tracks
                </span>
              </div>
              <div
                className="flex flex-col items-left bg-[#101522] border border-primary-500 rounded-lg px-8 py-4 min-w-[120px]"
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
                  70%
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
                  Listener Retention Rate
                </span>
              </div>
            </div>
          </div>
          {/* Image Card */}
          <div className="flex-1 bg-[#181C23] rounded-2xl overflow-hidden shadow-lg flex items-center justify-center max-w-xl w-full">
            <img
              src={mixingImg}
              alt="Songwriting"
              className="rounded-2xl shadow-lg object-cover w-full max-w-xl h-[220px] sm:h-[300px] md:h-[340px] lg:h-[400px] xl:h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default MixingSection;
