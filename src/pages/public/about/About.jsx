// import { Hero } from './home/index.js';
import GetInTouch from "@/components/ui/GetInTouch";
// import CircularAvatar from './home/CircularAvatar';
import OurFeatures from "./OurFeatures";
import { ourFeatures } from "@/data/ourFeatures";
import AboutUs from "./about-us";
import MusicIndustry from "./MusicIndustry";

const Home = () => {
  return (
    <div className="min-h-screen">
      <AboutUs />
      <MusicIndustry />
      <OurFeatures />
      <GetInTouch />
    </div>
  );
};

export default Home;
