import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import exportIcon from "../../assets/icons/export-icon.svg";

const ReusableFilter = ({
  filters = [],
  onFilterChange,
  className = "",
  buttonClassName = "",
  dropdownClassName = "",
  actionButtons = [],
}) => {
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (filterKey) => {
    setOpenDropdowns((prev) => {
      // Close all other dropdowns first
      const newState = {};
      Object.keys(prev).forEach((key) => {
        newState[key] = false;
      });

      // Toggle the clicked dropdown
      newState[filterKey] = !prev[filterKey];

      return newState;
    });
  };

  const handleFilterSelect = (filterKey, value) => {
    onFilterChange(filterKey, value);
    setOpenDropdowns((prev) => ({
      ...prev,
      [filterKey]: false,
    }));
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".filter-dropdown")) {
        setOpenDropdowns({});
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`flex flex-wrap items-center gap-2 lg:gap-4 w-full lg:w-auto ${className}`}
    >
      {/* Filter Dropdowns */}
      {filters.map((filter, index) => (
        <div key={filter.key} className="relative filter-dropdown">
          <button
            onClick={() => toggleDropdown(filter.key)}
            className={`flex items-center gap-2 bg-transparent hover:bg-[#3A3A4E] text-white px-3 lg:px-4 py-2 lg:py-2.5 rounded-lg border border-[#EDEDED80] transition-colors min-w-[120px] lg:min-w-[140px] justify-between whitespace-nowrap  text-xs lg:text-sm ${buttonClassName}`}
          >
            <span className="font-normal truncate">
              {filter.selectedValue || filter.label}
            </span>
            <ChevronDown
              className={`w-3 h-3 lg:w-4 lg:h-4 text-white transition-transform flex-shrink-0 ${
                openDropdowns[filter.key] ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {openDropdowns[filter.key] && (
            <div
              className={`absolute top-full mt-2 bg-black border border-purple-300/30 rounded-lg shadow-xl z-50 min-w-[180px] lg:min-w-[200px] ${
                // Position the last dropdown to the left to prevent UI disturbance
                index === filters.length - 1 ? "right-0" : "left-0"
              } ${dropdownClassName}`}
            >
              {/* Dropdown Options */}
              {filter.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleFilterSelect(filter.key, option.value)}
                  className={`w-full text-left px-4 py-3 text-sm text-white hover:bg-gray-800 transition-colors ${
                    filter.selectedValue === option.value ? "bg-gray-800" : ""
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Action Buttons */}
      {actionButtons.length > 0 && (
        <div className="flex items-center gap-3">
          {actionButtons.map((button, index) => (
            <button
              key={index}
              onClick={button.onClick}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                button.variant === "primary"
                  ? "bg-[#D4AF37] text-black hover:bg-[#B8941F]"
                  : button.variant === "secondary"
                  ? "bg-transparent text-white border border-[#EDEDED80] hover:bg-[#3A3A4E]"
                  : "bg-[#D4AF37] text-black hover:bg-[#B8941F]"
              } ${button.className || ""}`}
            >
              {button.icon ? (
                <>
                  <button.icon className="w-4 h-4" />
                  <span className="font-medium">{button.label}</span>
                </>
              ) : (
                <>
                  <span className="font-medium">{button.label}</span>
                  <img src={exportIcon} alt="Export" className="w-5 h-5" />
                </>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReusableFilter;
