import React from "react";
import { useParams } from "react-router-dom";
import Cards from "./features/Cards";
import RecentActivity from "./features/RecentActivity";
import Notes from "./features/Notes";

const LeadDetail = () => {
  const { leadId } = useParams();
  
  // You can use leadId to fetch specific lead data
  // For now, we'll use it to display the lead ID
  const leadName = leadId ? leadId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Lead Details';
  
  return (
    <div className="w-full min-h-screen p-8">
      <h1 className="text-[1.25rem] font-bold pl-5 font-poppins text-white mb-2">
        {leadName}
      </h1>
      <p className="text-[0.75rem] font-poppins pl-5 text-white mb-8">
        Lead Details
      </p>
     <div className="bg-[#191d23] rounded-md">
     <Cards leadId={leadId} />
     <RecentActivity />
     <Notes />
     </div>
    </div>
  );
};

export default LeadDetail;
