import React from "react";
// import Navbar from "@/components/layout/Navbar";
import vectorherobg from "@/assets/icons/vectorherobg01.svg";
// import MeetTeam from "./MeetTeam";
import GetInTouch from "../../../components/ui/GetInTouch";
import PersonalMentors from "./PersonalMentors";

const OmgMentor = () => (
  <div className="min-h-screen pt-32 pb-16 bg-[#0A0E17] text-white font-body">
    {/* <Navbar /> */}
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
      <div className="w-full max-w-[1440px] px-4 md:px-8 mx-auto pt-16 pb-16">
        <div className="text-center mb-10">
          <h1 className="text-primary-500 text-4xl md:text-[56px] lg:text-[76px] font-semibold block leading-tight uppercase text-golden-glow">
            OMG MENTORS
          </h1>
          <p className="text-lg md:text-lg text-white/80 max-w-xl mx-auto mt-8">
            A tribute to the legends who shaped our vision and continue to
            inspire our mission. Their wisdom guides every decision we make and
            every artist we develop.
          </p>
        </div>
      </div>
    </section>
    <PersonalMentors />
    <GetInTouch />
  </div>
);

export default OmgMentor;
