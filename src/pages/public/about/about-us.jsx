// import Navbar from "@/components/layout/Navbar";
import { Award, DollarSign, Users, Play, Star } from "lucide-react";
import BannerSection from "./BannerSection";
// import ourFeatures from "@/data/ourFeatures"; // Ensure this file exists and contains the features data

import omgOwner from "@/assets/images/robert-w-lewis.png"; // Place your group image in assets/images and update the path
import vectorherobg from "@/assets/icons/vectorherobg01.svg";
import about1 from "@/assets/images/about1.jpg";
import about2 from "@/assets/images/about2.jpg";
import about3 from "@/assets/images/about3.jpg";
import about4 from "@/assets/images/about4.jpg";

const stats = [
  // { icon: <Star className="h-8 w-8 text-yellow-400" />, value: "50+", label: "Grammy Awards" },
  // { icon: <Star className="h-8 w-8 text-yellow-400" />, value: "$5B+", label: "Revenue Generated" },
  // { icon: <Users className="h-8 w-8 text-yellow-400" />, value: "1000+", label: "Artists Launched" },
  // { icon: <Play className="h-8 w-8 text-yellow-400" />, value: "200+", label: "Chart Toppers" },

  {
    icon: <Award className="h-8 w-8 text-primary-500" />,
    value: "50+",
    label: "Grammy Awards",
  },
  {
    icon: <Star className="h-8 w-8 text-primary-500" />,
    value: "$5B+",
    label: "Revenue Generated",
  },
  {
    icon: <Users className="h-8 w-8 text-primary-500" />,
    value: "1000+",
    label: "Artists Launched",
  },
  {
    icon: <Play className="h-8 w-8 text-primary-500" />,
    value: "200+",
    label: "Chart Toppers",
  },
];

const AboutUs = () => (
  <div className="bg-[#0A0E17] text-white font-body relative overflow-hidden">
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
    {/* Main Content */}
    <div className="relative z-10">
      {/* <Navbar /> */}
      <section className="max-w-7xl mx-auto px-4 pt-4 md:pt-8 pb-10">
        {/* Hero Section */}
        <div className="text-center my-20 ">
          <h1 className="text-primary-500 text-4xl md:text-[56px] lg:text-[76px] font-semibold block leading-tight uppercase text-golden-glow">
            OPULENCE MEANS POWER
          </h1>
          <p className="text-lg md:text-lg text-white/80 max-w-xl mx-auto mt-8">
            This is more than music. This is your legacy — distributed,
            promoted, and scaled the OMG way.
          </p>
        </div>

        {/* Artist Images Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Artist Image 1 - Live Band Performance */}
          <div className="relative group overflow-hidden rounded-2xl border-2 border-primary-500/50 transition-all duration-300 hover:border-primary-500/60">
            <img
              src={about1}
              alt="Live Band Performance"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
          </div>

          {/* Artist Image 2 - Portrait with Sunglasses */}
          <div className="relative group overflow-hidden rounded-2xl border-2 border-primary-500/50 transition-all duration-300 hover:border-primary-500/60">
            <img
              src={about2}
              alt="Artist Portrait"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
          </div>

          {/* Artist Image 3 - Studio Recording */}
          <div className="relative group overflow-hidden rounded-2xl border-2 border-primary-500/50 transition-all duration-300 hover:border-primary-500/60">
            <img
              src={about3}
              alt="Studio Recording Session"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
          </div>

          {/* Artist Image 4 - Acoustic Guitar Performance */}
          <div className="relative group overflow-hidden rounded-2xl border-2 border-primary-500/50 transition-all duration-300 hover:border-primary-500/60">
            <img
              src={about4}
              alt="Acoustic Performance"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
          </div>
        </div>

        {/* Our Story Section */}
        <div className="flex flex-col md:flex-row items-center gap-24">
          <div className="flex-1">
            <h2 className="text-3xl lg:text-5xl font-semibold text-primary-500 mb-4 text-golden-glow">
              OUR STORY
            </h2>
            <p className="text-primary-500/80 text-xl md:text-xl font-semibold mb-6">
              A platform. A powerhouse. A promise.
            </p>
            <p
              className="text-gray-300 mb-6 text-[1.0625rem]"
              style={{ lineHeight: "32px" }}
            >
              Opulence Music Group was born from a bold idea: to redefine what
              it means to be an independent artist in today's music industry. We
              are not just a record label — we are a multi-vertical,
              tech-powered ecosystem built to elevate creators, visionaries, and
              music entrepreneurs with the tools, services, and infrastructure
              they need to build sustainable, global careers on their own terms.
            </p>
            <h3 className="text-primary-500/80 text-xl font-semibold mb-4 font-body">
              Why We Exist
            </h3>
            <p
              className="text-gray-300 text-[1.0625rem]"
              style={{ lineHeight: "32px" }}
            >
              We believe independence doesn't mean going it alone. At OMG, we
              give artists the same muscle the majors offer — without the red
              tape, without the loss of control.
              <br /> Whether you're just launching or scaling a label of your
              own, Opulence Music Group is your silent partner in loud success.
            </p>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src={omgOwner}
              alt="OMG Team"
              className="rounded-lg shadow-lg object-cover object-top grayscale"
              style={{ width: "600px", height: "550px", maxWidth: "100%" }}
            />
          </div>
        </div>
        <BannerSection />
      </section>
      {/* <MusicIndustry /> */}
    </div>
  </div>
);

export default AboutUs;
