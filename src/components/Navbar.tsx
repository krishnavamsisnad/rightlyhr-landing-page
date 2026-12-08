"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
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
    <header className="sticky-top w-100 rhr-navbar">
      <div className="container rhr-container py-3 px-3 px-sm-4 px-lg-5 d-flex align-items-center justify-content-between">
        <Link href="/" className="d-inline-flex align-items-center text-decoration-none" aria-label="RightlyHR Home">
          <Image
            src="/assets/logos/rightlyhr-logo-bordered.webp"
            alt="RIGHTLY HR"
            width={132}
            height={36}
            className="rhr-logo-img"
            priority
          />
        </Link>

        <div className="d-flex align-items-center gap-3 gap-sm-4">
          <a
            href="#book-demo"
            onClick={scrollToDemo}
            className="d-inline-flex align-items-center gap-2 rhr-contact-link"
          >
            <i className="bi bi-headset fs-6" aria-hidden="true" />
            <span>Contact Us</span>
          </a>

          <a
            href="#book-demo"
            onClick={scrollToDemo}
            className="d-inline-flex align-items-center justify-content-center rhr-cta-red-btn"
          >
            Get it Free
          </a>
        </div>
      </div>
    </header>
  );
}
