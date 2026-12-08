"use client";

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Terms & Conditions", href: "#terms-conditions" },
  { label: "Cookie Policy", href: "#cookie-policy" },
  { label: "DPA", href: "#dpa" },
  { label: "SLA", href: "#sla" },
  { label: "Cancellation & Refund Policy", href: "#cancellation-refund" },
];

export default function FooterSection() {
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
    <footer className="rhr-footer-section">
      <div className="container rhr-container rhr-footer-content px-3 px-sm-4 px-lg-5">
        {/* Bottom CTA Block */}
        <div className="py-5 text-center">
          <div className="py-3 py-sm-4">
            <h2 className="fw-bold mb-0 text-white rhr-footer-title">
              It&apos;s Time to Rethink
              <span className="d-block mt-1 rhr-footer-title-accent">
                Your HR Operations.
              </span>
            </h2>

            <p className="mx-auto mt-3 mb-0 small rhr-footer-desc">
              Discover how RightlyHR brings employee management, intelligent automation and
              performance tracking together to create a more connected workplace.
            </p>

            <div className="mt-4 pt-1">
              <a href="#book-demo" onClick={scrollToDemo} className="rhr-footer-cta-btn">
                <span>Book a Free Demo</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="rhr-footer-divider" />

        {/* Copyright & Legal Links */}
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 py-4 rhr-footer-bottom">
          <p className="mb-0 text-center text-md-start">
            © 2026 SNAD Developers India Pvt Ltd. All rights reserved.
          </p>

          <nav aria-label="Legal links" className="d-flex flex-wrap align-items-center justify-content-center">
            {LEGAL_LINKS.map((link, idx) => (
              <span key={link.label} className="d-inline-flex align-items-center">
                {idx > 0 && <span className="mx-2 rhr-footer-separator">|</span>}
                <a href={link.href} className="rhr-footer-legal-link">
                  {link.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
