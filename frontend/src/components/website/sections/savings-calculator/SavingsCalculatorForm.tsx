
"use client";

import {
  useState,
  useEffect,
  useRef,
} from "react";

import Image from "next/image";

import {
  IndianRupee,
  Zap,
  Sun,
  BatteryCharging,
  ChevronDown,
  Check,
  TrendingUp,
} from "lucide-react";

import { getImagePath } from "@/utils/getImagePath";
import styles from "./SavingsCalculator.module.css";

type SolarType = "ongrid" | "hybrid";

const SOLAR_LIFE = 30;

// Internal pricing — not displayed to customers

const SOLAR_PRICES = {
  ongrid: {
    withoutSubsidy: 40000,
    withSubsidy: 65000,
  },
  hybrid: {
    withoutSubsidy: 70000,
    withSubsidy: 80000,
  },
};

const SOLAR_OPTIONS = [
  {
    value: "ongrid" as const,
    label: "On-Grid Solar",
    description: "Connected to electricity grid",
    icon: Sun,
  },
  {
    value: "hybrid" as const,
    label: "Hybrid Solar",
    description: "Includes 1 hour backup",
    icon: BatteryCharging,
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// ==========================================
// CALCULATION LOGIC
// ==========================================

function calculateSolarSavings(
  monthlyUnits: number,
  unitRate: number,
  solarType: SolarType,
  subsidy: boolean
) {
  const monthlyBill = monthlyUnits * unitRate;

  const recommendedKW = monthlyUnits / 4 / 30;

  const systemKW = Math.ceil(recommendedKW);

  const pricePerKW = subsidy
    ? SOLAR_PRICES[solarType].withSubsidy
    : SOLAR_PRICES[solarType].withoutSubsidy;

  const projectCost = systemKW * pricePerKW;

  const annualSavings = monthlyBill * 12;

  const roiYears =
    annualSavings > 0
      ? projectCost / annualSavings
      : 0;

  const freeElectricityYears =
    annualSavings > 0
      ? Math.max(0, SOLAR_LIFE - roiYears)
      : 0;

  const lifetimeSavings =
    annualSavings * SOLAR_LIFE - projectCost;

  const recoveryPercentage = Math.min(
    100,
    (roiYears / SOLAR_LIFE) * 100
  );

  return {
    monthlyBill,
    systemKW,
    projectCost,
    annualSavings,
    roiYears,
    freeElectricityYears,
    lifetimeSavings,
    recoveryPercentage,
  };
}

// ==========================================
// CALCULATOR COMPONENT
// ==========================================

export default function SavingsCalculatorForm() {
  const [monthlyUnits, setMonthlyUnits] =
    useState("");

  const [unitRate, setUnitRate] =
    useState("");

  const [solarType, setSolarType] =
    useState<SolarType>("ongrid");

  const [subsidy, setSubsidy] =
    useState(false);

  const [dropdownOpen, setDropdownOpen] =
    useState(false);

  const dropdownRef =
    useRef<HTMLDivElement>(null);

  const dropdownButtonRef =
    useRef<HTMLButtonElement>(null);

  // ========================================
  // CLOSE DROPDOWN ON OUTSIDE CLICK
  // ========================================

  useEffect(() => {
    function handleOutsideClick(
      event: PointerEvent
    ) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setDropdownOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (
        event.key === "Escape" &&
        dropdownOpen
      ) {
        setDropdownOpen(false);
        dropdownButtonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [dropdownOpen]);

  // ========================================
  // AUTOMATIC LIVE CALCULATION
  // ========================================

  const units = Number(monthlyUnits);
  const rate = Number(unitRate);

  const isValid =
    Number.isFinite(units) &&
    Number.isFinite(rate) &&
    Number.isFinite(units * rate * 360) &&
    units > 0 &&
    rate > 0;

  const result = calculateSolarSavings(
    isValid ? units : 0,
    isValid ? rate : 0,
    solarType,
    subsidy
  );

  const showResults = isValid;

  const selectedOption =
    SOLAR_OPTIONS.find(
      (option) => option.value === solarType
    ) ?? SOLAR_OPTIONS[0];

  const SelectedIcon = selectedOption.icon;

  const displayMoney = (amount: number) =>
    showResults
      ? formatCurrency(amount)
      : "₹ —";

  const displayYears = (years: number) =>
    showResults
      ? `${years.toFixed(2)} Years`
      : "— Years";

  return (
    <div className={styles.calculatorCard}>

      {/* Calculator Header */}

      <div className={styles.formHeader}>
        {/* <Image
          src={getImagePath(
            "/logos/pronto-icon.svg"
          )}
          alt="Pronto"
          width={60}
          height={60}
          className={styles.formLogo}
        /> */}

        <div>
          <h3>Calculate Your Solar Savings</h3>

          <p>
            Know your investment. Discover your
            future savings.
          </p>
        </div>
      </div>

      {/* Input Fields */}

      <div className={styles.formGrid}>

        {/* Monthly Electricity Units */}

        <div className={styles.field}>
          <label htmlFor="monthlyUnits">
            Monthly Electricity Units (kWh)
          </label>

          <div className={styles.inputWrapper}>
            <Zap size={18} />

            <input
              id="monthlyUnits"
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              placeholder="e.g. 300"
              value={monthlyUnits}
              onChange={(e) =>
                setMonthlyUnits(e.target.value)
              }
            />
          </div>
        </div>

        {/* Electricity Rate */}

        <div className={styles.field}>
          <label htmlFor="unitRate">
            Electricity Rate (₹/Unit)
          </label>

          <div className={styles.inputWrapper}>
            <IndianRupee size={18} />

            <input
              id="unitRate"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="any"
              placeholder="e.g. 10"
              value={unitRate}
              onChange={(e) =>
                setUnitRate(e.target.value)
              }
            />
          </div>
        </div>

        {/* Custom Solar Type Dropdown */}

        <div className={styles.field}>
          <label htmlFor="solarTypeButton">
            Solar System Type
          </label>

          <div
            ref={dropdownRef}
            className={styles.customDropdown}
          >
            <button
              id="solarTypeButton"
              ref={dropdownButtonRef}
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="solarTypeOptions"
              className={`${styles.dropdownTrigger} ${
                dropdownOpen
                  ? styles.dropdownActive
                  : ""
              }`}
              onClick={() =>
                setDropdownOpen(!dropdownOpen)
              }
            >
              <SelectedIcon
                size={18}
                className={styles.dropdownIcon}
              />

              <span
                className={styles.dropdownValue}
              >
                {selectedOption.label}
              </span>

              <ChevronDown
                size={16}
                className={`${styles.dropdownArrow} ${
                  dropdownOpen
                    ? styles.dropdownArrowOpen
                    : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                id="solarTypeOptions"
                className={styles.dropdownMenu}
                role="group"
                aria-label="Solar system options"
              >
                {SOLAR_OPTIONS.map((option) => {
                  const Icon = option.icon;

                  const isSelected =
                    solarType === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      className={`${styles.dropdownOption} ${
                        isSelected
                          ? styles.dropdownSelected
                          : ""
                      }`}
                      onClick={() => {
                        setSolarType(option.value);
                        setDropdownOpen(false);
                        dropdownButtonRef.current?.focus();
                      }}
                    >
                      <div
                        className={
                          styles.optionIcon
                        }
                      >
                        <Icon size={19} />
                      </div>

                      <div
                        className={
                          styles.optionContent
                        }
                      >
                        <strong>
                          {option.label}
                        </strong>

                        <small>
                          {option.description}
                        </small>
                      </div>

                      {isSelected && (
                        <Check
                          size={17}
                          className={
                            styles.optionCheck
                          }
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Government Subsidy */}

        <div className={styles.field}>
          <label id="subsidy-label">
            Government Subsidy
          </label>

          <div
            className={styles.subsidyToggle}
            role="group"
            aria-labelledby="subsidy-label"
          >
            <button
              type="button"
              aria-pressed={!subsidy}
              className={
                !subsidy
                  ? styles.activeToggle
                  : ""
              }
              onClick={() => setSubsidy(false)}
            >
              No
            </button>

            <button
              type="button"
              aria-pressed={subsidy}
              className={
                subsidy
                  ? styles.activeToggle
                  : ""
              }
              onClick={() => setSubsidy(true)}
            >
              Yes
            </button>
          </div>
        </div>
      </div>

      {/* Automatic Calculation Results */}

      <div aria-live="polite">

        {/* Monthly Bill & Solar Recommendation */}

        <div className={styles.primaryResults}>
          <div className={styles.primaryResult}>

            {/* Indian Rupee Icon */}

            {/* <IndianRupee size={26} /> */}

            <div>
              <span>Monthly Electricity Bill</span>

              <strong>
                {displayMoney(result.monthlyBill)}
              </strong>
            </div>
          </div>

          <div className={styles.primaryResult}>
            <Sun size={26} />

            <div>
              <span>Recommended Solar</span>

              <strong>
                {showResults
                  ? `${result.systemKW} kW`
                  : "— kW"}
              </strong>
            </div>
          </div>
        </div>

        {/* Compact Investment Results */}

        <div className={styles.resultGrid}>

          <div className={styles.resultCard}>
            <span>Estimated Project Cost</span>

            <strong>
              {displayMoney(result.projectCost)}
            </strong>
          </div>

          <div className={styles.resultCard}>
            <span>Annual Electricity Savings</span>

            <strong>
              {displayMoney(result.annualSavings)}
            </strong>
          </div>

          <div className={styles.resultCard}>
            <span>ROI / Payback Period</span>

            <strong>
              {displayYears(result.roiYears)}
            </strong>
          </div>

          <div className={styles.resultCard}>
            <span>Solar Panel Lifespan</span>

            <strong>{SOLAR_LIFE} Years</strong>
          </div>
        </div>

        {/* Lifetime Benefits */}

        <div className={styles.lifetimeSection}>
          <div className={styles.lifetimeHeading}>
            <TrendingUp size={17} />

            <h4>Your Long-Term Solar Benefits</h4>
          </div>

          <div className={styles.lifetimeGrid}>

            <div className={styles.lifetimeItem}>
              <div>
                <span>Saving Years After ROI</span>

                <strong>
                  {displayYears(
                    result.freeElectricityYears
                  )}
                </strong>
              </div>
            </div>

            <div className={styles.lifetimeItem}>
              <div>
                <span>30-Year Net Savings</span>

                <strong
                  className={
                    showResults &&
                    result.lifetimeSavings < 0
                      ? styles.negativeSavings
                      : ""
                  }
                >
                  {displayMoney(
                    result.lifetimeSavings
                  )}
                </strong>
              </div>
            </div>
          </div>

          {/* Investment Timeline */}

          <div className={styles.timeline}>
            <div className={styles.timelineHeader}>
              <span>Solar Investment Journey</span>

              <strong>30 Years</strong>
            </div>

            <div className={styles.timelineTrack}>
              <div
                className={styles.recoveryBar}
                style={{
                  width: showResults
                    ? `${result.recoveryPercentage}%`
                    : "0%",
                }}
              />

              <div
                className={styles.savingsBar}
                style={{
                  width: showResults
                    ? `${
                        100 -
                        result.recoveryPercentage
                      }%`
                    : "0%",
                }}
              />
            </div>

            <div className={styles.timelineLegend}>
              <span>
                <i className={styles.recoveryDot} />
                Investment Recovery
              </span>

              <span>
                <i className={styles.savingsDot} />
                Saving Years
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}

      <p className={styles.disclaimer}>
        * Estimated savings assume full electricity
        bill savings and constant tariffs. Actual
        savings may vary. Government subsidy
        deductions are not included.
      </p>
    </div>
  );
}
