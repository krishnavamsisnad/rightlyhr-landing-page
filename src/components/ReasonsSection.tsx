"use client";

import { useState } from "react";
import Image from "next/image";

interface ReasonCard {
  id: string;
  title: string;
  subtitle: string;
  subtitleClass: string;
  description: string;
  imageSrc?: string;
  visualTag: string;
  visualCaption: string;
}

const REASONS: ReasonCard[] = [
  {
    id: "unified-platform",
    title: "One Unified Platform",
    subtitle: "10+ HR Modules",
    subtitleClass: "rhr-reason-subtitle-gradient-red",
    description:
      "Manage employee information, recruitment, attendance, performance and projects in one place.",
    visualTag: "10+ Modules",
    visualCaption: "Core HR • Payroll • Recruitment",
  },
  {
    id: "native-ai",
    title: "Native AI",
    subtitle: "Smarter HR Operations",
    subtitleClass: "rhr-reasons-accent-pink",
    description:
      "Automate repetitive tasks and use AI-powered capabilities to make HR processes more efficient.",
    visualTag: "AI Intelligence",
    visualCaption: "Smart Workflows & Automation",
  },
  {
    id: "real-time-insights",
    title: "Real-Time Insights",
    subtitle: "Better Workforce Decisions",
    subtitleClass: "rhr-reason-subtitle-gradient-plum",
    description:
      "Access workforce data, performance metrics and analytics to make informed decisions.",
    visualTag: "Live Analytics",
    visualCaption: "KPIs • Attrition • Attendance",
  },
  {
    id: "mobile-first",
    title: "Mobile First",
    subtitle: "HR Beyond the Office",
    subtitleClass: "rhr-reason-subtitle-gradient-red",
    description:
      "Give employees and managers access to attendance, requests, approvals and essential HR services on mobile.",
    visualTag: "iOS & Android",
    visualCaption: "Approvals & ESS On-The-Go",
  },
];

export default function ReasonsSection() {
  const [activeId, setActiveId] = useState<string>("native-ai");

  return (
    <section className="rhr-reasons-section w-100 py-5">
      {/* Ambient blurred section glow layers */}
      <div aria-hidden="true" className="rhr-reasons-bg-overlay" />
      <div aria-hidden="true" className="rhr-reasons-glow-left" />
      <div aria-hidden="true" className="rhr-reasons-glow-right" />

      <div className="container rhr-container rhr-reasons-content px-3 px-sm-3 px-lg-3 py-lg-3">
        {/* Section Header */}
        <div className="mx-auto text-center rhr-reasons-header">
          <h2 className="rhr-reasons-heading text-white mb-0">
            Four Reasons Businesses
            <span className="d-block rhr-reasons-accent-pink">
              Choose RightlyHR
            </span>
          </h2>
          <p className="mt-1 mb-0 small rhr-reasons-subtitle-muted">
            More than HR software. A connected platform designed to simplify HR operations,
            empower employees, and support business growth.
          </p>
        </div>

        {/* Responsive 4-Card Layout */}
        <div className="rhr-reasons-grid mt-4">
          {REASONS.map((reason) => {
            const isActive = activeId === reason.id;

            if (isActive) {
              return (
                <div
                  key={reason.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveId(reason.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(reason.id);
                    }
                  }}
                  aria-expanded={true}
                  className="rhr-reason-active-card"
                >
                  {/* Left Text Column */}
                  <div className="d-flex flex-column justify-content-between flex-grow-1 rhr-min-w-0">
                    <div>
                      <h3 className="h5 fw-bold text-white mb-1">{reason.title}</h3>
                      <p className="fw-semibold mb-0 rhr-reasons-accent-pink rhr-reason-active-subtitle">
                        {reason.subtitle}
                      </p>
                    </div>

                    <div className="rhr-reason-inner-active mt-4">
                      <p className="mb-0 rhr-reason-active-desc">
                        {reason.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Visual Frame */}
                  <div className="rhr-reason-visual-frame">
                    {reason.imageSrc ? (
                      <Image
                        src={reason.imageSrc}
                        alt={reason.title}
                        fill
                        className="rhr-reason-cover-img"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="position-absolute top-0 start-0 w-100 h-100 rhr-reason-visual-glow"
                        />
                        <div className="d-flex flex-column align-items-center text-center rhr-reason-visual-inner">
                          <div className="rhr-reason-ai-orb">
                            <Image
                              src="/assets/icons/ai-brain.webp"
                              alt={reason.title}
                              width={44}
                              height={44}
                              className="rhr-reason-ai-icon"
                            />
                          </div>
                          <span className="mt-3 rounded-pill px-3 py-1 fw-semibold rhr-reason-visual-tag">
                            {reason.visualTag}
                          </span>
                          <span className="mt-2 rhr-reason-visual-caption">
                            {reason.visualCaption}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={reason.id}
                type="button"
                onClick={() => setActiveId(reason.id)}
                aria-expanded={false}
                className="rhr-reason-normal-card"
              >
                <div className="d-flex align-items-start justify-content-between gap-3">
                  <div className="rhr-min-w-0">
                    <h3 className="rhr-reason-normal-title mb-1">{reason.title}</h3>
                    <p className={`fw-semibold mb-0 ${reason.subtitleClass} rhr-reason-normal-subtitle`}>
                      {reason.subtitle}
                    </p>
                  </div>

                  <span aria-hidden="true" className="rhr-reason-arrow-btn">
                    <i className="bi bi-arrow-right" />
                  </span>
                </div>

                <div className="rhr-reason-inner-normal mt-4">
                  <p className="rhr-reason-normal-desc">{reason.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
