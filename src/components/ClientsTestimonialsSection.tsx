"use client";

import { useState } from "react";
import Image from "next/image";

interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarSrc: string;
}

const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "anita-sharma",
    name: "Anita Sharma",
    role: "Chief People Officer – Vertex Digital Solutions",
    quote:
      "\"RightlyHR Performance Management Has Transformed The Way We Develop Our People. Goal Setting, Continuous Feedback, And Performance Reviews Are Now Part Of Our Everyday Culture Instead Of Isolated Annual Events. The Platform Has Improved Transparency, Accountability, And Employee Engagement Across The Organization.\"",
    avatarSrc: "/assets/clients/client-1.webp",
  },
  {
    id: "rohan-mehta",
    name: "Rohan Mehta",
    role: "VP Human Resources – FinEdge Technologies",
    quote:
      "\"Managing Attendance, Leave Approvals, And Employee Records Across Multiple Teams Used To Take Hours Every Week. RightlyHR Centralized Everything Into One Intuitive Platform, Giving Both Our Managers And Employees Instant Self-Service Visibility.\"",
    avatarSrc: "/assets/clients/client-2.webp",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    role: "Head of People Operations – CloudScale India",
    quote:
      "\"From Pre-Onboarding To Ongoing Workforce Analytics, RightlyHR Has Simplified Every Stage Of Our Employee Lifecycle. Our HR Team Spends Far Less Time On Manual Follow-Ups And More Time Building A Great Workplace.\"",
    avatarSrc: "/assets/clients/client-3.webp",
  },
];

export default function ClientsTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const prevItem = TESTIMONIALS[prevIndex];
  const activeItem = TESTIMONIALS[activeIndex];
  const nextItem = TESTIMONIALS[nextIndex];

  return (
    <section className="rhr-clients-section w-100">
      <div aria-hidden="true" className="rhr-clients-bg-overlay" />

      <div className="container rhr-container rhr-clients-content px-3 px-sm-4 px-lg-5">
        <div className="text-center mb-5">
          <h2 className="rhr-clients-heading mb-0">Hear It from Our Clients</h2>
        </div>

        <div className="rhr-clients-stage">
          {/* Left Side Card (Desktop) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(prevIndex)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(prevIndex);
              }
            }}
            aria-label={`View testimonial from ${prevItem.name}`}
            className="rhr-client-slide rhr-client-slide-side"
          >
            <div className="rhr-client-card rhr-client-card-side">
              <span aria-hidden="true" className="rhr-client-quote-mark rhr-client-quote-mark-side">
                &rdquo;
              </span>
              <p className="rhr-client-quote-side">{prevItem.quote}</p>
            </div>

            <div className="rhr-client-author">
              <Image
                src={prevItem.avatarSrc}
                alt={prevItem.name}
                width={60}
                height={60}
                className="rhr-client-avatar rhr-client-avatar-side"
              />
              <div className="rhr-client-name mt-2">{prevItem.name}</div>
              <div className="rhr-client-role">{prevItem.role}</div>
            </div>
          </div>

          {/* Center Active Card */}
          <div className="rhr-client-slide rhr-client-slide-active">
            <div className="rhr-client-card rhr-client-card-active">
              <span aria-hidden="true" className="rhr-client-quote-mark rhr-client-quote-mark-active">
                &rdquo;
              </span>
              <p className="rhr-client-quote-active">{activeItem.quote}</p>
            </div>

            <div className="rhr-client-author">
              <Image
                src={activeItem.avatarSrc}
                alt={activeItem.name}
                width={68}
                height={68}
                className="rhr-client-avatar"
              />
              <div className="rhr-client-name mt-2">{activeItem.name}</div>
              <div className="rhr-client-role">{activeItem.role}</div>
            </div>
          </div>

          {/* Right Side Card (Desktop) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(nextIndex)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(nextIndex);
              }
            }}
            aria-label={`View testimonial from ${nextItem.name}`}
            className="rhr-client-slide rhr-client-slide-side"
          >
            <div className="rhr-client-card rhr-client-card-side">
              <span aria-hidden="true" className="rhr-client-quote-mark rhr-client-quote-mark-side">
                &rdquo;
              </span>
              <p className="rhr-client-quote-side">{nextItem.quote}</p>
            </div>

            <div className="rhr-client-author">
              <Image
                src={nextItem.avatarSrc}
                alt={nextItem.name}
                width={60}
                height={60}
                className="rhr-client-avatar rhr-client-avatar-side"
              />
              <div className="rhr-client-name mt-2">{nextItem.name}</div>
              <div className="rhr-client-role">{nextItem.role}</div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Controls */}
        <div className="d-flex d-lg-none align-items-center justify-content-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            className="rhr-client-nav-btn"
            aria-label="Previous testimonial"
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>

          <div className="d-flex align-items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select testimonial from ${item.name}`}
                className={`rhr-client-dot ${idx === activeIndex ? "rhr-client-dot-active" : ""}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            className="rhr-client-nav-btn"
            aria-label="Next testimonial"
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
