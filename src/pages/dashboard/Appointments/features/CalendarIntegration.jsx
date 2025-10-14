import React from 'react'
import { Calendar, ExternalLink } from 'lucide-react'

const CalendarIntegration = () => {
  return (
    <div className="space-y-4 sm:space-y-6 mt-10 bg-dsecondary p-6">
      {/* Page Header Section */}
     <h1 className='text-white text-2xl font-bold'>Calendar Integration</h1>

      {/* Two Equal Sections Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Section - Calendar Integration */}
        <div className="bg-black rounded-md p-4 sm:p-6 border border-gray-700/30">
          {/* Calendar Integration Card */}
          <div className="flex flex-col h-full">
            {/* Header with Icon and Title */}
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-white" />
              <h3 className="text-white text-lg font-medium">Calendar Integration</h3>
            </div>
            
            {/* Description */}
            <p className="text-white ml-9 text-sm mb-6 flex-1">
              Sync your Calendly bookings automatically to this dashboard
            </p>
            
            {/* Action Button */}
            <div className="flex justify-end">
              <button className="flex items-center gap-2 px-4 py-2 bg-transparent border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors">
                <ExternalLink className="w-4 h-4" />
                Configure Calendly
              </button>
            </div>
          </div>
        </div>

        {/* Right Section - Google Integration */}
        <div className="bg-black rounded-md p-4 sm:p-6 border border-gray-700/30">
          {/* Google Integration Card */}
          <div className="flex flex-col h-full">
            {/* Header with Icon and Title */}
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-white" />
              <h3 className="text-white text-lg font-medium">Google Integration</h3>
            </div>
            
            {/* Description */}
            <p className="text-white text-sm mb-6 ml-9 flex-1">
              Sync your Google bookings automatically to this dashboard
            </p>
            
            {/* Action Button */}
            <div className="flex justify-end">
              <button className="flex items-center gap-2 px-4 py-2 bg-transparent border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors">
                <ExternalLink className="w-4 h-4" />
                Connect Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CalendarIntegration
