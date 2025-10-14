"use client";

import { motion } from "framer-motion";
import { Star, Search } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import circularbg from "../../../assets/icons/circularbg.svg";
import centerPlaceholder from "../../../assets/images/robert-w-lewis.png";
import { artistBios } from "@/data/artistBios";

const CircularAvatar = ({ centerImage = centerPlaceholder }) => {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [showCard, setShowCard] = useState(false);
  const [cardPosition, setCardPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [isSmallMobile, setIsSmallMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 375 : false
  );
  const [isLargeDesktop, setIsLargeDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : false
  );
  const NUM_SLOTS = 10;
  const [hoveredPersonId, setHoveredPersonId] = useState(null);
  const [ringItems, setRingItems] = useState([]);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [detailTitle, setDetailTitle] = useState("");
  const [detailText, setDetailText] = useState("");
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsSmallMobile(window.innerWidth < 375);
      setIsLargeDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      {
        threshold: 0.25,
      }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Generate ring positions in a circle for NUM_SLOTS
  const generateProfilePositions = () => {
    const positions = [];
    const radius = isSmallMobile
      ? 100
      : isMobile
      ? 150
      : isLargeDesktop
      ? 340
      : 300;
    const centerX = 0;
    const centerY = 0;

    for (let i = 0; i < NUM_SLOTS; i++) {
      const angle = i * (360 / NUM_SLOTS) * (Math.PI / 180);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      positions.push({ x, y, angle: i * (360 / NUM_SLOTS) });
    }

    return positions;
  };

  const profilePositions = generateProfilePositions();

  // Dynamically load artist folders and images
  const assetModules = import.meta.glob(
    "../../../assets/images/*/*.{png,jpg,jpeg,webp}",
    { eager: true }
  );
  const folderToImages = {};
  Object.entries(assetModules).forEach(([path, mod]) => {
    const match = path.match(/assets\/images\/([^/]+)\/([^/]+)$/);
    if (!match) return;
    const folder = match[1];
    const filename = match[2];
    const url = mod.default || mod;
    if (!folderToImages[folder]) folderToImages[folder] = [];
    folderToImages[folder].push({ url, filename });
  });
  const cleanFolderName = (folder) => folder.replace(/^\d+\)\s*/, "");
  const nameFromFilename = (filename) =>
    filename
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\d+$/, "")
      .trim();
  const folderKeys = Object.keys(folderToImages).sort();
  const artists = folderKeys.slice(0, NUM_SLOTS).map((folder) => {
    const images = [...folderToImages[folder]].sort((a, b) =>
      a.filename.localeCompare(b.filename)
    );
    const main = images[0]?.url;
    const co = images
      .slice(1)
      .map((it) => ({ url: it.url, name: nameFromFilename(it.filename) }));
    return {
      folder,
      name: cleanFolderName(folder),
      mainImage: main,
      coImages: co,
    };
  });
  const defaultRingItems = artists.map((a) => ({
    image: a.mainImage,
    name: a.name,
  }));
  useEffect(() => {
    setRingItems(defaultRingItems);
  }, []);

  // Get long-form bio from data file
  const getBioFor = (name) => {
    const entry = artistBios[name];
    if (entry?.bio) return entry.bio;
    return "This is placeholder long-form information about the selected industry leader. Replace this text with a full biography, key credits, accolades, and notable collaborations. You can also add links, timelines, and media later.";
  };

  const openDetailModal = (name) => {
    setDetailTitle(name || "Artist Profile");
    setDetailText(getBioFor(name));
    setIsDetailOpen(true);
  };
  const closeDetailModal = () => setIsDetailOpen(false);

  // Sample profile data
  const profiles = [
    {
      name: "Charles Big Chuck Stanton",
      role: "A&R Executive",
      company: "Drama Family Entertainment",
      expertise: ["Artist Development", "Talent Scouting"],
      quote:
        "Great artists aren't just found, they're developed with vision and patience.",
    },
    {
      name: "Kerry Gordy",
      role: "Producer",
      company: "CEO of Kerry...",
      expertise: ["Music Production", "Sound Engineering"],
      quote:
        "Every hit song starts with a great melody and ends with perfect execution.",
    },
    {
      name: "Steve Rifkind",
      role: "Manager",
      company: "Loud Music Group",
      expertise: ["Artist Management", "Brand Development"],
      quote: "Success in music is 10% talent and 90% strategy.",
    },
    {
      name: "Sylvia Rhone",
      role: "Engineer",
      company: "Chairwoman & CEO...",
      expertise: ["Audio Engineering", "Studio Production"],
      quote: "The best recordings capture not just sound, but emotion.",
    },
    {
      name: "Vassal Benford",
      role: "A&R",
      company: "Benford & Canton...",
      expertise: ["Artist Development", "Market Analysis"],
      quote: "Finding the next big thing requires both instinct and data.",
    },
    {
      name: "DJ Battlecat",
      role: "Executive",
      company: "Battlecat Productions",
      expertise: ["Business Strategy", "Artist Relations"],
      quote: "The music business is about building lasting relationships.",
    },
    {
      name: "Raphael Saadiq",
      role: "Director",
      company: "Rafiel Saadiq Music",
      expertise: ["Creative Direction", "Project Management"],
      quote: "Great music transcends genres and generations.",
    },
    {
      name: "Tommy Brown",
      role: "VP",
      company: "Champaign Therapy",
      expertise: ["Executive Leadership", "Strategic Planning"],
      quote:
        "Innovation in music comes from understanding the past and embracing the future.",
    },
    {
      name: "Rodney Darkchild Jerkins",
      role: "Manager",
      company: "Darkchild Productions",
      expertise: ["Artist Management", "Tour Coordination"],
      quote:
        "The best managers are the ones who become family to their artists.",
    },
    {
      name: "Al Sherrod Lambert",
      role: "Producer",
      company: "Realist In the...",
      expertise: ["Music Production", "Songwriting"],
      quote:
        "A great producer knows when to lead and when to let the artist shine.",
    },
  ];

  // Hover handling
  const applyHoverState = (hoverIndex) => {
    const artist = artists[hoverIndex];
    if (!artist) return;

    setIsBlinking(true);

    const newRing = new Array(NUM_SLOTS);
    newRing[hoverIndex] = {
      image: artist.mainImage,
      name: artist.name,
      isMain: true,
    };

    const otherPositions = Array.from({ length: NUM_SLOTS }, (_, i) => i)
      .filter((i) => i !== hoverIndex)
      .sort((a, b) => profilePositions[a].y - profilePositions[b].y);

    let ci = 0;
    for (let k = 0; k < otherPositions.length; k++) {
      const pos = otherPositions[k];
      const co = artist.coImages[ci];
      if (co) {
        newRing[pos] = { image: co.url, name: co.name, isCo: true };
        ci++;
      } else {
        newRing[pos] = { blackedOut: true };
      }
    }
    setRingItems(newRing);
  };

  // Updated computeCardPosition to place popup on left or right based on avatar position
  const computeCardPosition = (position, index) => {
    const angle = index * (360 / NUM_SLOTS); // Angle in degrees
    let cardX, cardY;

    // Determine if the avatar is on the left (90° to 270°) or right (270° to 90°)
    const isLeftSide = angle > 90 && angle < 270;

    // Set horizontal position: left side gets negative x, right side gets positive x
    cardX = isLeftSide ? -220 : 220; // Adjust offset for popup width
    // Center vertically relative to the avatar
    cardY = position.y;

    // Ensure the popup stays within bounds
    const maxDistance = 300; // Maximum distance from center
    const distance = Math.sqrt(cardX * cardX + cardY * cardY);
    if (distance > maxDistance) {
      const scale = maxDistance / distance;
      cardX *= scale;
      cardY *= scale;
    }

    return { x: cardX, y: cardY };
  };

  const showProfileCard = (profile, position, index) => {
    setSelectedProfile(profile);
    setCardPosition(computeCardPosition(position, index));
    setShowCard(true);
  };

  const hideProfileCard = () => {
    setShowCard(false);
    setHoveredPersonId(null);
    setRingItems(defaultRingItems);
    setIsBlinking(false);
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 bg-[#0A0E17] relative overflow-visible"
    >
      <style jsx>{`
        @keyframes slowBlink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
        .slow-blink {
          animation: slowBlink 2s ease-in-out infinite;
        }
      `}</style>
      {/* Background Golden Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-radial from-primary-500/20 to-transparent"></div>
      </div>
      {/* Circular Background SVG */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <motion.img
          src={circularbg}
          alt="Circular Background"
          className="w-full max-w-4xl h-auto opacity-20"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 60,
            ease: "linear",
          }}
          style={{ transformOrigin: "50% 50%" }}
        />
      </div>
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Poster-style heading */}
        <div className="text-center pt-4 mb-6 sm:mb-8 select-text">
          <div
            className={`text-primary-500 font-heading uppercase tracking-[0.18em] text-2xl sm:text-4xl md:text-7xl lg:text-8xl mb-2 sm:mb-3 split-in text-golden-glow ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("OPULENCE").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 30}ms` }}
              >
                {ch}
              </span>
            ))}
          </div>
          <div
            className={`text-primary-500 font-heading uppercase tracking-[0.35em] text-lg sm:text-xl md:text-3xl mt-1 md:-mt-3 split-in ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("MUSIC GROUP").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 30}ms` }}
              >
                {ch}
              </span>
            ))}
          </div>
          <div
            className={`text-[#C6C6C6] uppercase tracking-[0.25em] text-[8px] sm:text-[10px] md:text-sm mt-1 sm:mt-2 enter-in ${
              inView ? "in-view" : ""
            }`}
            style={{ "--enter-delay": "120ms" }}
          >
            THE FUTURE OF LUXURY MUSIC & ENTERTAINMENT
          </div>
        </div>
        <div className="relative flex justify-center items-center min-h-[350px] sm:min-h-[400px] md:min-h-[750px] w-full">
          {/* Centered wrapper for the entire network */}
          <div
            className="relative w-full max-w-5xl mx-auto flex justify-center items-center"
            onMouseLeave={hideProfileCard}
          >
            {/* Central Image */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{
                scale: hoveredPersonId !== null ? 0.9 : 1,
                rotate: 0,
                y: hoveredPersonId !== null ? 10 : 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.5,
                type: "spring",
                stiffness: 120,
              }}
              className="relative z-10"
            >
              <div
                className={`relative w-24 h-24 sm:w-32 sm:h-32 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl ${
                  hoveredPersonId !== null ? "ring-4 ring-primary-500" : ""
                }`}
              >
                <img
                  src={
                    (hoveredPersonId !== null &&
                      (ringItems[hoveredPersonId]?.image ||
                        artists[hoveredPersonId]?.mainImage)) ||
                    "" ||
                    "/placeholder.svg"
                  }
                  alt="Center Artist"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
                    hoveredPersonId !== null ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                    hoveredPersonId !== null ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-80 md:h-80 rounded-full border-4 border-primary-500 overflow-hidden shadow-2xl">
                    <img
                      src={centerImage}
                      alt="Robert W Lewis"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div
                className={`absolute top-full mt-2 sm:mt-3 md:mt-4 left-1/2 -translate-x-1/2 text-center transition-opacity duration-200 ${
                  hoveredPersonId !== null ? "opacity-0" : "opacity-100"
                }`}
              >
                <div className="uppercase tracking-wider text-[9px] sm:text-[10px] md:text-sm text-[#CBB88C] font-semibold">
                  Robert
                </div>
                <div className="text-[8px] sm:text-[9px] md:text-xs text-[#C6C6C6] mt-0.5">
                  W Lewis
                </div>
              </div>
            </motion.div>
            {/* Central info for hovered person */}
            {hoveredPersonId !== null && showCard && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: cardPosition.x,
                  y: cardPosition.y,
                }}
                transition={{ duration: 0.3 }}
                className="absolute bg-black/70 backdrop-blur-sm border border-primary-500 rounded-xl px-2 py-2 sm:px-3 sm:py-2 md:px-6 md:py-4 text-center z-20 w-[200px] sm:w-[240px] md:w-[420px]"
              >
                <div className="text-white font-heading text-xs sm:text-sm md:text-lg font-bold">
                  {artists[hoveredPersonId]?.name ||
                    profiles[hoveredPersonId]?.name}
                </div>
                {artistBios[artists[hoveredPersonId]?.name]?.role && (
                  <div className="text-primary-500 text-[10px] sm:text-xs md:text-sm font-semibold">
                    {artistBios[artists[hoveredPersonId]?.name]?.role}
                  </div>
                )}
                {artistBios[artists[hoveredPersonId]?.name]?.title && (
                  <div className="text-gray-300 text-[10px] sm:text-xs md:text-sm">
                    {artistBios[artists[hoveredPersonId]?.name]?.title}
                  </div>
                )}
                <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mt-2">
                  {(
                    artistBios[artists[hoveredPersonId]?.name]?.expertise ||
                    profiles[hoveredPersonId]?.expertise ||
                    []
                  ).map((skill, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center bg-gray-800 text-primary-500 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-[8px] sm:text-[10px] md:text-xs"
                    >
                      {i === 0 ? (
                        <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />
                      ) : (
                        <Search className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />
                      )}
                      {skill}
                    </span>
                  ))}
                </div>
                {(artistBios[artists[hoveredPersonId]?.name]?.quote ||
                  profiles[hoveredPersonId]?.quote) && (
                  <p className="text-gray-400 text-[8px] sm:text-[10px] md:text-sm italic mt-2">
                    "
                    {artistBios[artists[hoveredPersonId]?.name]?.quote ||
                      profiles[hoveredPersonId]?.quote}
                    "
                  </p>
                )}
                <div className="mt-2 sm:mt-3">
                  <button
                    onClick={() =>
                      openDetailModal(
                        artists[hoveredPersonId]?.name ||
                          profiles[hoveredPersonId]?.name
                      )
                    }
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-primary-500 text-primary-500 text-[10px] sm:text-xs md:text-sm hover:bg-primary-500 hover:text-black transition ${
                      isBlinking ? "slow-blink" : ""
                    }`}
                  >
                    NOTABLE PROJECTS
                  </button>
                </div>
              </motion.div>
            )}
            <div className="">
              {profilePositions.map((position, index) => {
                const slot = ringItems[index] || {};
                const isDimmed = false;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.8 + index * 0.1,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{ scale: isDimmed ? 1 : 1.1, zIndex: 30 }}
                    className={`absolute cursor-pointer ${
                      slot.blackedOut ? "opacity-0" : ""
                    }`}
                    style={{
                      left: isSmallMobile
                        ? `calc(42% + ${position.x}px)`
                        : isMobile
                        ? `calc(45% + ${position.x}px)`
                        : `calc(45% + ${position.x}px)`,
                      top: isSmallMobile
                        ? `calc(32% + ${position.y}px)`
                        : isMobile
                        ? `calc(30% + ${position.y}px)`
                        : `calc(30% + ${position.y}px)`,
                      transform: "translate(-50%, -50%)",
                    }}
                    onMouseEnter={() => {
                      if (!slot.image) return;
                      setHoveredPersonId(index);
                      setSelectedProfile({
                        name: slot.name || artists[index]?.name,
                        role: profiles[index % profiles.length]?.role,
                        company: profiles[index % profiles.length]?.company,
                        expertise: profiles[index % profiles.length]?.expertise,
                        quote: profiles[index % profiles.length]?.quote,
                      });
                      applyHoverState(index);
                      showProfileCard(
                        {
                          name: slot.name || artists[index]?.name,
                          role: profiles[index % profiles.length]?.role,
                          company: profiles[index % profiles.length]?.company,
                          expertise:
                            profiles[index % profiles.length]?.expertise,
                          quote: profiles[index % profiles.length]?.quote,
                        },
                        position,
                        index
                      );
                    }}
                    onTouchStart={() => {
                      if (!slot.image) return;
                      setHoveredPersonId(index);
                      setSelectedProfile({
                        name: slot.name || artists[index]?.name,
                        role: profiles[index % profiles.length]?.role,
                        company: profiles[index % profiles.length]?.company,
                        expertise: profiles[index % profiles.length]?.expertise,
                        quote: profiles[index % profiles.length]?.quote,
                      });
                      applyHoverState(index);
                      showProfileCard(
                        {
                          name: slot.name || artists[index]?.name,
                          role: profiles[index % profiles.length]?.role,
                          company: profiles[index % profiles.length]?.company,
                          expertise:
                            profiles[index % profiles.length]?.expertise,
                          quote: profiles[index % profiles.length]?.quote,
                        },
                        position,
                        index
                      );
                    }}
                  >
                    <div className="relative group">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 md:w-24 md:h-24 rounded-full border-2 border-primary-500 flex items-center justify-center overflow-hidden shadow-lg transition-all duration-300 ${
                          isBlinking &&
                          hoveredPersonId !== null &&
                          hoveredPersonId !== index
                            ? "slow-blink"
                            : ""
                        }`}
                      >
                        {slot.blackedOut ? (
                          <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-16 md:h-16 bg-gray-700 rounded-full"></div>
                          </div>
                        ) : (
                          <>
                            <img
                              src={slot.image}
                              alt={slot.name || "artist"}
                              className="w-10 h-10 sm:w-12 sm:h-12 md:w-24 md:h-24 h-full object-cover rounded-full"
                              onError={(e) => {
                                e.target.style.display = "none";
                                e.target.nextSibling.style.display = "flex";
                              }}
                            />
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-20 md:h-20 bg-gray-700 rounded-full flex items-center justify-center relative hidden">
                              <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-xs sm:text-sm md:text-lg font-body">
                                  {(slot.name || "")
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      <div
                        className={`mt-1 sm:mt-2 text-center hidden md:block ${
                          slot.blackedOut ? "opacity-40" : ""
                        }`}
                      >
                        <div className="uppercase tracking-wider text-[9px] md:text-[10px] text-[#CBB88C]">
                          {slot.blackedOut
                            ? ""
                            : slot.name || artists[index]?.name}
                        </div>
                        <div
                          className={`text-[9px] md:text-[10px] text-[#C6C6C6] transition-opacity duration-200 ${
                            hoveredPersonId !== null
                              ? "opacity-0"
                              : "opacity-100"
                          }`}
                        >
                          {slot.blackedOut
                            ? ""
                            : profiles[index % profiles.length]?.company}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
        {/* Bottom tagline */}
        <div className="mt-8 sm:mt-10 md:mt-12 text-center">
          <p
            className={`text-primary-500 tracking-[0.25em] text-[8px] sm:text-[10px] md:text-base select-text uppercase enter-in ${
              inView ? "in-view" : ""
            }`}
            style={{ "--enter-delay": "150ms" }}
          >
            POWERED BY 35 YEARS OF INFLUENCE.
            <br className="hidden sm:block" /> BUILT FOR THE NEXT 35.
          </p>
        </div>
      </div>
      {/* Expanded Detail Modal */}
      {isDetailOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 px-4"
          onClick={closeDetailModal}
        >
          <div
            className="relative w-full max-w-3xl bg-[#0B0F17] border border-primary-500 rounded-2xl p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-heading text-primary-500 mb-2">
                  {detailTitle}
                </h3>
                <p className="text-gray-300 leading-relaxed whitespace-pre-line text-sm md:text-base">
                  {detailText}
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeDetailModal}
                className="px-5 py-2 rounded-lg bg-primary-500 text-black text-sm md:text-base hover:bg-primary-500/90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CircularAvatar;
