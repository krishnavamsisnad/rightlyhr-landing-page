"use client";

import { useState } from "react";
import Image from "next/image";

type PlanId = "starter" | "growth" | "business" | "enterprise";
type SupportId = "standard" | "priority" | "dedicated";
type BillingCycle = "monthly" | "quarterly" | "yearly";

interface PlanOption {
  id: PlanId;
  name: string;
  priceLabel: string;
  unitLabel?: string;
  iconSrc: string;
  basePrice: number | null;
  includedUsers: number;
  extraUserRate: number;
  includedStorage: number;
  extraStorageRate: number;
}

interface SupportOption {
  id: SupportId;
  label: string;
  shortLabel: string;
  price: number;
}

const PLANS: PlanOption[] = [
  {
    id: "starter",
    name: "Starter",
    priceLabel: "₹1,800",
    unitLabel: "/mo",
    iconSrc: "/assets/icons/box.png",
    basePrice: 1800,
    includedUsers: 10,
    extraUserRate: 220,
    includedStorage: 25,
    extraStorageRate: 10,
  },
  {
    id: "growth",
    name: "Growth",
    priceLabel: "₹4600",
    unitLabel: "/mo",
    iconSrc: "/assets/icons/chart-no-axes-combined.png",
    basePrice: 4600,
    includedUsers: 20,
    extraUserRate: 285.23,
    includedStorage: 50,
    extraStorageRate: 9.51,
  },
  {
    id: "business",
    name: "Business",
    priceLabel: "₹9400",
    unitLabel: "/mo",
    iconSrc: "/assets/icons/buliding.png",
    basePrice: 9400,
    includedUsers: 50,
    extraUserRate: 250,
    includedStorage: 150,
    extraStorageRate: 8.5,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceLabel: "Custom",
    iconSrc: "/assets/icons/gem.png",
    basePrice: null,
    includedUsers: 200,
    extraUserRate: 0,
    includedStorage: 500,
    extraStorageRate: 0,
  },
];

const SUPPORT_OPTIONS: SupportOption[] = [
  {
    id: "standard",
    label: "Standard support (Included)",
    shortLabel: "Standard support",
    price: 0,
  },
  {
    id: "priority",
    label: "Priority support (+₹1800/month)",
    shortLabel: "Priority support",
    price: 1800,
  },
  {
    id: "dedicated",
    label: "Dedicated support (+₹4600/month)",
    shortLabel: "Dedicated support",
    price: 4600,
  },
];

const BILLING_DISCOUNT: Record<BillingCycle, number> = {
  monthly: 0,
  quarterly: 0.1,
  yearly: 0.2,
};

function formatInr(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}

export default function PricingCalculatorSection() {
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>("growth");
  const [teamMembers, setTeamMembers] = useState<number>(25);
  const [storageGb, setStorageGb] = useState<number>(100);
  const [supportId, setSupportId] = useState<SupportId>("priority");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("yearly");

  const activePlan = PLANS.find((p) => p.id === selectedPlanId) ?? PLANS[1];
  const activeSupport = SUPPORT_OPTIONS.find((s) => s.id === supportId) ?? SUPPORT_OPTIONS[1];
  const discountRate = BILLING_DISCOUNT[billingCycle];

  const isCustomPlan = activePlan.basePrice === null;
  const basePrice = activePlan.basePrice ?? 0;

  const extraUsers = isCustomPlan ? 0 : Math.max(0, teamMembers - activePlan.includedUsers);
  const extraUsersCost = extraUsers * activePlan.extraUserRate;

  const extraStorage = isCustomPlan ? 0 : Math.max(0, storageGb - activePlan.includedStorage);
  const extraStorageCost = extraStorage * activePlan.extraStorageRate;

  const monthlySubtotal = basePrice + extraUsersCost + extraStorageCost + activeSupport.price;
  const discountedMonthly = monthlySubtotal * (1 - discountRate);
  const annualTotal = discountedMonthly * 12;
  const annualSavings = monthlySubtotal * 12 - annualTotal;

  const teamProgressPct = ((teamMembers - 1) / (200 - 1)) * 100;
  const storageProgressPct = ((storageGb - 10) / (500 - 10)) * 100;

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
    <section className="rhr-pricing-section w-100" id="pricing">
      <div className="container rhr-container px-3 px-sm-4 px-lg-5">
        {/* Heading */}
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="rhr-pricing-heading mb-2">
            Find the <span className="rhr-pricing-heading-accent">Right Plan</span> for Your{" "}
            <span className="rhr-pricing-heading-accent">Team</span>
          </h2>
          <p className="rhr-pricing-subtitle mb-0">
            Customize your plan and get an instant estimate for your business.
          </p>
        </div>

        {/* Calculator Two-Column Layout */}
        <div className="row g-4 align-items-stretch">
          {/* Left Controls Card */}
          <div className="col-12 col-lg-7">
            <div className="rhr-pricing-panel d-flex flex-column justify-content-between gap-4">
              {/* Select your plan */}
              <div>
                <div className="rhr-pricing-field-label mb-2">Select your plan</div>
                <div className="row g-2 g-sm-3">
                  {PLANS.map((plan) => {
                    const isSelected = plan.id === selectedPlanId;
                    return (
                      <div key={plan.id} className="col-6 col-sm-3">
                        <button
                          type="button"
                          onClick={() => setSelectedPlanId(plan.id)}
                          aria-pressed={isSelected}
                          className={`rhr-plan-card ${isSelected ? "rhr-plan-card-active" : ""}`}
                        >
                          {isSelected && (
                            <span aria-hidden="true" className="rhr-plan-check-badge">
                              <i className="bi bi-check-lg" />
                            </span>
                          )}

                          <span aria-hidden="true" className="rhr-plan-icon-box mb-3">
                            <Image
                              src={plan.iconSrc}
                              alt=""
                              width={16}
                              height={16}
                              className="rhr-plan-icon-img"
                            />
                          </span>

                          <div className="rhr-plan-name">{plan.name}</div>
                          <div className="rhr-plan-price mt-1">
                            {plan.priceLabel}
                            {plan.unitLabel && (
                              <span className="rhr-plan-unit">{plan.unitLabel}</span>
                            )}
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Number of team members slider */}
              <div>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <label htmlFor="teamMembersRange" className="rhr-pricing-field-label mb-0">
                    Number of team members
                  </label>
                  <span className="rhr-pricing-value-badge">{teamMembers}</span>
                </div>

                <div className="rhr-slider-wrap">
                  <progress
                    value={teamProgressPct}
                    max={100}
                    aria-hidden="true"
                    className="rhr-slider-progress"
                  />
                  <input
                    id="teamMembersRange"
                    type="range"
                    min={1}
                    max={200}
                    step={1}
                    value={teamMembers}
                    onChange={(e) => setTeamMembers(Number(e.target.value))}
                    className="rhr-range-input"
                  />
                </div>

                <div className="d-flex justify-content-between rhr-slider-ticks mt-1">
                  <span>1</span>
                  <span>50</span>
                  <span>100</span>
                  <span>200</span>
                </div>
              </div>

              {/* Storage requirement slider */}
              <div>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <label htmlFor="storageRange" className="rhr-pricing-field-label mb-0">
                    Storage requirement
                  </label>
                  <span className="rhr-pricing-value-badge">{storageGb} GB</span>
                </div>

                <div className="rhr-slider-wrap">
                  <progress
                    value={storageProgressPct}
                    max={100}
                    aria-hidden="true"
                    className="rhr-slider-progress"
                  />
                  <input
                    id="storageRange"
                    type="range"
                    min={10}
                    max={500}
                    step={5}
                    value={storageGb}
                    onChange={(e) => setStorageGb(Number(e.target.value))}
                    className="rhr-range-input"
                  />
                </div>

                <div className="d-flex justify-content-between rhr-slider-ticks mt-1">
                  <span>10 GB</span>
                  <span>250 GB</span>
                  <span>500 GB</span>
                </div>
              </div>

              {/* Support level */}
              <div>
                <div className="rhr-pricing-field-label mb-2">Support level</div>
                <div className="d-flex flex-column gap-2">
                  {SUPPORT_OPTIONS.map((option) => (
                    <label key={option.id} className="rhr-support-option">
                      <input
                        type="radio"
                        name="supportLevel"
                        value={option.id}
                        checked={supportId === option.id}
                        onChange={() => setSupportId(option.id)}
                        className="rhr-support-radio"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Billing cycle */}
              <div>
                <div className="rhr-pricing-field-label mb-2">Billing cycle</div>
                <div className="rhr-billing-track" role="tablist" aria-label="Billing cycle">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === "monthly"}
                    onClick={() => setBillingCycle("monthly")}
                    className={`rhr-billing-tab ${
                      billingCycle === "monthly" ? "rhr-billing-tab-active" : ""
                    }`}
                  >
                    <span>Monthly</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === "quarterly"}
                    onClick={() => setBillingCycle("quarterly")}
                    className={`rhr-billing-tab ${
                      billingCycle === "quarterly" ? "rhr-billing-tab-active" : ""
                    }`}
                  >
                    <span>Quarterly</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === "yearly"}
                    onClick={() => setBillingCycle("yearly")}
                    className={`rhr-billing-tab ${
                      billingCycle === "yearly" ? "rhr-billing-tab-active" : ""
                    }`}
                  >
                    <span>Yearly</span>
                    <span className="rhr-billing-save-pill">Save 20%</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Estimate Summary Card */}
          <div className="col-12 col-lg-5">
            <div className="rhr-pricing-panel d-flex flex-column justify-content-between gap-3">
              {/* Top Estimate Box */}
              <div className="rhr-estimate-box">
                <div className="rhr-estimate-label">Estimated Price</div>

                {isCustomPlan ? (
                  <>
                    <div className="rhr-estimate-amount mt-2">Custom</div>
                    <div className="rhr-estimate-annual mt-2">
                      Tailored for {teamMembers}+ members &amp; {storageGb} GB storage
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mt-2 d-flex align-items-baseline gap-2 flex-wrap">
                      <span className="rhr-estimate-amount">
                        {formatInr(discountedMonthly)}
                      </span>
                      <span className="rhr-estimate-unit">/month</span>
                    </div>
                    <div className="rhr-estimate-annual mt-2">
                      Estimated annual billing: {formatInr(annualTotal)}
                    </div>
                  </>
                )}
              </div>

              {/* Cost Breakdown */}
              <div className="rhr-breakdown-box">
                <div className="rhr-breakdown-row">
                  <span>{activePlan.name} Plan (base)</span>
                  <span className="rhr-breakdown-price">
                    {isCustomPlan ? "Custom" : formatInr(basePrice)}
                  </span>
                </div>

                {!isCustomPlan && (
                  <>
                    <div className="rhr-breakdown-row">
                      <span>
                        Additional users ({extraUsers} &times; {formatInr(activePlan.extraUserRate)})
                      </span>
                      <span className="rhr-breakdown-price">{formatInr(extraUsersCost)}</span>
                    </div>

                    <div className="rhr-breakdown-row">
                      <span>
                        Additional storage ({extraStorage} GB &times;{" "}
                        {formatInr(activePlan.extraStorageRate)})
                      </span>
                      <span className="rhr-breakdown-price">{formatInr(extraStorageCost)}</span>
                    </div>
                  </>
                )}

                <div className="rhr-breakdown-row">
                  <span>{activeSupport.shortLabel}</span>
                  <span className="rhr-breakdown-price">
                    {activeSupport.price === 0 ? "Included" : formatInr(activeSupport.price)}
                  </span>
                </div>
              </div>

              {/* Discount Applied Banner */}
              {!isCustomPlan && discountRate > 0 && (
                <div className="rhr-discount-banner">
                  <span aria-hidden="true" className="rhr-discount-icon-wrap">
                    <i className="bi bi-shield-check" />
                  </span>
                  <div>
                    <div className="rhr-discount-title">
                      {Math.round(discountRate * 100)}%{" "}
                      {billingCycle === "yearly" ? "annual" : "quarterly"} discount applied
                    </div>
                    <div className="rhr-discount-sub">
                      You&apos;re saving {formatInr(annualSavings)} per year
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="d-flex flex-column gap-2 mt-1">
                <a
                  href="#book-demo"
                  onClick={scrollToDemo}
                  className="rhr-pricing-primary-btn"
                >
                  Continue with This Plan
                </a>

                <a
                  href="#book-demo"
                  onClick={scrollToDemo}
                  className="rhr-pricing-outline-btn"
                >
                  Request a Custom Quote
                </a>
              </div>

              <p className="rhr-pricing-disclaimer text-center mb-0">
                This is an estimated price. Final pricing may vary based on your specific
                requirements. Contact our sales team for a precise quote.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
