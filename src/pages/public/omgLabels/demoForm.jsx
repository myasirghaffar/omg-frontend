import React from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { CiLogin } from "react-icons/ci";
import { Formik, Field, Form, ErrorMessage } from "formik";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const inputBase =
  "w-full rounded-xl bg-transparent text-gray-200 placeholder-gray-500 border border-primary-500/20 focus:outline-none focus:ring-1 focus:ring-primary-500/40 focus:border-primary-500/40 px-4 py-2.5";
const inputGradient =
  "linear-gradient(135deg, rgba(255, 217, 0, 0.11) 50%, rgba(0, 0, 0, 0.24) 90%)";

const DemoForm = () => {
  const initialValues = {
    name: "",
    email: "",
    phone: "",
    genre: "",
    dob: "",
    followers: "",
    demoLink: "",
    releases: "",
    more: "",
  };

  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = "Required";
    if (!values.email) errors.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = "Invalid";
    if (!values.genre) errors.genre = "Required";
    if (!values.dob) errors.dob = "Required";
    if (!values.demoLink) errors.demoLink = "Required";
    return errors;
  };

  return (
    <section id="demo-form" className="py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tagline */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full">
            <span className="flex items-center gap-2 text-primary-500 text-sm font-poppins">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Demo Form
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-center text-3xl lg:text-5xl font-heading font-semibold text-primary-500 mb-12 tracking-wide text-golden-glow">
          SUBMIT YOUR DEMO
        </h2>

        {/* Form card */}
        <div className="rounded-xl border border-primary-500/30 bg-black/30 backdrop-blur-sm p-6 md:p-8 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
          <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={(vals) => console.log("demo-submission", vals)}
          >
            <Form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Name
                  </label>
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
                {/* Email */}
                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Email
                  </label>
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

                {/* Phone */}
                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Phone
                  </label>
                  <Field
                    name="phone"
                    className={inputBase}
                    style={{ background: inputGradient }}
                    placeholder="Phone"
                  />
                </div>

                {/* Genre */}
                <div className="relative">
                  <label className="block text-gray-300 text-sm mb-2">
                    Genre
                  </label>
                  <Field
                    as="select"
                    name="genre"
                    className={`${inputBase} appearance-none`}
                    style={{ background: inputGradient }}
                  >
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      Select Genre
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      Hip‑Hop
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      Pop
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      R&B
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      EDM
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      Rock
                    </option>
                  </Field>
                  <ChevronDown className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                  <ErrorMessage
                    name="genre"
                    component="div"
                    className="text-xs text-red-400 mt-1"
                  />
                </div>

                {/* Date of Birth */}
                <div className="relative">
                  <label className="block text-gray-300 text-sm mb-2">
                    Date of Birth
                  </label>
                  <Field name="dob">
                    {({ field, form }) => (
                      <input
                        id="dobInput"
                        {...field}
                        type="text"
                        placeholder="Select"
                        className={`${inputBase} pr-10`}
                        style={{ background: inputGradient }}
                        onFocus={(e) => (e.currentTarget.type = "date")}
                        onBlur={(e) => {
                          if (!e.currentTarget.value)
                            e.currentTarget.type = "text";
                          field.onBlur(e);
                        }}
                      />
                    )}
                  </Field>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById("dobInput");
                      if (!el) return;
                      // force date mode then open native picker when supported
                      if (el.type !== "date") el.type = "date";
                      if (typeof el.showPicker === "function") {
                        try {
                          el.showPicker();
                        } catch {
                          el.focus();
                        }
                      } else {
                        el.focus();
                      }
                    }}
                    className="absolute right-3 top-10 text-gray-400 hover:text-primary-500"
                    aria-label="Open calendar"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 17C0 18.7 1.3 20 3 20H17C18.7 20 20 18.7 20 17V9H0V17ZM17 2H15V1C15 0.4 14.6 0 14 0C13.4 0 13 0.4 13 1V2H7V1C7 0.4 6.6 0 6 0C5.4 0 5 0.4 5 1V2H3C1.3 2 0 3.3 0 5V7H20V5C20 3.3 18.7 2 17 2Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                  <ErrorMessage
                    name="dob"
                    component="div"
                    className="text-xs text-red-400 mt-1"
                  />
                </div>

                {/* Social Media Following */}
                <div className="relative">
                  <label className="block text-gray-300 text-sm mb-2">
                    Social Media Following
                  </label>
                  <Field
                    as="select"
                    name="followers"
                    className={`${inputBase} appearance-none`}
                    style={{ background: inputGradient }}
                  >
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      Select Range
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      0 ‑ 1k
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      1k ‑ 10k
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      10k ‑ 50k
                    </option>
                    <option style={{ background: "#0A0E17", color: "#e5e7eb" }}>
                      50k+
                    </option>
                  </Field>
                  <ChevronDown className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
                </div>
              </div>

              {/* Demo Link */}
              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Demo Link
                </label>
                <Field
                  name="demoLink"
                  className={inputBase}
                  style={{ background: inputGradient }}
                  placeholder="http://"
                />
                <ErrorMessage
                  name="demoLink"
                  component="div"
                  className="text-xs text-red-400 mt-1"
                />
              </div>

              {/* Previous Releases */}
              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Previous Releases/Achievements
                </label>
                <Field
                  as="textarea"
                  rows={3}
                  name="releases"
                  className={inputBase}
                  style={{ background: inputGradient }}
                  placeholder="Tell us about your previous releases , performances"
                />
              </div>

              {/* Additional Information */}
              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Additional Information
                </label>
                <Field
                  as="textarea"
                  rows={5}
                  name="more"
                  className={inputBase}
                  style={{ background: inputGradient }}
                  placeholder="Anything else you'd like us to know about you"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary-500 text-black px-6 py-3 rounded-md shadow hover:bg-primary-500/90 holo-btn"
                >
                  Submit Demo Now <CiLogin className="h-5 w-5" />
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </section>
  );
};

export default DemoForm;
