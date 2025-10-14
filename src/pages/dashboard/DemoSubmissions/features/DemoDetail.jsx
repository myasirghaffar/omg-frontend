import React, { useState } from "react";
import { X, Play, Download, Check, XCircle, Eye } from "lucide-react";

const DemoDetail = ({ isOpen, onClose, demoData }) => {
  const inputBase =
    "w-full rounded-xl bg-transparent text-gray-200 placeholder-gray-500 border border-primary-500/20 focus:outline-none focus:ring-1 focus:ring-primary-500/40 focus:border-primary-500/40 px-4 py-2.5";
  const inputGradient =
    "linear-gradient(135deg, rgba(255, 217, 0, 0.11) 50%, rgba(0, 0, 0, 0.24) 90%)";
  
  // Default demo data if none provided
  const defaultData = {
    fullName: "Sarah Johnson",
    email: "SarahJohnson@example.com",
    phoneNumber: "+1 (555) 123-4567",
    leadSource: "Website",
    trackFile: "summer_vibes.mp3",
    reviewNotes: "Great vocal range, commercial potential"
  };

  const data = demoData || defaultData;

  const handleApprove = () => {
    console.log("Demo approved:", data);
    onClose();
  };

  const handleReject = () => {
    console.log("Demo rejected:", data);
    onClose();
  };

  const handleMarkAsReviewed = () => {
    console.log("Demo marked as reviewed:", data);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="relative w-[46.3125rem] max-w-2xl sm:max-w-3xl md:max-w-4xl mx-auto max-h-[95vh] overflow-hidden bg-dsecondary rounded-lg sm:rounded-2xl flex flex-col 0">
        {/* Modal Header - Fixed */}
        <div className="relative z-10 p-3 sm:p-4  flex-shrink-0">
          <div className="flex items-center justify-between ">
            <div className="flex items-center gap-2 sm:gap-3 pl-8 pt-8">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-black" />
              </div>
              <div>
                <h2 className="text-[1.25rem] font-poppins  text-white">
                  Demo Details - {data.fullName}
                </h2>
                <p className="text-[0.75rem] font-poppins sm:text-sm text-gray-300 hidden sm:block">Review demo submission details</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-primary-500 transition-colors"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="relative z-10 flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="p-2 sm:p-4">
            <div className="space-y-4 sm:space-y-6">
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold text-[1.0562rem] font-poppins">Full Name</label>
                  <div className="text-gray-200 text-sm  rounded-lg py-2 ">
                    {data.fullName}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold text-[1.0562rem] font-poppins">Email Address</label>
                  <div className="text-gray-200 text-sm  rounded-lg py-2 ">
                    {data.email}
                  </div>
                </div>

                {/* Track File with Media Player */}
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold text-[1.0562rem] font-poppins">Track File</label>
                  <div className="flex items-center gap-3  rounded-lg px-3 py-2">
                    <button className="flex items-center gap-2 border-2 border-primary-500 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg px-3 py-2 transition-colors">
                      <Play className="w-4 h-4 text-white " />
                      <span className="text-white text-xs  font-medium">MP3</span>
                    </button>
                    <span className="text-gray-200 text-sm flex-2">{data.trackFile}</span>
                    <button className="text-white hover:text-primary-500 transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Phone Number */}
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold text-[1.0562rem] font-poppins">Phone Number</label>
                  <div className="text-gray-200 text-sm  rounded-lg py-2 ">
                    {data.phoneNumber}
                  </div>
                </div>

                {/* Lead Source */}
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold text-[1.0562rem] font-poppins">Lead Source</label>
                  <div className="text-gray-200 text-sm  rounded-lg py-2 ">
                    {data.leadSource}
                  </div>
                </div>
              </div>
            </div>

            {/* Review Notes Section */}
            <div>
              <label className="block text-gray-300 mb-2 text-sm font-poppins">Review Notes</label>
              <textarea
                className={`${inputBase} min-h-[100px] resize-none`}
                style={{ background: inputGradient }}
                placeholder="Add your review notes here..."
                defaultValue={data.reviewNotes}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 pt-2">
              <button
                onClick={handleApprove}
                className="px-4 py-2 bg-[#D4AF373B] text-white  rounded-lg hover:bg-green-600/30 transition-colors font-medium text-sm"
              >
                Approve
              </button>
              <button
                onClick={handleReject}
                className="px-4 py-2 bg-[#D4AF373B] text-white rounded-lg hover:bg-red-600/30 transition-colors font-medium text-sm"
              >
                Reject
              </button>
              <button
                onClick={handleMarkAsReviewed}
                className="px-4 py-2 bg-primary-500 text-black rounded-lg hover:bg-primary-500/90 transition-colors font-medium text-sm"
              >
                Mark as Reviewed
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoDetail;
