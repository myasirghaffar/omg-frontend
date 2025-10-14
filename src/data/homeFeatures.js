import React from "react";
import { IndustryRelationshipsIcon, CareerIcon } from "@/assets/icons/icon";
import trackRecordImage from "@/assets/icons/trackrecord.png";

// Component to render the track record PNG image
const TrackRecordIcon = () =>
  React.createElement("img", {
    src: trackRecordImage,
    alt: "Track Record",
  });

export const homeFeatures = [
  {
    icon: IndustryRelationshipsIcon,
    title: "Industry Relationships",
    description:
      "Direct access to Grammy winners, major label executives, and industry decision-makers who control the music business.",
  },
  {
    icon: TrackRecordIcon,
    title: "Proven Track Record",
    description:
      "Our network has collectively produced over 200 chart-topping hits and generated billions in revenue.",
  },
  {
    icon: CareerIcon,
    title: "Career Acceleration",
    description:
      "We don't just open doors—we fast-track careers with strategic introductions and insider knowledge.",
  },
];
