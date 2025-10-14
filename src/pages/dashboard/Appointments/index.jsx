import React from 'react'
// import SubmissionsList from './features/SubmissionsList'
import AppointmentList from './features/AppointmentList'
import CalendarIntegration from './features/CalendarIntegration'

const Appointments = () => {
  return (
    <div className="w-full min-h-screen">
      <AppointmentList />
      <CalendarIntegration />
    </div>
  )
}

export default Appointments
