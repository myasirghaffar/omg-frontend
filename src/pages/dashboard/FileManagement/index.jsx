import React from "react";
import MusicCard from "./features/MusicCard";

const index = () => {
  return (
    <div>
      <h1 className="text-[1.25rem] font-bold pl-5 font-poppins text-white mb-2">
        File Management
      </h1>
      <p className="text-[0.75rem] font-poppins pl-5 text-white mb-8">
        Manage all uploaded MP3s and images from demo submissions with search,
        filter, and preview capabilities.
      </p>
      <MusicCard />
    </div>
  );
};

export default index;
