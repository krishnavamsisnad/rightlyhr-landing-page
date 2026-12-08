"use client";

import { useState } from "react";
import Image from "next/image";

const HERO_STATS = [
  { value: "100+", label: "Companies Trust RightlyHR" },
  { value: "AI-Powered", label: "Intelligent HR Automation" },
  { value: "One Platform", label: "Every Essential HR Function" },
  { value: "Real-Time", label: "Workforce Insights" },
];

const EMPLOYEE_SIZE_OPTIONS = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
];

interface DemoFormState {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  employeeSize: string;
}

const INITIAL_FORM: DemoFormState = {
  fullName: "",
  companyName: "",
  workEmail: "",
  phoneNumber: "",
  employeeSize: "",
};

export default function HeroSection() {
  const [form, setForm] = useState<DemoFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof DemoFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required";
    if (!form.companyName.trim()) nextErrors.companyName = "Company name is required";
    if (!form.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      nextErrors.workEmail = "Enter a valid work email";
    }
    if (!form.phoneNumber.trim() || form.phoneNumber.trim().length < 7) {
      nextErrors.phoneNumber = "Enter a valid phone number";
    }
    if (!form.employeeSize) nextErrors.employeeSize = "Select employee size";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof DemoFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section className="rhr-hero-section-bg w-100 pt-3 pb-4 pt-sm-4 pb-sm-5">
      <div className="container rhr-container px-3 px-sm-4 px-lg-5">
        <div className="rhr-hero-card px-4 py-5 px-sm-5 py-lg-5 px-lg-5">
          {/* Homepage corner background overlays */}
          <Image
            src="/home-page/left-backgrond.png"
            alt=""
            aria-hidden="true"
            width={1684}
            height={1528}
            priority
            className="rhr-hero-bg-left"
          />
          <Image
            src="/home-page/right-backgrond.png"
            alt=""
            aria-hidden="true"
            width={2330}
            height={1050}
            priority
            className="rhr-hero-bg-right"
          />

          <div className="row align-items-center g-4 g-lg-5 position-relative" style={{ zIndex: 2 }}>
            {/* Left Hero Content */}
            <div className="col-12 col-lg-7">
              <div className="rhr-hero-badge">
                <span aria-hidden="true" style={{ color: "#ff8aa0", fontSize: "11px" }}>
                  ★
                </span>
                <span>AI-Powered HRMS Platform</span>
              </div>

              <h1 className="rhr-hero-title mt-3 mb-0">
                Where Human Expertise
                <span className="rhr-hero-title-sub">
                  Meets <span className="rhr-text-coral">AI Intelligence.</span>
                </span>
              </h1>

              <p className="rhr-hero-desc mt-3 mb-0">
                Bring your people, processes, and performance together with one intelligent HR platform.
                Simplify everyday HR operations, automate workflows, and make smarter workforce decisions.
              </p>

              <div className="rhr-hero-divider my-4" />

              {/* 4 Translucent Feature Cards */}
              <div className="row g-2 g-sm-3">
                {HERO_STATS.map((stat) => (
                  <div key={stat.value} className="col-6 col-sm-3">
                    <div className="rhr-stat-card d-flex flex-column align-items-center justify-content-center">
                      <span className="rhr-stat-value">{stat.value}</span>
                      <span className="rhr-stat-label">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Book a Demo Form Card */}
            <div className="col-12 col-lg-5" id="book-demo">
              <div className="rhr-demo-card">
                {submitted ? (
                  <div className="py-4 text-center">
                    <div
                      className="mx-auto d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "56px",
                        height: "56px",
                        backgroundColor: "rgba(41, 51, 119, 0.1)",
                        color: "#293377",
                      }}
                    >
                      <i className="bi bi-check-lg fs-3" aria-hidden="true" />
                    </div>
                    <h2 className="h5 fw-bold mt-3" style={{ color: "#1b224b" }}>
                      Demo Request Received!
                    </h2>
                    <p className="small text-secondary mt-2 mb-0">
                      Thank you, <span className="fw-semibold text-dark">{form.fullName}</span>.
                      Our team will connect with you shortly to schedule your RightlyHR walkthrough.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn rhr-demo-submit-btn mt-4 px-4"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="h4 fw-bold mb-1" style={{ color: "#1b224b" }}>
                      Book a <span style={{ color: "#f04b6c" }}>Demo</span>
                    </h2>
                    <p className="small text-secondary mb-3" style={{ fontSize: "0.78rem" }}>
                      See how RightlyHR simplifies HR, empowers employees, and drives your organization.
                    </p>

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="row g-3">
                        <div className="col-12 col-sm-6">
                          <label htmlFor="fullName" className="form-label rhr-demo-label">
                            Full Name<span className="text-danger">*</span>
                          </label>
                          <input
                            id="fullName"
                            type="text"
                            placeholder="Please enter your name"
                            value={form.fullName}
                            onChange={(e) => handleChange("fullName", e.target.value)}
                            className="form-control rhr-demo-input"
                          />
                          {errors.fullName && (
                            <div className="text-danger mt-1" style={{ fontSize: "11px" }}>
                              {errors.fullName}
                            </div>
                          )}
                        </div>

                        <div className="col-12 col-sm-6">
                          <label htmlFor="companyName" className="form-label rhr-demo-label">
                            Company Name<span className="text-danger">*</span>
                          </label>
                          <input
                            id="companyName"
                            type="text"
                            placeholder="Please enter your company name"
                            value={form.companyName}
                            onChange={(e) => handleChange("companyName", e.target.value)}
                            className="form-control rhr-demo-input"
                          />
                          {errors.companyName && (
                            <div className="text-danger mt-1" style={{ fontSize: "11px" }}>
                              {errors.companyName}
                            </div>
                          )}
                        </div>

                        <div className="col-12 col-sm-6">
                          <label htmlFor="workEmail" className="form-label rhr-demo-label">
                            Work Email<span className="text-danger">*</span>
                          </label>
                          <input
                            id="workEmail"
                            type="email"
                            placeholder="Please enter your work email"
                            value={form.workEmail}
                            onChange={(e) => handleChange("workEmail", e.target.value)}
                            className="form-control rhr-demo-input"
                          />
                          {errors.workEmail && (
                            <div className="text-danger mt-1" style={{ fontSize: "11px" }}>
                              {errors.workEmail}
                            </div>
                          )}
                        </div>

                        <div className="col-12 col-sm-6">
                          <label htmlFor="phoneNumber" className="form-label rhr-demo-label">
                            Phone Number<span className="text-danger">*</span>
                          </label>
                          <input
                            id="phoneNumber"
                            type="tel"
                            placeholder="Please enter your phone number"
                            value={form.phoneNumber}
                            onChange={(e) => handleChange("phoneNumber", e.target.value)}
                            className="form-control rhr-demo-input"
                          />
                          {errors.phoneNumber && (
                            <div className="text-danger mt-1" style={{ fontSize: "11px" }}>
                              {errors.phoneNumber}
                            </div>
                          )}
                        </div>

                        <div className="col-12">
                          <label htmlFor="employeeSize" className="form-label rhr-demo-label">
                            Employee Size<span className="text-danger">*</span>
                          </label>
                          <select
                            id="employeeSize"
                            value={form.employeeSize}
                            onChange={(e) => handleChange("employeeSize", e.target.value)}
                            className={`form-select rhr-demo-select ${
                              form.employeeSize ? "text-dark" : "text-secondary"
                            }`}
                          >
                            <option value="">Please select employee size</option>
                            {EMPLOYEE_SIZE_OPTIONS.map((size) => (
                              <option key={size} value={size} className="text-dark">
                                {size}
                              </option>
                            ))}
                          </select>
                          {errors.employeeSize && (
                            <div className="text-danger mt-1" style={{ fontSize: "11px" }}>
                              {errors.employeeSize}
                            </div>
                          )}
                        </div>

                        <div className="col-12 pt-1">
                          <button type="submit" className="btn w-100 rhr-demo-submit-btn">
                            Book a Free Demo
                          </button>
                        </div>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
