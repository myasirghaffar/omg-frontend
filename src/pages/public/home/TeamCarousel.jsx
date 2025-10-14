import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import profile1 from "@/assets/images/robert-w-lewis.png";
import profile2 from "@/assets/images/points.png";
import profile3 from "@/assets/images/marcus.png";
import profile4 from "@/assets/images/mark.png";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { IoMdPlay } from "react-icons/io";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const teamData = [
  {
    name: "Robert",
    position: "Founder & CEO",
    image: profile1,
  },
  {
    name: "Points",
    position: "Senior VP A&R",
    image: profile2,
  },
  {
    name: "Mark",
    position: "CFO",
    image: profile4,
  },

  // Add more team members as needed
];

const TeamCard = ({ name, position, image, index, inView }) => {
  return (
    <div
      className={`relative overflow-hidden group aspect-[0.8] h-[420px] w-full md:h-[500px] enter-in ${
        inView ? "in-view" : ""
      }`}
      style={{ "--enter-delay": `${(index ?? 0) * 300}ms` }}
    >
      {/* Card Border with gradient */}
      <div className="absolute inset-0 rounded-[24px] p-[1px] bg-gradient-to-b from-[#FFFFFF14] to-transparent">
        <div className="h-full w-full bg-[#020305] rounded-[24px] overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          {/* Dark overlay that's always visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

          {/* Content container */}
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-[#1a1b21] rounded-b-[24px]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[24px] font-heading text-white mb-1">
                  {name}
                </h3>
                <p className="text-gray-400 text-[14px]">{position}</p>
              </div>
              <div className="flex items-center gap-2 p-2">
                <button className="w-10 h-10 bg-gradient-to-r from-[#F5F5F533] to-[#D9D9D91A] rounded-full flex items-center justify-center border border-[#FFFFFF14] transition-all duration-300 hover:bg-primary-500/20 hover:border-primary-500/50">
                  <IoMdPlay className="w-4 h-4 text-white ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      if (isMobile) {
        return prevIndex >= teamData.length - 1 ? 0 : prevIndex + 1;
      } else {
        // On desktop, stop at last possible position to show 3 cards
        return prevIndex >= teamData.length - 3 ? 0 : prevIndex + 1;
      }
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      if (isMobile) {
        return prevIndex <= 0 ? teamData.length - 1 : prevIndex - 1;
      } else {
        // On desktop, stop at first position
        return prevIndex <= 0 ? teamData.length - 3 : prevIndex - 1;
      }
    });
  };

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
    <section ref={sectionRef} className="py-20 relative bg-[#020305]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tag and Title */}
        <div className="mb-12">
          <button
            className={`inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-6 enter-in ${
              inView ? "in-view" : ""
            }`}
          >
            <span className="flex items-center gap-2 text-primary-500 text-sm font-poppins font-heading">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
              Meet Our Team
            </span>
          </button>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 font-heading split-in text-golden-glow ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("MEET THE TEAM BEHIND OMG").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 20}ms` }}
              >
                {ch}
              </span>
            ))}
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex gap-8 transition-transform duration-500 ease-in-out w-full"
              style={{
                transform: isMobile
                  ? `translateX(calc(-${currentIndex * 100}% - ${
                      currentIndex * 2
                    }rem))`
                  : `translateX(calc(-${currentIndex * (100 / 3)}% - ${
                      currentIndex * 2
                    }rem))`,
              }}
            >
              {teamData.map((member, index) => (
                <div
                  key={index}
                  className="w-full md:w-[calc((100%-4rem)/3)] flex-shrink-0"
                >
                  <TeamCard {...member} index={index} inView={inView} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div
            className={`flex gap-2 ${
              isMobile ? "justify-center mt-8" : "absolute -top-20 right-0"
            }`}
          >
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full flex items-center justify-center border border-primary-500 hover:bg-primary-500 transition-all group"
            >
              <FaArrowLeft className="w-6 h-6 text-primary-500 group-hover:text-black transition-colors" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full flex items-center justify-center border border-primary-500 hover:bg-primary-500 transition-all group"
            >
              <FaArrowRight className="w-6 h-6 text-primary-500 group-hover:text-black transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamCarousel;
