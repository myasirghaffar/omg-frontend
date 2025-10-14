import React, { useState } from "react";
import { Mail, Phone, MapPin, Award } from "lucide-react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import vectorherobg from "@/assets/icons/vectorherobg01.svg";
import { CiLogin } from "react-icons/ci";
import HandPoint from "@/assets/icons/handPoint.svg";
import starsgolden from "../../assets/icons/starsgolden.svg";
import { FiPhoneCall } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";

const Contact = () => {
  const inputBase =
    "w-full rounded-xl bg-transparent text-gray-200 placeholder-gray-500 border border-primary-500/20 focus:outline-none focus:ring-1 focus:ring-primary-500/40 focus:border-primary-500/40 px-4 py-2.5";
  const inputGradient =
    "linear-gradient(135deg, rgba(255, 217, 0, 0.11) 50%, rgba(0, 0, 0, 0.24) 90%)";
  const initialValues = {
    name: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: "",
  };
  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = "Required";
    if (!values.email) errors.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = "Invalid";
    if (!values.message) errors.message = "Required";
    return errors;
  };

  return (
    <section className="relative w-full max-w-[120rem] mx-auto min-h-[340px] md:min-h-[400px] px-4 md:px-8 pt-24 pb-16 flex flex-col items-center justify-center overflow-hidden bg-[#0A0E17]">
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
          <img
            src={vectorherobg}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      {/* Main Content */}
      <div className="relative py-20 z-10 w-full flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-[76px] font-semibold text-primary-500 mb-6 text-center font-heading text-golden-glow">
          CONTACT US
        </h1>
        <p className="text-base md:text-lg text-gray-300 text-center max-w-2xl mx-auto">
          Ready to take your music career to the next level? Get in touch with
          our team and let’s discuss how we can help you achieve your dreams.
        </p>
      </div>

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
          <img
            src={vectorherobg}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      {/* Meet Our Team Button */}
      {/* Tag */}
      <div className="mb-4 w-full max-w-6xl">
        <span className="flex justify-center items-center border border-primary-500 px-2 py-2 rounded-full items-center gap-2 text-primary-500 text-sm font-poppins max-w-[140px]">
          <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
          Contact Us
        </span>
      </div>
      {/* Artist Development Title */}
      <h1 className="relative z-10 text-4xl md:text-5xl font-semibold text-primary-500 mb-10 tracking-wide font-heading w-full max-w-6xl">
        GET IN TOUCH
      </h1>
      {/* Contact Form & Info Section */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="col-span-2 rounded-xl border border-primary-500/30 bg-black/30 backdrop-blur-sm p-6 md:p-10 shadow-lg">
          <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={(vals) => alert("Message sent! (demo)")}
          >
            <Form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2">Name</label>
                  <Field
                    name="name"
                    className={inputBase}
                    style={{ background: inputGradient }}
                    placeholder="Name"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-xs text-red-400 mt-1"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Email</label>
                  <Field
                    type="email"
                    name="email"
                    className={inputBase}
                    style={{ background: inputGradient }}
                    placeholder="Email"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-xs text-red-400 mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2">Phone</label>
                  <Field
                    name="phone"
                    className={inputBase}
                    style={{ background: inputGradient }}
                    placeholder="Phone"
                  />
                </div>
                <div className="relative">
                  <label className="block text-gray-300 mb-2">
                    Service Interested
                  </label>
                  <Field
                    as="select"
                    name="service"
                    className={`${inputBase} appearance-none`}
                    style={{ background: inputGradient }}
                  >
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      Select a service
                    </option>
                    <option
                      style={{ background: "#0A0E17", color: "#e5e7eb" }}
                      value="songwriting"
                    >
                      Songwriting
                    </option>
                    <option
                      style={{ background: "#0A0E17", color: "#e5e7eb" }}
                      value="production"
                    >
                      Production
                    </option>
                    <option
                      style={{ background: "#0A0E17", color: "#e5e7eb" }}
                      value="mixing"
                    >
                      Mixing
                    </option>
                    <option
                      style={{ background: "#0A0E17", color: "#e5e7eb" }}
                      value="mastering"
                    >
                      Mastering
                    </option>
                  </Field>
                  <IoMdArrowDropdown className="pointer-events-none absolute right-3 top-12 h-4 w-4 text-gray-400" />
                </div>
              </div>

              <div className="relative">
                <label className="block text-gray-300 mb-2">Subject</label>
                <Field
                  as="select"
                  name="subject"
                  className={`${inputBase} appearance-none`}
                  style={{ background: inputGradient }}
                >
                  <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                    Select Experience
                  </option>
                  <option
                    style={{ background: "#0A0E17", color: "#e5e7eb" }}
                    value="demo"
                  >
                    Demo Submission
                  </option>
                  <option
                    style={{ background: "#0A0E17", color: "#e5e7eb" }}
                    value="consultation"
                  >
                    Consultation
                  </option>
                </Field>
                <IoMdArrowDropdown className="pointer-events-none absolute right-3 top-12 h-4 w-4 text-gray-400" />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <Field
                  as="textarea"
                  name="message"
                  rows={4}
                  className={inputBase}
                  style={{ background: inputGradient }}
                  placeholder="Tell us about your project, goals"
                />
                <ErrorMessage
                  name="message"
                  component="div"
                  className="text-xs text-red-400 mt-1"
                />
              </div>

              <div className="mt-4">
                <button
                  type="submit"
                  className="bg-primary-500 text-black px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-primary-500/90 transition holo-btn"
                >
                  Send Message
                  <CiLogin className="ml-2 h-5 w-5" />
                </button>
              </div>
            </Form>
          </Formik>
        </div>
        {/* Contact Info Section (Right) */}
        <div className="flex flex-col gap-6">
          {/* Email Card */}
          <div
            className="relative overflow-hidden rounded-2xl border border-primary-500/60 p-6 shadow-[0_0_20px_rgba(212,175,55,0.06)]"
            style={{
              background:
                "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)",
            }}
          >
            <div className="relative z-10 flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full border border-primary-500/60 bg-[#0000004D] text-primary-500">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-semibold text-lg font-playfair">
                  Email
                </div>
                <div className="text-primary-500 text-base">
                  info@opulencemusicgroup.com
                </div>
              </div>
            </div>
          </div>

          {/* Phone Card */}
          <div
            className="relative overflow-hidden rounded-2xl border border-primary-500/60 p-6 shadow-[0_0_20px_rgba(212,175,55,0.06)]"
            style={{
              background:
                "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)",
            }}
          >
            <div className="relative z-10 flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full border border-primary-500/60 bg-[#0000004D] text-primary-500">
                <FiPhoneCall className="w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-semibold text-lg font-playfair">
                  Phone
                </div>
                <div className="text-primary-500 text-base">323-212-3103</div>
              </div>
            </div>
          </div>

          {/* Consultation Card */}
          <div className="relative overflow-hidden rounded-2xl border border-primary-500/60 bg-[#0A0E17] p-6 shadow-[0_0_20px_rgba(212,175,55,0.06)]">
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background:
                  "linear-gradient(113.06deg, rgba(255, 215, 0, 0.06) 0.01%, rgba(0, 0, 0, 0.24) 85%)",
              }}
            />
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#0000004D] border border-primary-500/60 text-primary-500 mb-2">
                <img src={HandPoint} alt="Hand Point" className="w-6 h-6" />
              </div>
              <div className="text-white font-semibold text-lg mb-1 font-playfair">
                Free A&R Consultation
              </div>
              <div className="text-primary-500 text-base mb-4">
                Book a complimentary 15-minute session with our A&R team to
                discuss your music, career goals, and how we can help you
                succeed.
              </div>
              <button className="bg-primary-500 text-[#0A0E17] px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-primary-500/90 transition holo-btn">
                Schedule Consultation
                <CiLogin className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
