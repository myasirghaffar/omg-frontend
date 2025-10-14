import React from "react";
import ClarenceAvant from "@/assets/images/clarence-avant.jpg";
import LarkinArnold from "@/assets/images/larkin-arnold.png";
import NormanWinter from "@/assets/images/norman-winter.png";
import profile2 from "@/assets/images/artsit.png";
import JerryHeller from "@/assets/images/jerry-heller.png";
import NorbyWalters from "@/assets/images/norby-walters.png";
import RalphTashjian from "@/assets/images/ralph-tashjian.jpg";
import AwardsIcon from "@/assets/icons/awardsIcon.svg";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const mentors = [
  {
    name: "Clarence Avant",
    title: "The Black Godfather of Music",
    img: ClarenceAvant, // Placeholder - will need actual image
    achievements: [
      "Inducted in the Rock & Roll Hall of Fame (2021)",
      "Founded Sussex Records & Tabu Records",
    ],
    biography:
      "Known as the 'Black Godfather' of music, Avant began in the 1950s managing R&B and jazz acts like Little Willie John, Sarah Vaughan, and Lalo Schifrin. He founded Sussex and Tabu Records and became the first Black owner of an LA FM station. His influence spanned music, sports, business, and politics—mentoring Quincy Jones, brokering Stax's sale, producing Michael Jackson's Bad tour, and advising figures like Barack Obama. Avant was inducted into the Rock & Roll Hall of Fame in 2021.",
  },
  {
    name: "Larkin Arnold",
    title: "Entertainment Lawyer & Music Executive",
    img: LarkinArnold, // Placeholder - will need actual image
    achievements: [
      "Among the first Black attorneys at Capitol Records",
      "Rose to Vice President of Capitol's Black Music Division in the 1970s",
    ],
    biography:
      "An entertainment lawyer turned executive, Arnold graduated J.D. from Howard University in 1968 and became one of the first Black attorneys at Capitol Records. In the 1970s he ascended to VP of its Black music division, guiding careers in soul and R&B.",
  },
  {
    name: "Norman Winter",
    title: "Publicist & Founder of Norman Winter Associates",
    img: NormanWinter, // Placeholder - will need actual image
    achievements: [
      "Served as Head of Publicity for MCA/Universal",
      "Propelled global careers of Michael Jackson, Elton John, Queen, The Who, and Dr. Dre",
    ],
    biography:
      "A powerhouse publicist and founder of Norman Winter Associates, he served as head of publicity for MCA/Universal. Winter propelled artists like Michael Jackson—including during the Thriller era and Victory Tour—as well as Elton John, Queen, The Who, and Dr. Dre to global prominence.",
  },
  {
    name: "Norby Walters",
    title: "Music & Sports Agent, Event Promoter",
    img: NorbyWalters, // Placeholder - will need actual image
    achievements: [
      "Co-founded World Sports & Entertainment",
      "Created the iconic Oscar party 'Night of 100 Stars'",
    ],
    biography:
      "Beginning life in Brooklyn's sideshow scene, Walters became a top music and sports agent. He co-founded World Sports & Entertainment and was known for his extravagant Oscar-party 'Night of 100 Stars.'",
  },
  {
    name: "Jerry Heller",
    title: "Music Manager & Record Executive",
    img: JerryHeller, // Placeholder - will need actual image
    achievements: [
      "Represented artists like Marvin Gaye, Journey, and Black Sabbath",
      "Co-founded Ruthless Records with Eazy-E and managed N.W.A.",
    ],
    biography:
      "A pioneering music manager and businessman, Heller rose in the 1990s representing rock legends (Marvin Gaye, Journey, Black Sabbath). In the 1980s, he co-founded Ruthless Records with Eazy-E and managed N.W.A., The Black Eyed Peas, Bone Thugs-n-Harmony, and Beyond. His career became controversial over financial disputes with Ice Cube and Dr. Dre, and legal battles inspired by his portrayal in Straight Outta Compton.",
  },
  {
    name: "Ralph Tashjian",
    title: "Chairman of Intercept Music",
    img: RalphTashjian, // Placeholder - will need actual image
    achievements: [
      "Spearheads innovative solutions for independent artists & labels",
      "Expert in artist management, digital distribution, and marketing",
    ],
    biography:
      "Ralph Tashjian is an established pioneer and visionary leader in the music industry. As Chairman of Intercept Music, he spearheads innovative solutions that empower independent artists and labels to achieve unprecedented success. His expertise spans artist management, digital distribution, and marketing, ensuring that artists can thrive in the modern music landscape. Ralph's commitment to leveraging technology and his deep industry insights have been instrumental in driving the growth and success of Intercept Music.",
  },
];

const PersonalMentors = () => (
  <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-16 md:py-20">
    {/* Our Services Button */}
    <div className="flex justify-start mb-8">
      <button className="flex items-center gap-2 border border-primary-500 text-primary-500 font-poppins px-4 py-2 rounded-full text-sm bg-transparent transition">
        <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" /> Meet
        Our Team
      </button>
    </div>
    <h2 className="text-3xl lg:text-5xl font-semibold text-primary-500 mb-10 tracking-wide font-heading text-golden-glow">
      PERSONAL MENTORS
    </h2>
    <div className="space-y-8">
      {mentors.map((mentor, index) => (
        <div
          key={index}
          className="bg-gradient-to-br from-[#181C23] to-[#101522] border border-primary-500/50 rounded-2xl px-4 md:px-8 py-6 md:py-8 flex flex-col md:flex-row items-center md:items-stretch shadow-lg min-h-[220px] relative"
        >
          {/* Left: Profile & Achievements */}
          <div className="flex flex-col md:w-[40%] w-full md:pr-8 md:justify-center md:items-start items-center mb-6 md:mb-0">
            <div className="flex items-center gap-4">
              <img
                src={mentor.img}
                alt={mentor.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-primary-500 mb-4"
              />
              <div>
                <h3 className="text-2xl font-bold text-white leading-tight mb-1">
                  {mentor.name}
                </h3>
                <p className="text-base text-gray-300 mb-4">{mentor.title}</p>
              </div>
            </div>
            <div className="mb-2 w-full">
              <span className="text-primary-500 font-semibold text-lg">
                Key Achievements
              </span>
            </div>
            <ul className="mb-2 space-y-1 w-full">
              {mentor.achievements.map((achievement, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-white text-[13px]"
                >
                  <img
                    src={AwardsIcon}
                    alt="Achievement Icon"
                    className="w-4 h-4 text-primary-500"
                  />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Right: Biography */}
          <div className="flex-1 flex flex-col justify-center md:pl-8">
            <p className="text-gray-100 text-sm leading-relaxed">
              {mentor.biography}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default PersonalMentors;
