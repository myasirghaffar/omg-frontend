import HeroOmg from "./omgLabels/heroOmg";
import OurStories from "./Marketing&Promotions/ourStories";
import { stories } from "@/data/stories";
import ArtistDevelopment from "./omgLabels/ArtistDevelopment";
import DemoForm from "./omgLabels/demoForm";

const OmgLabels = () => {
  return (
    <div className="min-h-screen">
      <HeroOmg />
      <div
        className=""
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
        }}
      >
        <ArtistDevelopment />
        <OurStories features={stories} />
        <DemoForm />
      </div>
    </div>
  );
};

export default OmgLabels;
