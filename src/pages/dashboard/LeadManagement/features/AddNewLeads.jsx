import React, { useState } from "react";
import {
  X,
  ChevronDown,
  Plus,
  User,
  Mail,
  Phone,
  Building,
  MessageSquare,
} from "lucide-react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import vectorherobg from "@/assets/icons/vectorherobg01.svg";
import { CiLogin } from "react-icons/ci";

const AddNewLeads = ({ isOpen, onClose }) => {
  const inputBase =
    "w-full rounded-xl bg-transparent text-gray-200 placeholder-gray-500 border border-primary-500/20 focus:outline-none focus:ring-1 focus:ring-primary-500/40 focus:border-primary-500/40 px-4 py-2.5";
  const inputGradient =
    "linear-gradient(135deg, rgba(255, 217, 0, 0.11) 50%, rgba(0, 0, 0, 0.24) 90%)";

  const initialValues = {
    name: "",
    email: "",
    phone: "",
    company: "",
    source: "",
    location: "",
    genre: "",
    status: "new",
    website: "",
    bio: "",
    notes: "",
  };
  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = "Name is required";
    if (!values.email) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = "Invalid email format";
    if (!values.phone) errors.phone = "Phone number is required";
    return errors;
  };

  const handleSubmit = (values) => {
    console.log("New lead created:", values);
    // Add your lead creation logic here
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
                  ADD NEW LEAD
                </h2>
                <p className="text-[0.75rem] font-poppins sm:text-sm text-gray-300 hidden sm:block">
                  Create a new lead record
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
                        placeholder="Comprehensive"
                      />
                      <ErrorMessage
                        name="phone"
                        component="div"
                        className="text-xs text-red-400 mt-1"
                      />
                    </div>

                    {/* Lead Source */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Lead Source
                      </label>
                      <Field
                        as="select"
                        name="source"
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
                          value="website"
                        >
                          Website
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="referral"
                        >
                          Referral
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="social-media"
                        >
                          Social Media
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="email-campaign"
                        >
                          Email Campaign
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="cold-call"
                        >
                          Cold Call
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="event"
                        >
                          Event
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="other"
                        >
                          Other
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

                    {/* Genre */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Genre
                      </label>
                      <Field
                        as="select"
                        name="genre"
                        className={`${inputBase} appearance-none`}
                        style={{ background: inputGradient }}
                      >
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                        >
                          Select Primary Genre
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="pop"
                        >
                          Pop
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="rock"
                        >
                          Rock
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="hip-hop"
                        >
                          Hip-Hop
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="r&b"
                        >
                          R&B
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="country"
                        >
                          Country
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="electronic"
                        >
                          Electronic
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="jazz"
                        >
                          Jazz
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="classical"
                        >
                          Classical
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="other"
                        >
                          Other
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
                        placeholder="Comprehensive"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-xs text-red-400 mt-1"
                      />
                    </div>

                    {/* Company/Band Name */}
                    <div>
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Company/Band Name
                      </label>
                      <Field
                        name="company"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="Enter Company"
                      />
                    </div>

                    {/* Status */}
                    <div className="relative">
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Status
                      </label>
                      <Field
                        as="select"
                        name="status"
                        className={`${inputBase} appearance-none`}
                        style={{ background: inputGradient }}
                      >
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="new"
                        >
                          New
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="contacted"
                        >
                          Contacted
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="qualified"
                        >
                          Qualified
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="converted"
                        >
                          Converted
                        </option>
                        <option
                          style={{ background: "#0A0E17", color: "#e5e7eb" }}
                          value="lost"
                        >
                          Lost
                        </option>
                      </Field>
                      <ChevronDown className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                    </div>

                    {/* Website */}
                    <div>
                      <label className="block text-gray-300 mb-1 text-sm font-poppins">
                        Website
                      </label>
                      <Field
                        name="website"
                        className={inputBase}
                        style={{ background: inputGradient }}
                        placeholder="https://example.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Full Width Text Areas */}
                <div className="space-y-3">
                  {/* Bio/Description */}
                  <div>
                    <label className="block text-gray-300 mb-1 text-sm font-poppins">
                      Bio/Description
                    </label>
                    <Field
                      as="textarea"
                      name="bio"
                      rows={3}
                      className={inputBase}
                      style={{ background: inputGradient }}
                      placeholder="Brief Description of the artist or"
                    />
                  </div>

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
                      placeholder="Add any initial notes about this lead"
                    />
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 sm:px-4 py-2 text-gray-400 hover:text-primary-500 transition-colors font-medium text-sm sm:text-base"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-primary-500 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-primary-500/90 transition text-sm sm:text-base"
                  >
                    Save Lead
                    {/* <CiLogin className="h-4 w-4 sm:h-5 sm:w-5" /> */}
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

export default AddNewLeads;
