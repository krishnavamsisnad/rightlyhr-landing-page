"use client";

interface RoleCardData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconClass: string;
  cardClass: string;
  headerClass: string;
  iconBadgeClass: string;
  bullets: string[];
}

const ROLE_CARDS: RoleCardData[] = [
  {
    id: "employees",
    title: "For Employees",
    subtitle: "Your Workday, Made Simpler.",
    description:
      "Everything employees need to manage their work life, without depending on HR for every small task.",
    iconClass: "bi-person",
    cardClass: "rhr-role-card-employees",
    headerClass: "rhr-role-header-blue",
    iconBadgeClass: "rhr-role-icon-blue",
    bullets: [
      "View and update personal information",
      "Apply for leave and track balances",
      "Access attendance records",
      "Manage onboarding activities",
      "Track assigned tasks and projects",
      "Stay updated with workplace information",
    ],
  },
  {
    id: "managers",
    title: "For Managers",
    subtitle: "Lead Teams with Better Visibility.",
    description:
      "Give managers the insights and tools to guide their teams, review progress, and take timely action.",
    iconClass: "bi-people",
    cardClass: "rhr-role-card-managers",
    headerClass: "rhr-role-header-plum",
    iconBadgeClass: "rhr-role-icon-plum",
    bullets: [
      "Monitor team attendance and availability",
      "Review and approve employee requests",
      "Track goals, KRAs and KPIs",
      "Monitor individual performance",
      "Assign and track project tasks",
      "Review team progress and reports",
    ],
  },
  {
    id: "hr-admin",
    title: "For HR & Admin",
    subtitle: "Take Control of Every HR Process.",
    description:
      "Manage employee information, HR workflows, approvals, and workforce activities from one centralized dashboard.",
    iconClass: "bi-briefcase",
    cardClass: "rhr-role-card-hr",
    headerClass: "rhr-role-header-blue",
    iconBadgeClass: "rhr-role-icon-blue",
    bullets: [
      "Manage the complete employee lifecycle",
      "Configure HR policies and workflows",
      "Manage employee records and documents",
      "Oversee attendance and time off",
      "Manage recruitment and onboarding",
      "Generate workforce reports and insights",
    ],
  },
];

export default function PlatformRolesSection() {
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
    <section className="rhr-roles-section w-100 py-5">
      <div aria-hidden="true" className="rhr-roles-bg-overlay" />
      <div className="container rhr-container rhr-roles-content px-3 px-sm-4 px-lg-5 py-lg-4">
        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Copy & CTA */}
          <div className="col-12 col-lg-5 text-center text-lg-start">
            <h2 className="rhr-roles-title mb-0">
              One Platform for
              <span className="d-block rhr-roles-title-accent">Every Role</span>
            </h2>

            <p className="rhr-roles-desc mt-3 mb-0 mx-auto mx-lg-0">
              Give employees, managers, and HR teams the tools they need to manage
              responsibilities, make informed decisions, and stay connected, all in one platform.
            </p>

            <div className="mt-4">
              <a href="#book-demo" onClick={scrollToDemo} className="rhr-roles-cta-btn">
                <span>Book a Demo</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 3 Role Cards Deck */}
          <div className="col-12 col-lg-7">
            <div className="rhr-roles-deck">
              {ROLE_CARDS.map((role) => (
                <article key={role.id} className={`rhr-role-card ${role.cardClass}`}>
                  <div className={`rhr-role-header ${role.headerClass}`}>
                    <span aria-hidden="true" className={`rhr-role-icon-badge ${role.iconBadgeClass}`}>
                      <i className={`bi ${role.iconClass}`} />
                    </span>
                    <h3 className="rhr-role-header-title">{role.title}</h3>
                  </div>

                  <div className="rhr-role-body">
                    <h4 className="rhr-role-subtitle">{role.subtitle}</h4>
                    <p className="rhr-role-copy">{role.description}</p>

                    <ul className="rhr-role-list">
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
