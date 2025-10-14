// import { Hero } from './home/index.js';
import GetInTouch from "@/components/ui/GetInTouch";
import RecordingSection from "./RecordingSection";
import MixingSection from "./MixingSection";
import MasteringSection from "./MasteringSection";
import MusicProduct from "./MusicProduct";
import SongWriting from "./SongWriting";
// import CircularAvatar from './home/CircularAvatar';

const MusicMain = () => {
  return (
    <div className="min-h-screen">
      <MusicProduct />
      <SongWriting />
      <RecordingSection />
      <MixingSection />
      <MasteringSection />
      <GetInTouch />
    </div>
  );
};

export default MusicMain;
