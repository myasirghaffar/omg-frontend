import React, { useState } from 'react'
import ReusableTable from '../../../../components/ui/ReusableTable'
import ReusableFilter from '../../../../components/ui/ReusableFilter'
import DemoDetail from '../../DemoSubmissions/features/DemoDetail'
import AddNewAppointment from './AddNewAppointment'
import { Plus, Download } from 'lucide-react'

const AppointmentList = () => {
  const [selectedRow, setSelectedRow] = useState(null)
  const [filters, setFilters] = useState({
    status: 'all'
  })
  const [isDemoDetailModalOpen, setIsDemoDetailModalOpen] = useState(false)
  const [selectedDemoData, setSelectedDemoData] = useState(null)
  const [isAddAppointmentModalOpen, setIsAddAppointmentModalOpen] = useState(false)

  // Define columns for the table
  const columns = [
    { key: 'ArtistName', label: 'Artist Name', className: 'w-48' },
    { key: 'email', label: 'Email', className: 'w-64' },
    { key: 'Track', label: 'Track/File', className: 'w-32' },
    { key: 'status', label: 'Status', className: 'w-32' },
    { key: 'createdAt', label: 'Created Date', className: 'w-32' },
    { key: 'actions', label: 'Actions', className: 'w-32' },
  ]

  // Sample data for leads
  const data = [
    {
      id: 1,
      ArtistName: 'John Doe',
      email: 'john.doe@example.com',
      Track: 'song_one.mp3',
      status: 'new',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      ArtistName: 'Jane Smith',
      email: 'jane.smith@example.com',
      Track: 'acoustic_vibes.wav',
      status: 'contacted',
      createdAt: '2024-01-14'
    },
    {
      id: 3,
      ArtistName: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      Track: 'electro_mix.mp3',
      status: 'qualified',
      createdAt: '2024-01-13'
    },
    {
      id: 4,
      ArtistName: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      Track: 'piano_piece.flac',
      status: 'converted',
      createdAt: '2024-01-12'
    },
    {
      id: 5,
      ArtistName: 'David Brown',
      email: 'david.brown@example.com',
      Track: 'rock_anthem.mp3',
      status: 'lost',
      createdAt: '2024-01-11'
    },
    {
      id: 6,
      ArtistName: 'Emily Davis',
      email: 'emily.davis@example.com',
      Track: 'indie_song.wav',
      status: 'new',
      createdAt: '2024-01-10'
    },
    {
      id: 7,
      ArtistName: 'Chris Martin',
      email: 'chris.martin@example.com',
      Track: 'jazz_improv.mp3',
      status: 'qualified',
      createdAt: '2024-01-09'
    },
    {
      id: 8,
      ArtistName: 'Olivia Harris',
      email: 'olivia.harris@example.com',
      Track: 'folk_tune.mp3',
      status: 'contacted',
      createdAt: '2024-01-08'
    },
    {
      id: 9,
      ArtistName: 'Daniel Clark',
      email: 'daniel.clark@example.com',
      Track: 'hiphop_beat.wav',
      status: 'converted',
      createdAt: '2024-01-07'
    },
    {
      id: 10,
      ArtistName: 'Sophia Lee',
      email: 'sophia.lee@example.com',
      Track: 'classical_solo.flac',
      status: 'lost',
      createdAt: '2024-01-06'
    }
  ];
  
  

  // Filter configuration
  const filterConfig = [
    {
      key: 'status',
      // label: 'All Status',
      selectedValue: filters.status === 'all' ? 'Sync with' : 
                    filters.status === 'syncCalendly' ? 'Sync Calendly' : 
                    filters.status === 'googleIntegration' ? 'Google Integration' : 'Sync with',
      options: [
        // { value: 'all', label: 'Sync with' },
        { value: 'syncCalendly', label: 'Sync Calendly' },
        { value: 'googleIntegration', label: 'Google Integration' }
      ]
    }
  ]

  // Helper function to prepare demo data
  const prepareDemoData = (row) => {
    return {
      fullName: row.ArtistName,
      email: row.email,
      phoneNumber: '+1 (555) 123-4567', // Default phone
      leadSource: 'Website', // Default source
      trackFile: row.Track,
      reviewNotes: 'Great vocal range, commercial potential' // Default notes
    }
  }

  // Event handlers
  const handleRowClick = (row) => {
    setSelectedRow(row.id)
    console.log('Row clicked:', row)
    // Show DemoDetail modal when any cell is clicked
    setSelectedDemoData(prepareDemoData(row))
    setIsDemoDetailModalOpen(true)
  }

  const handleView = (row) => {
    console.log('View demo:', row)
    setSelectedDemoData(prepareDemoData(row))
    setIsDemoDetailModalOpen(true)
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

  const handleAddAppointment = () => {
    setIsAddAppointmentModalOpen(true)
  }

  const handleExport = () => {
    console.log('Export leads')
    // Add your export logic here
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header Section - Outside main container */}
      <div className="px-2 sm:px-0">
        <h1 className="font-poppins text-lg sm:text-[1.25rem] font-medium text-white mb-2">Appointments</h1>
        <p className="text-gray-300 text-xs sm:text-[0.75rem] mb-4 sm:mb-6 font-poppins">
        Show all Bookings from Calendly or Google Calendar
        </p>
      </div>

      {/* Main Content Container */}
      <div className="bg-[#191D23] rounded-md p-2 sm:p-4 border border-0 mx-2 sm:mx-0">
        {/* Header with All Leads title and controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
          {/* Left Side - All Leads Title */}
          <h3 className="text-base font-poppins sm:text-lg font-semibold text-white">
            Appointments List</h3>
          
          {/* Right Side - Filter and Action Buttons */}
          <ReusableFilter
            filters={filterConfig}
            onFilterChange={handleFilterChange}
            actionButtons={[
              // {
         
              {
                label: 'Add Appointment',
                icon: Plus,
                onClick: handleAddAppointment,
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

      {/* Demo Detail Modal */}
      <DemoDetail 
        isOpen={isDemoDetailModalOpen} 
        onClose={() => setIsDemoDetailModalOpen(false)}
        demoData={selectedDemoData}
      />

      {/* Add New Appointment Modal */}
      <AddNewAppointment 
        isOpen={isAddAppointmentModalOpen} 
        onClose={() => setIsAddAppointmentModalOpen(false)}
      />
    </div>
  )
}

export default AppointmentList
