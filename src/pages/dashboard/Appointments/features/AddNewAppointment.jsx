import React, { useState } from "react";
import { X, ChevronDown, Plus, Calendar, Clock } from "lucide-react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import vectorherobg from "@/assets/icons/vectorherobg01.svg";
import { CiLogin } from "react-icons/ci";

const AddNewAppointment = ({ isOpen, onClose }) => {
  const inputBase =
    "w-full rounded-xl bg-transparent text-gray-200 placeholder-gray-500 border border-primary-500/20 focus:outline-none focus:ring-1 focus:ring-primary-500/40 focus:border-primary-500/40 px-4 py-2.5";
  const inputGradient =
    "linear-gradient(135deg, rgba(255, 217, 0, 0.11) 50%, rgba(0, 0, 0, 0.24) 90%)";

  const initialValues = {
    name: "",
    email: "",
    phone: "",
    appointmentDate: "",
    time: "",
    appointmentType: "",
    duration: "",
    location: "",
    notes: "",
  };
  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = "Name is required";
    if (!values.email) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = "Invalid email format";
    if (!values.phone) errors.phone = "Phone number is required";
    if (!values.appointmentDate)
      errors.appointmentDate = "Appointment date is required";
    if (!values.time) errors.time = "Time is required";
    return errors;
  };

  const handleSubmit = (values) => {
    console.log("New appointment created:", values);
    // Add your appointment creation logic here
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="relative w-full max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto max-h-[95vh] sm:max-h-[90vh] overflow-hidden bg-dsecondary rounded-lg sm:rounded-2xl flex flex-col 0">
        {/* Decorative Vector Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none select-none z-0">
          <div
            className="absolute"
            style={{
              width: "771.67px",
              height: "625.91px",
              top: "-150px",
              left: "-150px",
              transform: "rotate(-10deg)",
            }}
          >
            {/* <img
              src={vectorherobg}
              alt="Hero Background"
              className="w-full h-full object-cover"
            /> */}
          </div>
        </div>

        {/* Modal Header - Fixed */}
        <div className="relative z-10 p-3 sm:p-4  flex-shrink-0">
          <div className="flex items-center justify-between ">
            <div className="flex items-center gap-2 sm:gap-3 pl-8 pt-8">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-black" />
              </div>
              <div>
                <h2 className="text-[1.25rem] font-poppins  text-white">
                  SCHEDULE NEW APPOINTMENT
                </h2>
                <p className="text-[0.75rem] font-poppins sm:text-sm text-gray-300 hidden sm:block">
                  Create a new appointment record
                </p>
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

        {/* Modal Body - Scrollable */}
        <div className="relative z-10 flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="p-2 sm:p-4">
            <Formik
              initialValues={initialValues}
              validate={validate}
              onSubmit={handleSubmit}
            >
              <Form className="flex flex-col gap-3">
                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
                  {/* Left Column */}
                  <div className="space-y-3">
                    {/* Name */}
                    <div>
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Name
                      </label>
                      <Field
                        name="name"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="Lorem Ipsum"
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-xs text-red-400 mt-1"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Phone
                      </label>
                      <Field
                        name="phone"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="Enter Phone Number"
                      />
                      <ErrorMessage
                        name="phone"
                        component="div"
                        className="text-xs text-red-400 mt-1"
                      />
                    </div>

                    {/* Time */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Time
                      </label>
                      <Field
                        as="select"
                        name="time"
                        className={`${inputBase} appearance-none`}
                        style={{ background: inputGradient }}
                      >
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                        >
                          Select Slot
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="09:00"
                        >
                          9:00 AM
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="10:00"
                        >
                          10:00 AM
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="11:00"
                        >
                          11:00 AM
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="14:00"
                        >
                          2:00 PM
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="15:00"
                        >
                          3:00 PM
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="16:00"
                        >
                          4:00 PM
                        </option>
                      </Field>
                      <ChevronDown className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                    </div>

                    {/* Duration */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Duration
                      </label>
                      <Field
                        as="select"
                        name="duration"
                        className={`${inputBase} appearance-none`}
                        style={{ background: inputGradient }}
                      >
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                        >
                          1 hour
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="30"
                        >
                          30 minutes
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="60"
                        >
                          1 hour
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="90"
                        >
                          1.5 hours
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="120"
                        >
                          2 hours
                        </option>
                      </Field>
                      <ChevronDown className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-3">
                    {/* Email */}
                    <div>
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Email
                      </label>
                      <Field
                        type="email"
                        name="email"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="Sarah@gmail.com"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-xs text-red-400 mt-1"
                      />
                    </div>

                    {/* Appointment Date */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Appointment Date
                      </label>
                      <Field
                        type="date"
                        name="appointmentDate"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="Select Date"
                      />
                      <Calendar className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                      <ErrorMessage
                        name="appointmentDate"
                        component="div"
                        className="text-xs text-red-400 mt-1"
                      />
                    </div>

                    {/* Appointment Type */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Appointment Type
                      </label>
                      <Field
                        as="select"
                        name="appointmentType"
                        className={`${inputBase} appearance-none`}
                        style={{ background: inputGradient }}
                      >
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                        >
                          Select Lead Source
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="consultation"
                        >
                          Consultation
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="meeting"
                        >
                          Meeting
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="demo"
                        >
                          Demo
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="interview"
                        >
                          Interview
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="follow-up"
                        >
                          Follow-up
                        </option>
                      </Field>
                      <ChevronDown className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Location
                      </label>
                      <Field
                        name="location"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="City, State/Country"
                      />
                    </div>
                  </div>
                </div>

                {/* Full Width Text Areas */}
                <div className="space-y-3">
                  {/* Initial Notes */}
                  <div>
                    <label className="block text-gray-300 mb-1 text-sm font-poppins">
                      Initial Notes
                    </label>
                    <Field
                      as="textarea"
                      name="notes"
                      rows={3}
                      className={inputBase}
                      style={{ background: inputGradient }}
                      placeholder="Add any special requirements, preparation notes ......"
                    />
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 sm:px-4 py-2 bg-gray-600/20 text-gray-400 border border-gray-600/30 rounded-lg hover:bg-gray-600/30 transition-colors font-medium text-sm sm:text-base"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-primary-500 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-primary-500/90 transition text-sm sm:text-base"
                  >
                    Schedule Appointment
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewAppointment;
