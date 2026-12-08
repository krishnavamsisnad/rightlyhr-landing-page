"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const PRIMARY_FAQS: FAQItem[] = [
  {
    question: "What HR functions can I manage with RightlyHR?",
    answer:
      "RightlyHR brings Core HR, Recruitment, Performance Management, Project Management, Employee Self Service and other essential workforce functions together in one platform.",
  },
  {
    question: "Can RightlyHR adapt to our company's HR processes?",
    answer:
      "Yes. RightlyHR is flexible and configurable, allowing organizations to structure onboarding, leave policies, approvals, review cycles, and role-based workflows to match their business requirements.",
  },
  {
    question: "Does RightlyHR support employee self-service?",
    answer:
      "Yes. RightlyHR provides Employee Self Service capabilities that allow employees to access and manage their information, leave requests, attendance records, documents, and approvals independently.",
  },
];

const EXTRA_FAQS: FAQItem[] = [
  {
    question: "Can RightlyHR provide a single source of truth for employee information?",
    answer:
      "Yes. RightlyHR provides a centralized Employee Info module where organizations maintain employee records in one place with role and permission based access.",
  },
  {
    question: "Can RightlyHR manage the employee lifecycle from Pre Onboarding to Onboarding?",
    answer:
      "Yes. RightlyHR supports Pre Onboarding and Onboarding, enabling HR teams to collect documents, assign onboarding tasks, and streamline every step before and during joining.",
  },
  {
    question: "Can managers and HR track employee absences and workforce availability?",
    answer:
      "Yes. RightlyHR provides real-time visibility into attendance, leave balances, approvals, and team availability through unified dashboards and reports.",
  },
];

function WorkforceBannerIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 220"
      fill="none"
      className="rhr-workforce-cta-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Soft organic backdrop blob */}
      <path
        d="M80 198C52 162 56 96 104 54C152 12 230 10 278 48C326 86 336 164 294 202H80Z"
        fill="#FFFFFF"
        fillOpacity="0.1"
      />
      <ellipse
        cx="195"
        cy="128"
        rx="116"
        ry="78"
        stroke="#FFFFFF"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        strokeDasharray="4 5"
      />

      {/* Floating candidate profile cards */}
      <rect x="148" y="42" width="54" height="68" rx="4" fill="#FFFFFF" fillOpacity="0.96" />
      <rect x="163" y="50" width="24" height="24" rx="12" fill="#E2E8F0" />
      <circle cx="175" cy="59" r="5" fill="#1E293B" />
      <path d="M167 71C167 67 170.5 65 175 65C179.5 65 183 67 183 71" fill="#1E293B" />
      <rect x="158" y="81" width="34" height="4" rx="2" fill="#CBD5E1" />
      <rect x="162" y="89" width="26" height="4" rx="2" fill="#E2E8F0" />
      <rect x="160" y="98" width="30" height="4" rx="2" fill="#F59E0B" fillOpacity="0.8" />

      <rect x="186" y="72" width="54" height="68" rx="4" fill="#FFFFFF" fillOpacity="0.82" />
      <rect x="201" y="80" width="24" height="24" rx="12" fill="#E2E8F0" />
      <rect x="196" y="111" width="34" height="4" rx="2" fill="#CBD5E1" />
      <rect x="200" y="119" width="26" height="4" rx="2" fill="#E2E8F0" />

      <rect x="218" y="102" width="56" height="72" rx="4" fill="#FFFFFF" fillOpacity="0.98" />
      <rect x="234" y="111" width="24" height="24" rx="12" fill="#E2E8F0" />
      <circle cx="246" cy="120" r="5" fill="#334155" />
      <path d="M238 132C238 128 241.5 126 246 126C250.5 126 254 128 254 132" fill="#334155" />
      <rect x="228" y="143" width="36" height="4" rx="2" fill="#CBD5E1" />
      <rect x="232" y="151" width="28" height="4" rx="2" fill="#E2E8F0" />
      <rect x="230" y="160" width="32" height="4" rx="2" fill="#F59E0B" />

      {/* Large white HR lettering */}
      <text
        x="48"
        y="214"
        fill="#FFFFFF"
        fontSize="82"
        fontWeight="800"
        fontFamily="Poppins, sans-serif"
        letterSpacing="-3"
      >
        HR
      </text>

      {/* Folder prop */}
      <rect x="180" y="191" width="30" height="24" rx="3" fill="#D9B99B" />
      <path d="M180 194H194L197 190H210V195H180V194Z" fill="#C49E7B" />

      {/* Woman at desk on left */}
      <circle cx="122" cy="147" r="6" fill="#F4C7A1" />
      <path d="M116 146C116 141 120 139 124 140C127 141 128 145 127 151H116V146Z" fill="#0F172A" />
      <path d="M115 154H129L131 180H114L115 154Z" fill="#1E3A8A" />
      <path d="M117 180H128L127 210H122L121 190L119 210H115L117 180Z" fill="#0F172A" />
      <rect x="130" y="176" width="24" height="3" rx="1.5" fill="#CBD5E1" />
      <rect x="140" y="179" width="3" height="36" fill="#94A3B8" />
      <path d="M134 166H147L149 176H136L134 166Z" fill="#60A5FA" />

      {/* Man holding magnifying glass on right */}
      <circle cx="290" cy="138" r="6" fill="#F4C7A1" />
      <path d="M284 137C284 132 289 130 294 132C296 133 297 136 296 139H284V137Z" fill="#0F172A" />
      <path d="M282 145H298L300 176H280L282 145Z" fill="#FFFFFF" />
      <path d="M282 176H298L296 213H291L290 190L288 213H283L282 176Z" fill="#0F172A" />
      <circle cx="244" cy="146" r="21" stroke="#1E3A8A" strokeWidth="5" fill="#93C5FD" fillOpacity="0.22" />
      <line x1="259" y1="161" x2="288" y2="188" stroke="#1E3A8A" strokeWidth="6" strokeLinecap="round" />

      {/* Floating UI icon badges */}
      <rect x="104" y="64" width="18" height="16" rx="3" fill="#3B82F6" />
      <path d="M107 69L113 73L119 69" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

      <rect x="74" y="100" width="16" height="16" rx="3" fill="#FFFFFF" fillOpacity="0.2" />
      <circle cx="82" cy="107" r="4" stroke="#FFFFFF" strokeWidth="1.5" />

      <rect x="304" y="106" width="18" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M308 115L311 118L318 111" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="266" y="42" width="18" height="18" rx="4" fill="#1E3A8A" />
      <circle cx="275" cy="51" r="4" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? [...PRIMARY_FAQS, ...EXTRA_FAQS] : PRIMARY_FAQS;

  const scrollToDemo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("book-demo");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = target.querySelector("input");
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  return (
    <section className="rhr-faq-section w-100">
      <div className="container rhr-container px-3 px-sm-4 px-lg-5">
        {/* Top FAQ Two-Column Grid */}
        <div className="row align-items-start g-4 g-lg-5">
          {/* Left Column */}
          <div className="col-12 col-lg-5 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start align-self-center">
            <h2 className="rhr-faq-title mb-3">
              <span className="rhr-faq-title-line1 justify-content-center justify-content-lg-start">
                <span>Got Questions about</span>
                <svg
                  className="rhr-faq-sparkle"
                  width="26"
                  height="26"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M15.5 2C15.5 7.79898 20.201 12.5 26 12.5C20.201 12.5 15.5 17.201 15.5 23C15.5 17.201 10.799 12.5 5 12.5C10.799 12.5 15.5 7.79898 15.5 2Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="5" cy="6" r="1.5" fill="currentColor" />
                  <circle cx="22" cy="4" r="1.2" fill="currentColor" />
                </svg>
              </span>
              <span className="rhr-faq-title-brand">RightlyHR?</span>
            </h2>

            <p className="rhr-faq-subtitle mb-0 mb-lg-4">
              Explore answers to common questions about RightlyHR, its features, and how it can
              support your organization&apos;s HR operations.
            </p>

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rhr-faq-view-more-btn d-none d-lg-inline-flex"
            >
              <span>{showAll ? "View Less" : "View More"}</span>
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
          </div>

          {/* Right Column */}
          <div className="col-12 col-lg-7">
            <p className="rhr-faq-right-intro mb-3 d-none d-lg-block">
              Here are some things you might want to know before getting started.
            </p>

            <div className="d-flex flex-column">
              {visibleFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rhr-faq-item ${isOpen ? "rhr-faq-item-open" : ""}`}
                    onMouseEnter={() => {
                      if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                        setOpenIndex(idx);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className="rhr-faq-item-btn"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="rhr-faq-question">{faq.question}</span>
                      <span
                        className={`rhr-faq-plus-icon ${isOpen ? "rhr-faq-plus-icon-open" : ""}`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={`rhr-faq-answer-collapse ${
                        isOpen ? "rhr-faq-answer-collapse-open" : ""
                      }`}
                    >
                      <div className="rhr-faq-answer-inner">
                        <p className="rhr-faq-answer-text">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="d-flex d-lg-none justify-content-center mt-4">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="rhr-faq-view-more-btn"
              >
                <span>{showAll ? "View Less" : "View More"}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Workforce CTA Banner */}
        <div className="mt-5">
          <div className="rhr-workforce-cta-card">
            <div className="rhr-workforce-cta-copy text-center text-md-start">
              <h2 className="rhr-workforce-cta-title mb-2">
                Your Entire Workforce, Managed in One Place.
              </h2>
              <p className="rhr-workforce-cta-desc mb-4 mx-auto mx-md-0">
                From employee onboarding and attendance to performance and approvals, manage
                everyday HR activities through one connected platform built around your business.
              </p>
              <a
                href="#book-demo"
                onClick={scrollToDemo}
                className="rhr-workforce-cta-btn"
              >
                <span>Explore RightlyHR</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="rhr-workforce-cta-art">
              <WorkforceBannerIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
