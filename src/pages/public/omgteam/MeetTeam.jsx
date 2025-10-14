import React, { useState } from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaPinterest,
} from "react-icons/fa";
import { Star } from "lucide-react";
import Modal from "@/components/ui/Modal";
import profile1 from "@/assets/images/dj-camper.jpg";
import profile2 from "@/assets/images/eric-hudson.jpg";
import profile3 from "@/assets/images/harmony-samuels.jpg";
import profile4 from "@/assets/images/tommy-brown.jpg";
import profile5 from "@/assets/images/rodney-jerkins.jpg";
import profile6 from "@/assets/images/yng-josh.jpg";
import alsherrod from "@/assets/images/alsherrod.jpg";
import baerose from "@/assets/images/baerose.jpg";
import courtlinjabrae from "@/assets/images/courtlinjabrae.png";
import augustalsina from "@/assets/images/augustalsina.jpg";
import kellyrowland from "@/assets/images/kellyrowland.jpg";
import lilwayne from "@/assets/images/lilwayne.jpg";

const team = [
  {
    name: "DJ Camper",
    title: "Producer",
    img: profile1,
    instagram: "https://www.instagram.com/theycallmecamper/",
    bio: 'Darhyl "DJ" Camper Jr. is an Atlantic City–born, New Jersey–raised Grammy-nominated R&B/hip-hop producer, singer-songwriter and classically trained pianist. He began playing piano at age six and quickly rose in the R&B scene through a string of chart-topping collaborations. Known for his soulful production and melodic structure, Camper has become one of the most trusted names in modern R&B.',
    fullBio:
      'Darhyl "DJ" Camper Jr. is an Atlantic City–born, New Jersey–raised Grammy-nominated R&B/hip-hop producer, singer-songwriter and classically trained pianist. He began playing piano at age six and quickly rose in the R&B scene through a string of chart-topping collaborations. Known for his soulful production and melodic structure, Camper has become one of the most trusted names in modern R&B.',
    topProjects: [
      {
        artist: "Big Sean",
        song: "Marvin & Chardonnay",
        note: "#1 R&B/Hip-Hop",
      },
      { artist: "Elle Varner", song: "Refill", note: "Grammy-nominated" },
      { artist: "Tamar Braxton", song: "Let Me Know", note: "ft. Future" },
      { artist: "Mary J. Blige", song: "Thick of It", note: "#1 Adult R&B" },
      { artist: "Jessie J", song: "R.O.S.E.", note: "Executive producer" },
      { artist: "Brandy", song: "B7", note: "Executive producer" },
      {
        artist: "H.E.R.",
        song: "Various",
        note: "Unreleased and released collaborations",
      },
      { artist: "John Legend", song: "Select tracks", note: "Co-produced" },
      { artist: "Ne-Yo", song: "Various", note: "R&B vocal production" },
      {
        artist: "Nicki Minaj",
        song: "Various",
        note: "Rap production support",
      },
      {
        artist: "Ledisi",
        song: "Various",
        note: "Song arrangements and production",
      },
      { artist: "Marsha Ambrosius", song: "Various", note: "Classic R&B work" },
      { artist: "Teyana Taylor", song: "Various", note: "Song contributions" },
      {
        artist: "Lucky Daye",
        song: "Multiple tracks",
        note: "Writer/producer",
      },
      { artist: "Ro James", song: "Various", note: "Soul-infused production" },
    ],
  },
  {
    name: "Eric Hudson",
    title: "Producer",
    img: profile2,
    instagram: "https://www.instagram.com/ehudsonmusic/",
    bio: "Eric Hudson is a Grammy-winning multi-instrumentalist and producer whose credits span over 60 million records sold. With a background in classical and gospel music, he seamlessly blends musicianship and digital production. Hudson is known for combining lush instrumentation with hip-hop and R&B rhythms, and has played a pivotal role in defining the late-2000s and early-2010s urban music landscape.",
    fullBio:
      "Eric Hudson is a Grammy-winning multi-instrumentalist and producer whose credits span over 60 million records sold. With a background in classical and gospel music, he seamlessly blends musicianship and digital production. Hudson is known for combining lush instrumentation with hip-hop and R&B rhythms, and has played a pivotal role in defining the late-2000s and early-2010s urban music landscape.",
    topProjects: [
      { artist: "Kanye West", song: "Flashing Lights", note: "" },
      { artist: "Omarion", song: "Entourage", note: "" },
      {
        artist: "Jamie Foxx",
        song: "Best Night of My Life",
        note: "Multiple tracks",
      },
      { artist: "Mary J. Blige", song: "25/8", note: "" },
      {
        artist: "Jennifer Hudson",
        song: "Think Like a Man",
        note: "ft. Ne-Yo & Rick Ross",
      },
      { artist: "Whitney Houston", song: "Unreleased demos", note: "Sessions" },
      {
        artist: "Mariah Carey",
        song: "Various",
        note: "Session work and song programming",
      },
      {
        artist: "Chris Brown",
        song: "Various",
        note: "Songwriting and instrumentation",
      },
      { artist: "Ne-Yo", song: "Various", note: "Vocal production" },
      {
        artist: "John Legend",
        song: "Various",
        note: "String and piano arrangements",
      },
      { artist: "Trey Songz", song: "Various", note: "R&B production" },
      {
        artist: "Fantasia",
        song: "Various",
        note: "Collaboration with Al Sherrod Lambert",
      },
      { artist: "Usher", song: "Various", note: "Piano-based demos" },
      { artist: "Faith Evans", song: "Various", note: "Legacy R&B projects" },
      {
        artist: "Estelle",
        song: "Various",
        note: "Hip-hop/soul hybrid contributions",
      },
    ],
  },
  {
    name: "Harmony Samuels",
    title: "Producer",
    img: profile3,
    instagram: "https://www.instagram.com/harmonysamuels/",
    bio: "Harmony 'H-Money' Samuels is an English-Nigerian self-taught producer, songwriter, and composer. A musical director by age 12, he later moved to Los Angeles and founded BOE Global. He is known for fusing Afro-Caribbean rhythms with R&B and pop. Harmony has crafted major hits and contributed scores to film and TV, earning a reputation as a cultural and musical bridge.",
    fullBio:
      "Harmony 'H-Money' Samuels is an English-Nigerian self-taught producer, songwriter, and composer. A musical director by age 12, he later moved to Los Angeles and founded BOE Global. He is known for fusing Afro-Caribbean rhythms with R&B and pop. Harmony has crafted major hits and contributed scores to film and TV, earning a reputation as a cultural and musical bridge.",
    topProjects: [
      { artist: "Ariana Grande", song: "The Way", note: "" },
      { artist: "Ariana Grande", song: "Right There", note: "" },
      { artist: "Ariana Grande", song: "Almost Is Never Enough", note: "" },
      {
        artist: "Janet Jackson",
        song: "Made for Now",
        note: "ft. Daddy Yankee",
      },
      {
        artist: "Michelle Williams",
        song: "Say Yes",
        note: "ft. Beyoncé & Kelly Rowland",
      },
      { artist: "Brandy", song: "Beggin & Pleadin", note: "And others" },
      {
        artist: "Chris Brown",
        song: "Don't Wake Me Up",
        note: "Co-production",
      },
      {
        artist: "Jennifer Lopez",
        song: "Various",
        note: "R&B pop collaborations",
      },
      {
        artist: "Fifth Harmony",
        song: "Various",
        note: "Vocal arrangements and tracks",
      },
      {
        artist: "Mary J. Blige",
        song: "Various",
        note: "Gospel crossover projects",
      },
      { artist: "Rotimi", song: "Love Riddim", note: "" },
      { artist: "Chip", song: "Various", note: "UK hip-hop production" },
      { artist: "Maroon 5", song: "Various", note: "Rhythm section work" },
      {
        artist: "Empire (TV series)",
        song: "Multiple",
        note: "Score contributions",
      },
      {
        artist: "Hotel Transylvania 2 & 3",
        song: "Various",
        note: "Film scoring",
      },
      {
        artist: "The Best Man Holiday",
        song: "Various",
        note: "Score contributions",
      },
      {
        artist: "Think Like a Man (1 & 2)",
        song: "Various",
        note: "Soundtrack and score work",
      },
    ],
  },
  {
    name: "Tommy Brown",
    title: "Producer",
    img: profile4,
    instagram: "https://www.instagram.com/tbhits/",
    bio: "Tommy Brown, also known as TBHits, is a multi-platinum, Grammy-nominated record producer and songwriter. He rose to prominence as the key sonic architect behind Ariana Grande's career, contributing extensively to her evolution from teen pop sensation to global R&B-pop superstar. Based in Los Angeles, Brown founded Champagne Therapy Music Group, an imprint under Universal Music Publishing Group.",
    fullBio:
      "Tommy Brown, also known as TBHits, is a multi-platinum, Grammy-nominated record producer and songwriter. He rose to prominence as the key sonic architect behind Ariana Grande's career, contributing extensively to her evolution from teen pop sensation to global R&B-pop superstar. Based in Los Angeles, Brown founded Champagne Therapy Music Group, an imprint under Universal Music Publishing Group. Known for his ear for melody and genre fusion, he has worked across a wide range of pop, R&B, and hip-hop projects.",
    topProjects: [
      { artist: "Ariana Grande", song: "Yours Truly", note: "" },
      { artist: "Ariana Grande", song: "My Everything", note: "" },
      { artist: "Ariana Grande", song: "Dangerous Woman", note: "" },
      { artist: "Ariana Grande", song: "Sweetener", note: "" },
      { artist: "Ariana Grande", song: "Thank U, Next", note: "" },
      { artist: "Ariana Grande", song: "Positions", note: "" },
      { artist: "Ariana Grande", song: "Eternal Sunshine", note: "" },
      { artist: "Meghan Trainor", song: "Treat Myself", note: "Album tracks" },
      { artist: "DJ Khaled", song: "Various", note: "Assorted collaborations" },
      { artist: "Trey Songz", song: "Various", note: "R&B single production" },
      {
        artist: "Chris Brown",
        song: "Various",
        note: "Production and songwriting",
      },
      { artist: "Tinashe", song: "Various", note: "Experimental R&B-pop" },
      {
        artist: "Victoria Monét",
        song: "Various",
        note: "Early collaborations",
      },
      { artist: "Nas", song: "Various", note: "Conscious rap production" },
      {
        artist: "Blackpink",
        song: "Various",
        note: "K-pop production crossover",
      },
    ],
  },
  {
    name: "Points (Al Sherrod Lambert)",
    title: "Producer",
    img: profile5,
    instagram: "https://www.instagram.com/pointsmusic/",
    bio: "Al Sherrod Lambert, professionally known as 'Points' (formerly A-Rod), is a Newark-born songwriter and producer whose impact spans R&B, pop, gospel, and hip-hop. Lambert has penned and produced numerous Billboard-charting singles and Grammy-winning tracks, known for pairing emotional storytelling with genre-defining sounds.",
    fullBio:
      "Al Sherrod Lambert, professionally known as 'Points' (formerly A-Rod), is a Newark-born songwriter and producer whose impact spans R&B, pop, gospel, and hip-hop. Lambert has penned and produced numerous Billboard-charting singles and Grammy-winning tracks, known for pairing emotional storytelling with genre-defining sounds. His collaborative work includes some of the biggest names in music.",
    topProjects: [
      { artist: "Mary J. Blige", song: "25/8", note: "" },
      {
        artist: "Jennifer Hudson",
        song: "Think Like a Man",
        note: "ft. Ne-Yo & Rick Ross",
      },
      { artist: "Ariana Grande", song: "The Way", note: "ft. Mac Miller" },
      { artist: "Ariana Grande", song: "Right There", note: "ft. Big Sean" },
      {
        artist: "Ariana Grande",
        song: "Almost Is Never Enough",
        note: "ft. Nathan Sykes",
      },
      {
        artist: "Fantasia",
        song: "Without Me",
        note: "ft. Kelly Rowland & Missy Elliott",
      },
      {
        artist: "Michelle Williams",
        song: "Say Yes",
        note: "ft. Beyoncé & Kelly Rowland",
      },
      { artist: "Tamar Braxton", song: "Let Me Know", note: "ft. Future" },
      { artist: "Drake", song: "March 14", note: "" },
      {
        artist: "Janet Jackson",
        song: "Made for Now",
        note: "ft. Daddy Yankee",
      },
      { artist: "Brandy", song: "Various", note: "Multiple album tracks" },
      {
        artist: "Coco Jones",
        song: "Various",
        note: "Songwriting contributions",
      },
      { artist: "Nathan Sykes", song: "Various", note: "Featured songwriting" },
      { artist: "Rotimi", song: "Love Riddim", note: "" },
      { artist: "Rick Ross", song: "Various", note: "Multiple collaborations" },
    ],
  },
  {
    name: "YNG Josh",
    title: "Producer",
    img: profile6,
    instagram: "https://www.instagram.com/yngjosh/",
    bio: "Joshua Conerly, professionally known as YNG Josh, has leveraged his roots as a church drummer into a stellar career in music production. With Grammy nominations, multi-platinum hits, and credits spanning from Nipsey Hussle to Alicia Keys, Ariana Grande, Chris Brown, and the Backstreet Boys, he's a creative force both in-studio and on stage.",
    fullBio:
      "Joshua Conerly, professionally known as YNG Josh, has leveraged his roots as a church drummer into a stellar career in music production. With Grammy nominations, multi-platinum hits, and credits spanning from Nipsey Hussle to Alicia Keys, Ariana Grande, Chris Brown, and the Backstreet Boys, he's a creative force both in-studio and on stage. His journey is defined by passion, relentless hustle, and a commitment to growth—qualities that guide both his own work and his mentorship to others.",
    topProjects: [
      {
        artist: "Nipsey Hussle",
        song: "Keys 2 The City 2",
        note: "Victory Lap - Grammy-nominated",
      },
      { artist: "Ariana Grande", song: "Positions", note: "" },
      { artist: "YNW Melly", song: "Billboards", note: "Melly vs. Melvin" },
      { artist: "YNW Melly", song: "I Ain't Lying", note: "Melly vs. Melvin" },
      { artist: "YNW Melly", song: "Adam Sandler", note: "Melly vs. Melvin" },
      {
        artist: "Chris Brown",
        song: "Multiple tracks",
        note: "Breezy (Grammy-nominated)",
      },
      {
        artist: "Backstreet Boys",
        song: "Multiple tracks",
        note: "A Very Backstreet Christmas",
      },
      {
        artist: "Alicia Keys",
        song: "December Back 2 June",
        note: "Co-produced",
      },
      { artist: "24kGoldn", song: "Various", note: "Track collaborations" },
      {
        artist: "Usher",
        song: "Various",
        note: "Studio sessions and vocal arrangements",
      },
      { artist: "Robin Thicke", song: "Various", note: "Production credits" },
      {
        artist: "Agnes Mo",
        song: "Various",
        note: "Songwriting and production",
      },
      { artist: "JID", song: "Various", note: "Hip-hop production support" },
      {
        artist: "Tobe Nwigwe",
        song: "Various",
        note: "Live production contributions",
      },
      {
        artist: "Macy Gray",
        song: "Various",
        note: "Music director on tour with the California Jet Club",
      },
    ],
  },
];

const MeetTeam = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("producers");

  const handleReadMore = (member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const writers = [
    {
      name: "Al Sherrod Lambert",
      title: "Writer",
      img: alsherrod,
      instagram: "https://www.instagram.com/pointsmusic/",
      bio: "Al Sherrod Lambert, known as A-Rod, is a Grammy-winning American producer, singer, songwriter, and musician. He has earned recognition in gospel, pop, hip-hop, and R&B genres.",
      fullBio:
        "Al Sherrod Lambert, known as A-Rod, is a Grammy-winning American producer, singer, songwriter, and musician. He has earned recognition in gospel, pop, hip-hop, and R&B genres. His work spans multiple decades and includes collaborations with some of the biggest names in music.",
      topProjects: [
        { artist: "Coco Jones", song: "No Chaser", note: "" },
        {
          artist: "The Isley Brothers",
          song: "Great Escape",
          note: "ft. Trey Songz",
        },
        { artist: "The Isley Brothers", song: "Love Song", note: "" },
      ],
    },
    {
      name: "BaeRose",
      title: "Writers",
      img: baerose,
      instagram: "https://www.instagram.com/theofficialmrose/",
      bio: "BaeBae and MRose, together known as BaeRose, are a Grammy Award Winning songwriting and record producing duo. Both starting off as artists from different backgrounds, they came together to create magic in the studio.",
      fullBio:
        "BaeBae and MRose, together known as BaeRose, are a Grammy Award Winning songwriting and record producing duo. Both starting off as artists from different backgrounds, they came together to create magic in the studio. Their collaborative approach has resulted in numerous hit songs across various genres.",
      topProjects: [
        {
          artist: "Various Artists",
          song: "Multiple Hits",
          note: "Grammy Award Winning",
        },
        {
          artist: "Chart Toppers",
          song: "Production Credits",
          note: "Record Producing",
        },
        {
          artist: "Industry Leaders",
          song: "Songwriting",
          note: "Collaborative Works",
        },
      ],
    },
    {
      name: "Courtlin Jabrae",
      title: "Writer",
      img: courtlinjabrae,
      instagram: "https://www.instagram.com/courtlinjabrae/",
      bio: 'Courtlin Jabrae (also known as "Mr. CG") first gained attention in the 2010s as one-half of the duo Pop It Off Boyz, whose breakout viral hit "Crank Dat Batman" became a cultural phenomenon.',
      fullBio:
        'Courtlin Jabrae (also known as "Mr. CG") first gained attention in the 2010s as one-half of the duo Pop It Off Boyz, whose breakout viral hit "Crank Dat Batman" became a cultural phenomenon. Since then, he has evolved into a respected songwriter and producer in the music industry.',
      topProjects: [
        {
          artist: "Pop It Off Boyz",
          song: "Crank Dat Batman",
          note: "Viral Hit",
        },
        {
          artist: "Various Artists",
          song: "Songwriting Credits",
          note: "Multiple Genres",
        },
        {
          artist: "Industry Collaborations",
          song: "Production Work",
          note: "Contemporary Hits",
        },
      ],
    },
    {
      name: "August Alsina",
      title: "Writer",
      img: augustalsina,
      instagram: "https://instagram.com/augustalsina",
      bio: "August Alsina is a multi-talented artist known for his work as a singer, songwriter, and rapper. His unique style blends R&B, hip-hop, and soul influences to create compelling musical narratives.",
      fullBio:
        "August Alsina is a multi-talented artist known for his work as a singer, songwriter, and rapper. His unique style blends R&B, hip-hop, and soul influences to create compelling musical narratives. His songwriting skills have contributed to numerous successful projects across the industry.",
      topProjects: [
        {
          artist: "August Alsina",
          song: "Self-Written Hits",
          note: "Chart Success",
        },
        {
          artist: "Industry Collaborations",
          song: "Songwriting",
          note: "Cross-Genre Work",
        },
        {
          artist: "Contemporary Artists",
          song: "Production Credits",
          note: "Modern R&B",
        },
      ],
    },
    {
      name: "Kelly Rowland",
      title: "Writer",
      img: kellyrowland,
      instagram: "https://instagram.com/kellyrowland",
      bio: "Kelly Rowland is a Grammy-winning singer, songwriter, and actress who first rose to fame as a member of Destiny's Child. Her songwriting talents have contributed to numerous hit songs throughout her career.",
      fullBio:
        "Kelly Rowland is a Grammy-winning singer, songwriter, and actress who first rose to fame as a member of Destiny's Child. Her songwriting talents have contributed to numerous hit songs throughout her career, spanning multiple genres and collaborating with artists worldwide.",
      topProjects: [
        {
          artist: "Destiny's Child",
          song: "Co-Written Hits",
          note: "Group Success",
        },
        {
          artist: "Kelly Rowland",
          song: "Solo Projects",
          note: "Self-Penned Songs",
        },
        {
          artist: "Industry Collaborations",
          song: "Songwriting",
          note: "Cross-Genre Work",
        },
      ],
    },
    {
      name: "Lil Wayne",
      title: "Writer",
      img: lilwayne,
      instagram: "https://instagram.com/liltunechi",
      bio: "Lil Wayne is a legendary rapper, songwriter, and record executive who has been a dominant force in hip-hop for over two decades. His prolific songwriting has influenced countless artists and shaped the genre.",
      fullBio:
        "Lil Wayne is a legendary rapper, songwriter, and record executive who has been a dominant force in hip-hop for over two decades. His prolific songwriting has influenced countless artists and shaped the genre. His ability to craft memorable lyrics and hooks has made him one of the most respected figures in music.",
      topProjects: [
        {
          artist: "Lil Wayne",
          song: "Self-Written Classics",
          note: "Hip-Hop Legends",
        },
        {
          artist: "Young Money",
          song: "Label Productions",
          note: "Executive Producer",
        },
        {
          artist: "Industry Collaborations",
          song: "Songwriting",
          note: "Cross-Genre Influence",
        },
      ],
    },
  ];

  const currentTeam = activeTab === "producers" ? team : writers;

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-12">
      {/* Tag */}
      <div className="mb-4">
        <span className="flex justify-center border border-primary-500 px-2 py-2 rounded-full items-center gap-2 text-primary-500 text-sm font-poppins max-w-[180px]">
          <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
          Meet Our Team
        </span>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-3 mb-6 justify-between">
        <h2 className="text-3xl lg:text-5xl font-semibold text-primary-500 mb-10 tracking-wide font-heading text-golden-glow">
          MEET THE TEAM BEHIND OMG
        </h2>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-[#181C23] border border-primary-500/30 rounded-full p-1 gap-2">
            <button
              onClick={() => handleTabChange("producers")}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "producers"
                  ? "bg-primary-500 text-black font-semibold"
                  : "text-gray-300 hover:text-primary-500 hover:bg-primary-500/10"
              }`}
            >
              Producers
            </button>
            <button
              onClick={() => handleTabChange("writers")}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "writers"
                  ? "bg-primary-500 text-black font-semibold"
                  : "text-gray-300 hover:text-primary-500 hover:bg-primary-500/10"
              }`}
            >
              Writers
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {currentTeam.length > 0 ? (
          currentTeam.map((member, idx) => (
            <div
              key={idx}
              className="group bg-gradient-to-br from-[#181C23] to-[#101522] border border-primary-500/50 rounded-2xl p-6 md:p-8 flex flex-col shadow-lg min-h-[320px] relative overflow-hidden transition-all duration-300 hover:border-primary-500/80"
            >
              {/* Gradient overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none z-10"
                style={{
                  background:
                    "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
                }}
              />
              {/* Content wrapper to stay above gradient */}
              <div className="relative z-20 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary-500/50"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-white leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-md text-white/70">{member.title}</p>
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {member.bio.length > 120 ? (
                    <>
                      {member.bio.substring(0, 120)}...
                      <button
                        onClick={() => handleReadMore(member)}
                        className="text-primary-500 text-sm font-medium hover:text-primary-400 transition ml-1"
                      >
                        Read More...
                      </button>
                    </>
                  ) : (
                    member.bio
                  )}
                </p>

                <div className="mb-4">
                  <span className="text-primary-500 font-semibold text-sm">
                    Top Projects
                  </span>
                </div>

                <div className="flex">
                  <ul className="space-y-2 flex-1">
                    {member.topProjects.slice(0, 3).map((project, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-gray-300 text-sm"
                      >
                        <Star className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-1">
                            <span className="text-white font-medium">
                              {project.artist}
                            </span>
                            <span className="text-gray-400">-</span>
                            <span className="text-gray-300">
                              {project.song}
                            </span>
                            {/* {project.note && (
                              <span className="text-primary-500 text-xs">
                                ({project.note})
                              </span>
                            )} */}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-end gap-4 mt-[3.75rem]">
                    {/* <a
                    href="#"
                    className="text-gray-300 hover:text-primary-500 transition"
                  >
                    <FaFacebook />
                  </a>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-primary-500 transition"
                  >
                    <FaTwitter />
                  </a> */}
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-primary-500 transition"
                    >
                      <FaInstagram />
                    </a>
                    {/* <a
                    href="#"
                    className="text-gray-300 hover:text-primary-500 transition"
                  >
                    <FaPinterest />
                  </a> */}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <div className="w-24 h-24 bg-primary-500/10 rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-12 h-12 text-primary-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Writers Coming Soon
            </h3>
            <p className="text-gray-400 max-w-md">
              We're working on bringing you the talented writers behind our
              music. Check back soon!
            </p>
          </div>
        )}
      </div>

      {/* Modal for detailed view */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedMember?.name}
        size="lg"
      >
        {selectedMember && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={selectedMember.img}
                alt={selectedMember.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary-500/50"
              />
              <div>
                <h3 className="text-xl font-bold text-white">
                  {selectedMember.name}
                </h3>
                <p className="text-primary-500 font-semibold">
                  {selectedMember.title}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-2">About</h4>
              <p className="text-gray-300 leading-relaxed">
                {selectedMember.fullBio || selectedMember.bio}
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-3">
                Top Projects
              </h4>
              <ul className="space-y-3 max-h-96 overflow-y-auto">
                {selectedMember.topProjects.map((project, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <Star className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-white font-medium">
                          {project.artist}
                        </span>
                        <span className="text-gray-400">-</span>
                        <span className="text-gray-300">{project.song}</span>
                        {project.note && (
                          <span className="text-primary-500 text-sm">
                            ({project.note})
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default MeetTeam;
