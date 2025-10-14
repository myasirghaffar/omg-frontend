import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

// Inline ActionsMenu component
const ActionsMenu = ({ isOpen, onClose, onView, onEdit, onDelete, position, rowData }) => {
  if (!isOpen) return null;

  return (
    <div
      className={`absolute right-0 z-50 w-32 bg-[#191D23] rounded-lg shadow-lg border border-gray-700 ${
        position === "top" ? "bottom-full mb-1" : "top-full mt-1"
      }`}
    >
      <div className="py-1">
        {onView && (
          <button
            onClick={() => onView(rowData)}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <Eye className="h-4 w-4 mr-2" />
            View
          </button>
        )}
        {onEdit && (
          <button
            onClick={() => onEdit(rowData)}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(rowData)}
            className="flex items-center w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

const ReusableTable = ({
  columns = [],
  data = [],
  onRowClick,
  selectedRow = null,
  actions = null,
  onView = null,
  onEdit = null,
  onDelete = null,
}) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuPosition, setMenuPosition] = useState("bottom");

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close menu if click is outside any actions menu
      if (activeMenu && !event.target.closest("[data-actions-container]")) {
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeMenu]);

  const handleMenuClick = (e, rowId, index) => {
    e.stopPropagation();

    // If clicking on the same menu, close it
    if (activeMenu === rowId) {
      setActiveMenu(null);
      return;
    }

    // Close any other open menu first, then open the clicked one
    setActiveMenu(null);
    
    // Use setTimeout to ensure the state update happens after the close
    setTimeout(() => {
      // Determine menu position based on row position
      const isLastRow = index === data.length - 1;
      const isSecondLastRow = index === data.length - 2;

      if (isLastRow || isSecondLastRow) {
        setMenuPosition("top");
      } else {
        setMenuPosition("bottom");
      }

      setActiveMenu(rowId);
    }, 0);
  };

  const handleView = (row) => {
    console.log("ReusableTable handleView called with:", row);
    if (onView) {
      console.log("Calling onView callback with:", row);
      onView(row);
    }
    setActiveMenu(null);
  };

  const handleEdit = (row) => {
    console.log("ReusableTable handleEdit called with:", row);
    if (onEdit) {
      console.log("Calling onEdit callback with:", row);
      onEdit(row);
    }
    setActiveMenu(null);
  };

  const handleDelete = (row) => {
    console.log("ReusableTable handleDelete called with:", row);
    if (onDelete) {
      console.log("Calling onDelete callback with:", row);
      onDelete(row);
    }
    setActiveMenu(null);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      // Lead Management statuses - matching the design from image
      new: {
        bg: "bg-[#1F47BA1F]",
        text: "text-[#1F47BA]",
        label: "New",
        border: "",
      },
      contacted: {
        bg: "bg-[#362019]",
        text: "text-[#E27B4A]",
        label: "Contacted",
        border: "",
      },
      qualified: {
        bg: "bg-[#193620]",
        text: "text-[#4AE27B]",
        label: "Qualified",
        border: "",
      },
      converted: {
        bg: "bg-[#193620]",
        text: "text-[#4AE27B]",
        label: "Converted",
        border: "",
      },
      lost: {
        bg: "bg-[#361919]",
        text: "text-[#E24A4A]",
        label: "Lost",
        border: "",
      },
      // Default fallback
      default: {
        bg: "bg-[#6B728033]",
        text: "text-[#6B7280]",
        label: "Unknown",
        border: "",
      },
    };

    const config = statusConfig[status.toLowerCase()] || statusConfig.default;

    return (
      <span
        className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-medium min-w-[80px] ${
          config.bg
        } ${config.text} ${config.border || ""}`}
      >
        {config.label}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return `$${parseFloat(amount).toFixed(2)}`;
  };

  const formatDiscount = (discount) => {
    return `${discount}%`;
  };

  const renderCellValue = (column, value, row) => {
    switch (column.key) {
      case "status":
        return getStatusBadge(value);
      case "amount":
        return formatCurrency(value);
      case "discount":
        return formatDiscount(value);
      case "actions":
        return (
          <div className="relative" data-actions-container>
            <button
              onClick={(e) => handleMenuClick(e, row.id, data.indexOf(row))}
              className="p-2 hover:bg-[#2A2A3E] rounded-lg transition-colors"
            >
              <MoreVertical className="w-4 h-4 text-[#AEB9E1]" />
            </button>

            <ActionsMenu
              isOpen={activeMenu === row.id}
              onClose={() => setActiveMenu(null)}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              position={menuPosition}
              rowData={row}
            />
          </div>
        );
      default:
        return value;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="">
            {columns.map((column) => (
              <th
                key={column.key}
                className={`text-left py-3 px-2 text-[0.8125rem] font-normal text-white font-poppins ${
                  column.className || ""
                }`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={row.id || index}
              onClick={() => onRowClick && onRowClick(row)}
              className={`hover:bg-[#0A1330] hover:rounded-lg transition-all duration-500 cursor-pointer hover:shadow-lg hover:shadow-yellow-400/10 hover:border-yellow-400/30 ${
                selectedRow === row.id ? "bg-[#0A1330]" : ""
              }`}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`py-3 px-2 text-[12px] text-[#FFFFFFC7] font-poppins ${
                    column.className || ""
                  }`}
                >
                  {renderCellValue(column, row[column.key], row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReusableTable;
