import { BarChart3, Users, TrendingUp, DollarSign, Calendar, FileText, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [yearDropdownOpen, setYearDropdownOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2024);

  const hasRole = (role) => {
    return user?.role === role || user?.role === "admin";
  };

  const stats = [
    {
      name: "Total Users",
      value: "2,651",
      change: "+4.75%",
      icon: Users,
      visible: true,
    },
    {
      name: "Revenue",
      value: "$45,231",
      change: "+54.02%",
      icon: DollarSign,
      visible: true,
    },
    {
      name: "Growth",
      value: "14.6%",
      change: "+2.1%",
      icon: TrendingUp,
      visible: true,
    },
    {
      name: "Analytics",
      value: "9,234",
      change: "+12.5%",
      icon: BarChart3,
      visible: true,
    },
  ].filter((stat) => stat.visible);

  // Chart data matching the snapshot
  const chartData = [
    { month: 'Jan', leads: 20 },
    { month: 'Feb', leads: 15 },
    { month: 'Mar', leads: 35 },
    { month: 'Apr', leads: 50 },
    { month: 'May', leads: 40 },
    { month: 'Jun', leads: 30 },
    { month: 'Jul', leads: 18 },
    { month: 'Aug', leads: 45 },
    { month: 'Sep', leads: 65 },
    { month: 'Oct', leads: 55 },
    { month: 'Nov', leads: 45 },
    { month: 'Dec', leads: 60 },
  ];

  // Generate years for the dropdown (current year + 5 years back)
  const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - i);

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setYearDropdownOpen(false);
  };

  return (
    <>
      <div className="space-y-8">
        {/* Welcome Section */}
        {/* <div className="bg-[#0B0F17] rounded-lg shadow-sm p-6 lg:p-8 border border-primary-500/20">
          <h1 className="text-2xl lg:text-3xl font-bold text-primary-500 mb-2">
            Welcome back, {user?.email?.split("@")[0]}!
          </h1>
          <p className="text-gray-300 text-lg">
            Here's what's happening with your account today.
          </p>
        </div> */}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-[#191D23] rounded-lg p-6 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-[#D4AF37] p-3 rounded-full flex-shrink-0">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[0.9375rem] font-poppins  text-white mb-1">
                      {stat.name}
                    </p>
                    <p className="text-[1.25rem] font-poppins lg:text-[1.25rem] font-medium text-white">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lead Generation Trend and Quick Shortcuts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lead Generation Trend - Takes 2 columns */}
          <div className="lg:col-span-2 bg-[#191D23] rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[16px] font-poppins text-white mb-2">Lead Generation Trend</h3>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-xs font-poppins text-white">Yearly lead acquisition over time</span>
                </div>
              </div>
              <div className="relative">
                <button 
                  onClick={() => setYearDropdownOpen(!yearDropdownOpen)}
                  className="bg-[#262C36] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#2d3626] transition-colors border border-gray-600"
                >
                  <span>{selectedYear}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${yearDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Year Calendar Dropdown */}
                {yearDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-[#1F2937] rounded-lg shadow-xl border border-gray-600 z-50 overflow-hidden">
                    {/* Header */}
                    <div className="bg-[#374151] px-3 py-2 border-b border-gray-600">
                      <h4 className="text-white font-medium text-center text-sm">Select Year</h4>
                    </div>
                    
                    {/* Years Grid */}
                    <div className="p-3">
                      <div className="grid grid-cols-3 gap-2">
                        {years.map((year) => (
                          <button
                            key={year}
                            onClick={() => handleYearSelect(year)}
                            className={`p-2 rounded-md text-center transition-all duration-200 ${
                              selectedYear === year
                                ? 'bg-[#D4AF37] text-white shadow-md scale-105'
                                : 'bg-[#374151] text-gray-300 hover:bg-[#4B5563] hover:text-white hover:scale-102'
                            }`}
                          >
                            <div className="text-sm font-semibold">{year}</div>
                            {year === new Date().getFullYear() && (
                              <div className="text-xs opacity-80 mt-1">•</div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Footer */}
                    <div className="bg-[#374151] px-3 py-2 border-t border-gray-600">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-xs">{selectedYear}</span>
                        <button
                          onClick={() => setYearDropdownOpen(false)}
                          className="text-[#D4AF37] hover:text-[#D4AF37]/80 text-xs font-medium transition-colors"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Actual Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                >
                  <defs>
                    <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    stroke="#374151" 
                    strokeOpacity={0.3}
                  />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    tickMargin={10}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    tickMargin={10}
                    domain={[0, 70]}
                    ticks={[0, 20, 30, 40, 50, 60, 70]}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB'
                    }}
                    labelStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#D4AF37"
                    strokeWidth={2}
                    fill="url(#leadGradient)"
                    fillOpacity={0.8}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Shortcuts - Takes 1 column */}
          <div className="bg-[#191D23] rounded-lg p-6">
            <div className="mb-6">
              <h3 className="text-[1rem] font-poppins text-[#E3E3E3] mb-2">Quick Shortcuts</h3>
              <p className="text-[0.875rem] text-[#B8C0CC]">Access frequently used sections</p>
            </div>
            
            <div className="space-y-4">
              {/* Leads Card */}
              <div 
                className="bg-[#0B0F17] rounded-lg p-4 border-l-4 border-teal-400 hover:bg-[#1a1f2a] transition-colors cursor-pointer"
                onClick={() => navigate('/dashboard/LeadManagement')}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-teal-400 p-2 rounded-full">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold font-poppins text-[#E3E3E3] text-sm">Leads</h4>
                    <p className="text-[#E3E3E3] text-xs">Manage and view all leads</p>
                  </div>
                </div>
              </div>

              {/* Appointments Card */}
              <div 
                className="bg-[#0B0F17] rounded-lg p-4 border-l-4 border-[#D4AF37] hover:bg-[#1a1f2a] transition-colors cursor-pointer"
                onClick={() => navigate('/dashboard/Appointments')}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-[#D4AF37] p-2 rounded-full">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold font-poppins text-[#E3E3E3] text-sm">Appointments</h4>
                    <p className="text-[#E3E3E3] text-xs">Schedule & Track Appointments</p>
                  </div>
                </div>
              </div>

              {/* Submissions Card */}
              <div 
                className="bg-[#0B0F17] rounded-lg p-4 border-l-4 border-blue-400 hover:bg-[#1a1f2a] transition-colors cursor-pointer"
                onClick={() => navigate('/dashboard/DemoSubmissions')}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-blue-400 p-2 rounded-full">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E3E3E3] text-sm font-poppins">Submissions</h4>
                    <p className="text-[#E3E3E3] text-xs">Review Demo Submissions</p>
                  </div>
                </div>
              </div>
            </div>

            {/* See All Submissions Link */}
            <div className="mt-6 pt-4 border-t border-gray-700">
              <button 
                onClick={() => navigate('/dashboard/DemoSubmissions')}
                className="text-[#D4AF37] text-sm hover:text-[#D4AF37]/80 transition-colors cursor-pointer"
              >
                See All Submissions &gt;
              </button>
            </div>
          </div>
        {/* </div> */}


        {/* Recent Activity */}
        <div className="bg-[#191D23] rounded-lg p-6">
          <div className="mb-6"></div>
            <h3 className="text-[1rem]  text-[#E3E3E3]  mb-2 font-['Poppins']">Recent Activity</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-xs text-[#E3E3E3] font-['Poppins']">Latest updates across all sections</span>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Activity Entry 1 */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-10 h-10 bg-[#D4AF371A] rounded-full border-[1px] border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-gray-200 font-['Poppins']">AB</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-[0.875rem] font-['Poppins']">Demo submission approved</p>
                <p className="text-gray-400 text-xs mt-1 font-['Poppins']">Luna Rodriguez</p>
              </div>
              <div className="text-right">
                <span className="text-gray-400 text-[0.625rem] font-['Poppins']">3 minutes ago</span>
              </div>
            </div>

            {/* Activity Entry 2 */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-10 h-10 bg-[#D4AF371A] rounded-full border-[1px] border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-gray-200 font-['Poppins']">CD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white text-[15px] font-['Poppins']">New lead added</p>
                <p className="text-gray-400 text-xs mt-1 font-['Poppins']">Marcus Johnson</p>
              </div>

              <div className="text-right">
                <span className="text-gray-400 text-[0.625rem] font-['Poppins']">15 minutes ago</span>
              </div>
            </div>

            {/* Activity Entry 3 */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#D4AF371A] rounded-full border-[1px] border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-gray-200 font-['Poppins']">EF</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white text-sm font-['Poppins']">Appointment scheduled</p>
                <p className="text-gray-400 text-xs mt-1 font-['Poppins']">Sarah Kim</p>
              </div>
              <div className="text-right">
                <span className="text-gray-400 text-[0.625rem] font-['Poppins']">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
