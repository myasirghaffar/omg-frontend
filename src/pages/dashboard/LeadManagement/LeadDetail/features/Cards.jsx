import React from "react";
import RecentActivity from "./RecentActivity";

const Cards = ({ leadId }) => {
  // Sample data - you can replace this with actual lead data
  const leadData = {
    fullName: "Sarah Johnson",
    email: "SarahJohnson@example.com",
    phone: "+1 (555) 123-4567",
    leadSource: "Website",
    currentStatus: "New",
    lastActivity: "2023-01-15",
    budgetRange: "$5,000 - $10,000",
    createdDate: "2023-01-15",
    musicGenre: "Pop",
    timeline: "Next 3 months"
  };

  return (
    <>
    <div className="w-full bg-dsecondary p-4 sm:p-6 md:p-8 lg:p-12 lg:px-12 lg:pb-4 rounded-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16">
        {/* Contact Information Card */}
        <div className="bg-black rounded-lg p-4 sm:p-5 md:p-6">
          <h2 className="text-white !text-[1rem] font-poppins sm:text-lg mb-4 sm:mb-5 md:mb-6">Contact Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Full Name</p>
                <p className="!text-[#E3E3E3] text-[0.625rem] font-poppins sm:text-sm break-words">{leadData.fullName}</p>
              </div>
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Email Address</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm break-all">{leadData.email}</p>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Phone Number</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm">{leadData.phone}</p>
              </div>
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Lead Source</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm">{leadData.leadSource}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Status & Timeline Card */}
        <div className="bg-black rounded-lg p-4 sm:p-5 md:p-6">
          <h2 className="text-white !text-[1rem] font-poppins sm:text-lg mb-4 sm:mb-5 md:mb-6">Status & Timeline</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Current Status</p>
                <p className="!text-[#E3E3E3] text-[0.625rem] font-poppins sm:text-sm break-words">{leadData.currentStatus}</p>
              </div>
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Last Activity</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm break-all">{leadData.lastActivity}</p>
              </div>
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Budget Range</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm">{leadData.budgetRange}</p>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Created Date</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm">{leadData.createdDate}</p>
              </div>
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Music Genre</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm">{leadData.musicGenre}</p>
              </div>
              <div>
                <p className="text-white !text-[0.75rem] font-poppins font-semibold mb-1">Timeline</p>
                <p className="text-[#E3E3E3] text-[0.625rem] sm:text-sm">{leadData.timeline}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
    {/* <RecentActivity /> */}
    </>
  );
};

export default Cards;
