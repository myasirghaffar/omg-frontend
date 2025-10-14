import { TrendingUp, TrendingDown, BarChart3, PieChart } from "lucide-react";

const Analytics = () => {
  const metrics = [
    { name: "Page Views", value: "45,231", change: "+12.5%", trend: "up" },
    { name: "Unique Visitors", value: "12,543", change: "+8.2%", trend: "up" },
    { name: "Bounce Rate", value: "34.2%", change: "-2.1%", trend: "down" },
    { name: "Conversion Rate", value: "3.8%", change: "+0.5%", trend: "up" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary-500">Analytics</h1>
        <p className="text-gray-300 mt-2">Track your application performance</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-[#0B0F17] rounded-lg shadow p-6 border border-primary-500/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">
                  {metric.name}
                </p>
                <p className="text-2xl font-bold text-primary-500">
                  {metric.value}
                </p>
              </div>
              <div
                className={`p-2 rounded-full ${
                  metric.trend === "up" ? "bg-green-500/20" : "bg-red-500/20"
                }`}
              >
                {metric.trend === "up" ? (
                  <TrendingUp className="h-5 w-5 text-green-400" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-400" />
                )}
              </div>
            </div>
            <div className="mt-4">
              <span
                className={`text-sm font-medium ${
                  metric.trend === "up" ? "text-green-400" : "text-red-400"
                }`}
              >
                {metric.change}
              </span>
              <span className="text-gray-400 text-sm ml-2">
                from last month
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0B0F17] rounded-lg shadow p-6 border border-primary-500/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-primary-500">
              Traffic Overview
            </h2>
            <BarChart3 className="h-5 w-5 text-primary-500" />
          </div>
          <div className="h-64 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
            <p className="text-gray-400">
              Chart placeholder - integrate with your preferred charting library
            </p>
          </div>
        </div>

        <div className="bg-[#0B0F17] rounded-lg shadow p-6 border border-primary-500/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-primary-500">
              User Demographics
            </h2>
            <PieChart className="h-5 w-5 text-primary-500" />
          </div>
          <div className="h-64 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
            <p className="text-gray-400">
              Chart placeholder - integrate with your preferred charting library
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
