import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReusableTable from '../../../../components/ui/ReusableTable'
import ReusableFilter from '../../../../components/ui/ReusableFilter'
import AddNewLeads from './AddNewLeads'
import { Plus, Download } from 'lucide-react'

const AllLeagues = () => {
  const navigate = useNavigate()
  const [selectedRow, setSelectedRow] = useState(null)
  const [filters, setFilters] = useState({
    status: 'all'
  })
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false)

  // Define columns for the table
  const columns = [
    { key: 'name', label: 'Name', className: 'w-40' },
    { key: 'email', label: 'Email', className: 'w-64' },
    { key: 'phone', label: 'Phone', className: 'w-40' },
    { key: 'Source', label: 'Source', className: 'w-40' },
    { key: 'status', label: 'Status', className: 'w-40' },
    { key: 'createdAt', label: 'Created', className: 'w-32' },
  ]

  // Sample data for leads
  const data = [
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      Source: 'Tech Corp',
      status: 'new',
      createdAt: '2024-01-15'
    },
    {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+1 (555) 987-6543',
      Source: 'Design Studio',
      status: 'contacted',
      createdAt: '2024-01-14'
    },
    {
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      phone: '+1 (555) 456-7890',
      Source: 'Marketing Inc',
      status: 'qualified',
      createdAt: '2024-01-13'
    },
    {
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      phone: '+1 (555) 321-0987',
      Source: 'Consulting LLC',
      status: 'converted',
      createdAt: '2024-01-12'
    },
    {
      name: 'David Brown',
      email: 'david.brown@example.com',
      phone: '+1 (555) 654-3210',
      Source: 'Startup Co',
      status: 'lost',
      createdAt: '2024-01-11'
    },
    {
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      phone: '+1 (555) 222-3344',
      Source: 'Fintech Group',
      status: 'new',
      createdAt: '2024-01-10'
    },
    {
      name: 'Chris Martin',
      email: 'chris.martin@example.com',
      phone: '+1 (555) 333-4455',
      Source: 'HealthCare Inc',
      status: 'qualified',
      createdAt: '2024-01-09'
    },
    {
      name: 'Olivia Harris',
      email: 'olivia.harris@example.com',
      phone: '+1 (555) 444-5566',
      Source: 'EduWorks',
      status: 'contacted',
      createdAt: '2024-01-08'
    },
    {
      name: 'Daniel Clark',
      email: 'daniel.clark@example.com',
      phone: '+1 (555) 555-6677',
      Source: 'Retail Hub',
      status: 'converted',
      createdAt: '2024-01-07'
    },
    {
      name: 'Sophia Lee',
      email: 'sophia.lee@example.com',
      phone: '+1 (555) 666-7788',
      Source: 'Creative Agency',
      status: 'lost',
      createdAt: '2024-01-06'
    }
  ];
  

  // Filter configuration
  const filterConfig = [
    {
      key: 'status',
      label: 'All Status',
      selectedValue: filters.status === 'all' ? 'All Status' : 
                    filters.status === 'new' ? 'New' :
                    filters.status === 'contacted' ? 'Contacted' :
                    filters.status === 'lost' ? 'Lost' : 'All Status',
      options: [
        { value: 'all', label: 'All Status' },
        { value: 'new', label: 'New' },
        { value: 'contacted', label: 'Contacted' },
        { value: 'lost', label: 'Lost' }
      ]
    }
  ]

  // Event handlers
  const handleRowClick = (row) => {
    setSelectedRow(row.id)
    console.log('Row clicked:', row)
    
    // Create a URL-friendly slug from the lead name
    const leadSlug = row.name.toLowerCase().replace(/\s+/g, '-')
    
    // Navigate to the lead detail page
    navigate(`/dashboard/LeadManagement/${leadSlug}`)
  }

  const handleView = (row) => {
    console.log('View lead:', row)
    // Add your view logic here
  }

  const handleEdit = (row) => {
    console.log('Edit lead:', row)
    // Add your edit logic here
  }

  const handleDelete = (row) => {
    console.log('Delete lead:', row)
    // Add your delete logic here
  }

  const handleFilterChange = (filterKey, value) => {
    setFilters(prev => ({
      ...prev,
      [filterKey]: value
    }))
  }

  // Filter data based on selected status
  const filteredData = data.filter(lead => {
    if (filters.status === 'all') {
      return true // Show all leads
    }
    return lead.status === filters.status
  })

  const handleAddLead = () => {
    setIsAddLeadModalOpen(true)
  }

  const handleExport = () => {
    console.log('Export leads')
    // Add your export logic here
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header Section - Outside main container */}
      <div className="px-2 sm:px-0">
        <h1 className="font-poppins text-lg sm:text-[1.25rem] font-medium text-white mb-2">Lead Management</h1>
        <p className="text-gray-300 text-xs sm:text-[0.75rem] mb-4 sm:mb-6 font-poppins">
          Manage and track your leads, prospects, and potential clients.
        </p>
      </div>

      {/* Main Content Container */}
      <div className="bg-[#191D23] rounded-md p-2 sm:p-4 border border-0 mx-2 sm:mx-0">
        {/* Header with All Leads title and controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
          {/* Left Side - All Leads Title */}
          <h3 className="text-[20px] font-poppins sm:text-lg font-normal text-white">All Leads</h3>
          
          {/* Right Side - Filter and Action Buttons */}
          <ReusableFilter
            filters={filterConfig}
            onFilterChange={handleFilterChange}
            actionButtons={[
              {
                label: 'Add Lead',
                icon: Plus,
                onClick: handleAddLead,
                variant: 'primary'
              },
              {
                label: 'Export',
                // icon: Download,
                onClick: handleExport,
                variant: 'primary'
              }
            ]}
          />
        </div>

        {/* Table Container */}
        <div className="bg-dsecondary rounded-lg p-1 sm:p-2 overflow-x-auto">
          <ReusableTable
            columns={columns}
            data={filteredData}
            onRowClick={handleRowClick}
            selectedRow={selectedRow}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* Add New Lead Modal */}
      <AddNewLeads 
        isOpen={isAddLeadModalOpen} 
        onClose={() => setIsAddLeadModalOpen(false)} 
      />
    </div>
  )
}

export default AllLeagues
