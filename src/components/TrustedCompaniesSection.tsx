import Image from "next/image";
import type { ReactNode } from "react";

interface CompanyLogo {
  id: string;
  name: string;
  imageSrc?: string;
  renderLogo: () => ReactNode;
}

const ROW_ONE_LOGOS: CompanyLogo[] = [
  {
    id: "probo",
    name: "probo.",
    renderLogo: () => (
      <span className="fs-3 fw-bold text-dark" style={{ letterSpacing: "-0.03em" }}>
        probo.
      </span>
    ),
  },
  {
    id: "lanco",
    name: "LANCO",
    renderLogo: () => (
      <span className="fs-3 fw-black fst-italic" style={{ color: "#e53935", letterSpacing: "0.04em", fontWeight: 900 }}>
        LANCO
      </span>
    ),
  },
  {
    id: "digitech",
    name: "DigiTech",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <span
          className="d-grid gap-1"
          style={{ gridTemplateColumns: "repeat(3, 5px)" }}
          aria-hidden="true"
        >
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#0ea5e9" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#38bdf8" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#0ea5e9" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#38bdf8" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#0284c7" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#38bdf8" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#0ea5e9" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#38bdf8" }} />
          <span className="rounded-1" style={{ width: "5px", height: "5px", backgroundColor: "#0ea5e9" }} />
        </span>
        <span className="fs-4 fw-bold" style={{ color: "#0ea5e9", letterSpacing: "-0.02em" }}>
          DigiTech
        </span>
      </div>
    ),
  },
  {
    id: "bharatagri",
    name: "BharatAgri",
    renderLogo: () => (
      <span className="fs-4 fw-bold" style={{ letterSpacing: "-0.02em" }}>
        <span style={{ color: "#15803d" }}>Bharat</span>
        <span style={{ color: "#eab308" }}>Agri</span>
      </span>
    ),
  },
  {
    id: "blusmart",
    name: "BluSmart",
    renderLogo: () => (
      <span className="fs-4 fw-bold" style={{ color: "#2563eb", letterSpacing: "-0.02em" }}>
        BluSmar<span style={{ color: "#22c55e" }}>t</span>
      </span>
    ),
  },
  {
    id: "fipola",
    name: "fipola",
    renderLogo: () => (
      <div className="lh-1 text-center">
        <span className="fs-5 fw-bold text-dark d-block">fipola</span>
        <span className="text-muted d-block" style={{ fontSize: "7px", letterSpacing: "0.08em" }}>
          RETAIL INDIA PVT LTD
        </span>
      </div>
    ),
  },
  {
    id: "beepkart",
    name: "BeepKart",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded fw-bold"
          style={{
            width: "22px",
            height: "22px",
            fontSize: "13px",
            backgroundColor: "rgba(99, 102, 241, 0.14)",
            color: "#4f46e5",
          }}
        >
          B
        </span>
        <span className="fw-semibold text-dark" style={{ fontSize: "16px" }}>
          BeepKart
        </span>
      </div>
    ),
  },
  {
    id: "ekam",
    name: "Ekam",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-1">
        <svg width="24" height="18" viewBox="0 0 28 20" fill="none" aria-hidden="true">
          <path d="M12 4L4 10L12 16" stroke="#115e59" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 4L14 10L22 16" stroke="#115e59" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="fs-4 fw-semibold" style={{ color: "#115e59", letterSpacing: "-0.02em" }}>
          Ekam
        </span>
      </div>
    ),
  },
  {
    id: "galanet",
    name: "Galanet",
    renderLogo: () => (
      <span className="fs-4 fw-semibold" style={{ letterSpacing: "-0.02em" }}>
        <span style={{ color: "#5cd61c" }}>Gala</span>
        <span className="text-secondary">net</span>
      </span>
    ),
  },
  {
    id: "alp-services",
    name: "ALP Services",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 22L13 6V22H5Z" fill="#06b6d4" />
          <path d="M15 10L23 24H15V10Z" fill="#f43f5e" />
        </svg>
        <span className="fw-bold text-secondary lh-1" style={{ fontSize: "10px" }}>
          ALP
          <span className="d-block fw-medium text-muted" style={{ fontSize: "8px" }}>
            Services
          </span>
        </span>
      </div>
    ),
  },
  {
    id: "good-glamm",
    name: "The Good Glamm Group",
    renderLogo: () => (
      <div className="text-center lh-1 text-dark" style={{ fontFamily: "Georgia, serif" }}>
        <span className="d-block fw-semibold text-uppercase" style={{ fontSize: "8px", letterSpacing: "0.1em" }}>
          The Good
        </span>
        <span className="d-block fw-bold" style={{ fontSize: "14px" }}>
          Glamm
        </span>
        <span className="d-block text-secondary text-uppercase" style={{ fontSize: "7px", letterSpacing: "0.2em" }}>
          Group
        </span>
      </div>
    ),
  },
  {
    id: "alle",
    name: "alle",
    renderLogo: () => (
      <span
        className="d-inline-flex align-items-center justify-content-center rounded px-3 fw-bold text-dark"
        style={{
          height: "28px",
          fontSize: "14px",
          background: "linear-gradient(135deg, #f8d7e8 0%, #fce7f3 50%, #e9d5ff 100%)",
        }}
      >
        alle
      </span>
    ),
  },
  {
    id: "yazzo",
    name: "YAZZO",
    renderLogo: () => (
      <span
        className="d-inline-flex align-items-center rounded px-2 py-1 fw-bold fst-italic"
        style={{
          fontSize: "12px",
          letterSpacing: "0.06em",
          backgroundColor: "#0a0a0a",
          color: "#d4f722",
          border: "2px solid #d4f722",
        }}
      >
        YAZZO
      </span>
    ),
  },
  {
    id: "eniac",
    name: "Eniac",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-1">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold fst-italic"
          style={{
            width: "24px",
            height: "24px",
            fontSize: "12px",
            background: "linear-gradient(45deg, #ea580c, #fb923c)",
          }}
        >
          e
        </span>
        <span className="fw-bold fst-italic" style={{ fontSize: "14px", color: "#ea580c" }}>
          niac
        </span>
      </div>
    ),
  },
  {
    id: "iquest",
    name: "iQUEST Solutions",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
        </svg>
        <div className="lh-1">
          <span className="d-block fw-bold" style={{ fontSize: "14px", color: "#1e293b" }}>
            iQUEST
          </span>
          <span className="d-block fw-bold" style={{ fontSize: "7px", letterSpacing: "0.18em", color: "#ea580c" }}>
            SOLUTIONS
          </span>
        </div>
      </div>
    ),
  },
];

const ROW_TWO_LOGOS: CompanyLogo[] = [
  {
    id: "taskbob",
    name: "taskbob",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
          style={{ width: "32px", height: "32px", backgroundColor: "#3b82f6" }}
        >
          <i className="bi bi-tag-fill" style={{ fontSize: "14px" }} aria-hidden="true" />
        </span>
        <div className="lh-1">
          <span className="d-block fw-semibold text-secondary" style={{ fontSize: "16px" }}>
            taskbob
          </span>
          <span className="d-block text-muted" style={{ fontSize: "7px" }}>
            Reliable Home Services
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "frontrow",
    name: "FRONTROW",
    renderLogo: () => (
      <div
        className="d-inline-flex align-items-center gap-2 px-3 py-2 text-white"
        style={{ backgroundColor: "#0a0a0a" }}
      >
        <span
          className="d-inline-flex align-items-center justify-content-center bg-white text-dark fw-bold rounded-circle"
          style={{ width: "16px", height: "16px", fontSize: "10px" }}
        >
          F
        </span>
        <span className="fw-semibold" style={{ fontSize: "11px", letterSpacing: "0.1em" }}>
          FRONTROW
        </span>
      </div>
    ),
  },
  {
    id: "wherehouse",
    name: "Wherehouse",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 4l7 7M20 4l-7 7M4 20l7-7M20 20l-7-7" stroke="#14b8a6" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#7c3aed" />
        </svg>
        <span className="fw-semibold text-secondary" style={{ fontSize: "15px" }}>
          Wherehouse
        </span>
      </div>
    ),
  },
  {
    id: "glance",
    name: "glance",
    renderLogo: () => (
      <span className="fs-4 fw-bold" style={{ color: "#f43f5e", letterSpacing: "-0.02em" }}>
        glance
      </span>
    ),
  },
  {
    id: "niro",
    name: "Niro",
    renderLogo: () => (
      <span className="fs-4 fw-bold" style={{ fontFamily: "Georgia, serif", color: "#ea580c" }}>
        Niro
      </span>
    ),
  },
  {
    id: "crickpe",
    name: "CRICKPE",
    renderLogo: () => (
      <span className="fw-bold" style={{ fontSize: "15px", letterSpacing: "0.04em", color: "#1d4ed8" }}>
        CRICKPE
      </span>
    ),
  },
  {
    id: "mypickup",
    name: "myPICKUP",
    renderLogo: () => (
      <div
        className="d-inline-flex align-items-center overflow-hidden rounded-1"
        style={{ border: "1px solid #cbd5e1", fontSize: "12px" }}
      >
        <span className="bg-white text-dark fw-semibold px-2 py-1">my</span>
        <span className="text-white fw-bold px-2 py-1" style={{ backgroundColor: "#1e40af" }}>
          PICKUP
        </span>
      </div>
    ),
  },
  {
    id: "pync",
    name: "Pync.",
    renderLogo: () => (
      <span className="fs-3 fw-bold text-dark" style={{ letterSpacing: "-0.03em" }}>
        Pync<span style={{ color: "#a855f7" }}>.</span>
      </span>
    ),
  },
  {
    id: "school-genie",
    name: "School genie",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" aria-hidden="true">
          <path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
        <span className="fw-bold" style={{ fontSize: "14px", color: "#1e40af" }}>
          School <span className="fw-semibold" style={{ color: "#0284c7" }}>genie</span>
        </span>
      </div>
    ),
  },
  {
    id: "vulcabras",
    name: "Vulcabras Azaleia",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-1 fw-bold"
          style={{
            width: "24px",
            height: "24px",
            fontSize: "10px",
            backgroundColor: "#1e3a8a",
            color: "#facc15",
          }}
        >
          VA
        </span>
        <span className="fw-semibold" style={{ fontSize: "12px", color: "#1e3a8a" }}>
          Vulcabras Azaleia
        </span>
      </div>
    ),
  },
  {
    id: "wood-n-punch",
    name: "Wood N Punch",
    renderLogo: () => (
      <span
        className="d-inline-flex align-items-center rounded-pill px-2 py-1 fw-bold text-white"
        style={{ fontSize: "10px", backgroundColor: "#dc2626" }}
      >
        WOOD N PUNCH
      </span>
    ),
  },
  {
    id: "ybrant",
    name: "Ybrant",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-1">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-3 text-white fw-bold"
          style={{
            width: "24px",
            height: "24px",
            fontSize: "10px",
            background: "linear-gradient(45deg, #10b981, #3b82f6, #f59e0b)",
          }}
        >
          Y
        </span>
        <span className="fw-bold text-secondary" style={{ fontSize: "12px" }}>
          Ybrant
        </span>
      </div>
    ),
  },
  {
    id: "claim",
    name: "CLAIM",
    renderLogo: () => (
      <span className="fw-bold text-secondary" style={{ fontSize: "16px", letterSpacing: "0.14em" }}>
        CL<span style={{ color: "#f59e0b" }}>A</span>IM
      </span>
    ),
  },
  {
    id: "siri-solutions",
    name: "Siri Info Solutions",
    renderLogo: () => (
      <div className="d-inline-flex align-items-center gap-2">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-circle fw-bold"
          style={{
            width: "20px",
            height: "20px",
            fontSize: "10px",
            border: "2px solid #fb923c",
            color: "#ea580c",
          }}
        >
          S
        </span>
        <span className="fw-semibold text-secondary" style={{ fontSize: "12px" }}>
          Siri Solutions
        </span>
      </div>
    ),
  },
];

function LogoBadge({ item }: { item: CompanyLogo }) {
  return (
    <div
      className="rhr-logo-badge d-flex align-items-center justify-content-center"
      title={item.name}
    >
      {item.imageSrc ? (
        <Image
          src={item.imageSrc}
          alt={item.name}
          width={120}
          height={36}
          style={{ height: "32px", width: "auto", objectFit: "contain" }}
        />
      ) : (
        item.renderLogo()
      )}
    </div>
  );
}

function MarqueeRow({
  logos,
  direction,
}: {
  logos: CompanyLogo[];
  direction: "left" | "right";
}) {
  const animClass = direction === "left" ? "rhr-marquee-left" : "rhr-marquee-right";

  return (
    <div className="rhr-marquee-track">
      <div className={`rhr-marquee-inner ${animClass}`}>
        {logos.map((logo) => (
          <LogoBadge key={`a-${logo.id}`} item={logo} />
        ))}
        {logos.map((logo) => (
          <LogoBadge key={`b-${logo.id}`} item={logo} />
        ))}
      </div>
    </div>
  );
}

export default function TrustedCompaniesSection() {
  return (
    <section aria-label="Trusted by 100+ Companies" className="rhr-trusted-section w-100 py-4 py-sm-5">
      <div className="container rhr-container px-3 px-sm-4 px-lg-5 text-center">
        <div className="rhr-trusted-heading-wrap">
          <h2 className="rhr-trusted-heading mb-0">
            Trusted by 100+ Companies
          </h2>
        </div>
      </div>

      <div className="rhr-marquee-wrap mt-4 d-flex flex-column gap-3">
        <div aria-hidden="true" className="rhr-marquee-fade-left" />
        <div aria-hidden="true" className="rhr-marquee-fade-right" />

        <MarqueeRow logos={ROW_ONE_LOGOS} direction="left" />
        <MarqueeRow logos={ROW_TWO_LOGOS} direction="right" />
      </div>
    </section>
  );
}
