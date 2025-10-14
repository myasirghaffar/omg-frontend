import React from 'react'

const RecentActivity = () => {
  return (
    <div className='bg-[#191d23] rounded-b-md rounded-tl-none rounded-tr-none w-full p-4 sm:p-6 md:p-8 lg:p-12'>
      {/* Recent Activity */}
      <div className="bg-black rounded-lg p-4 sm:p-5 md:p-6">
          <div className="mb-6">
            <h3 className="text-[1rem] text-[#E3E3E3] mb-6 sm:mb-8 md:mb-10 lg:mb-12 font-['Poppins']">Activity History</h3>
            {/* <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-400 font-['Poppins']">Latest updates across all sections</span>
            </div> */}
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {/* Activity Entry 1 */}
            <div className="flex items-start sm:items-center gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-gray-700">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#D4AF371A] rounded-full border-[1px] border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <span className="text-xs sm:text-sm text-gray-200 font-['Poppins']">AB</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-[0.8rem] sm:text-[0.875rem] font-['Poppins'] leading-tight">Demo submission received</p>
                <p className="text-gray-400 text-[0.7rem] sm:text-xs mt-1 font-['Poppins']">Luna Rodriguez</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-gray-400 text-[0.7rem] sm:text-xs font-['Poppins']">1/15/2024 at 10:30 AM</span>
              </div>
            </div>

            {/* Activity Entry 2 */}
            <div className="flex items-start sm:items-center gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-gray-700">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#D4AF371A] rounded-full border-[1px] border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <span className="text-xs sm:text-sm text-gray-200 font-['Poppins']">AB</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-[0.8rem] sm:text-[0.875rem] font-['Poppins'] leading-tight">Email sent</p>
                <p className="text-gray-400 text-[0.7rem] sm:text-xs mt-1 font-['Poppins']">Follow-up regarding demo submission</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-gray-400 text-[0.7rem] sm:text-xs font-['Poppins']">1/14/2024 at 03:45 PM</span>
              </div>
            </div>

            {/* Activity Entry 3 */}
            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#D4AF371A] rounded-full border-[1px] border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <span className="text-xs sm:text-sm text-gray-200 font-['Poppins']">AB</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-[0.8rem] sm:text-[0.875rem] font-['Poppins'] leading-tight">Status updated to Qualified</p>
                <p className="text-gray-400 text-[0.7rem] sm:text-xs mt-1 font-['Poppins']">Lead moved from "Contacted" to "Qualified"</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-gray-400 text-[0.7rem] sm:text-xs font-['Poppins']">1/14/2024 at 09:20 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
   
  )
}

export default RecentActivity
