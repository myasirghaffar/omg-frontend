import { Hero } from "./home/index.js";
import GetInTouch from "@/components/ui/GetInTouch";
import CircularAvatar from "./home/CircularAvatar";
import SecretSauce from "@/components/ui/SecretSauce";
import TeamCarousel from "./home/TeamCarousel";
import OurProgress from "./home/OurProgress";
import MusicExperience from "./home/MusicExperience";
// import Packages from "@/components/ui/Packages";
import { homeFeatures } from "@/data/homeFeatures";
import BannerSection from "@/components/ui/BannerSection";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <CircularAvatar />
      <SecretSauce
        features={homeFeatures}
        tagline="Our Secret Sauce"
        heading={`WHERE EXPERIENCE MEETS \n OPPORTUNITY`}
        description="At OMG Label, our strength lies in our unparalleled network of music industry leaders. With decades of combined experience, we connect artists directly to the decision-makers who have shaped global hits and developed world-class talent."
      />
      <BannerSection />
      <TeamCarousel />
      {/* <Packages /> */}
      <OurProgress />
      <MusicExperience />
      <GetInTouch />
    </div>
  );
};

export default Home;
