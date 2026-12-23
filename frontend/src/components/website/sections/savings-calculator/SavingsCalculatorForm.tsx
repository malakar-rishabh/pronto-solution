
"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

import {
  IndianRupee,
  Layers,
  MapPin,
  Building2,
  Sun,
  BatteryCharging,
  Settings,
  House,
  Factory,
  HandCoins,
  ChartNoAxesCombined,
  ArrowRight,
} from "lucide-react";

import CustomSelect from "@/components/ui/CustomSelect";
import { getImagePath } from "@/utils/getImagePath";

import styles from "./SavingsCalculator.module.css";

const solutionOptions = [
  {
    label: "Solar + Battery",
    value: "solar-battery",
    icon: Layers,
  },
  {
    label: "Solar Solutions",
    value: "solar",
    icon: Sun,
  },
  {
    label: "Battery Storage",
    value: "battery",
    icon: BatteryCharging,
  },
  {
    label: "Power Optimization",
    value: "optimization",
    icon: Settings,
  },
];

const locationOptions = [
  { label: "Madhya Pradesh", value: "mp" },
  { label: "Maharashtra", value: "maharashtra" },
  { label: "Gujarat", value: "gujarat" },
  { label: "Rajasthan", value: "rajasthan" },
  { label: "Uttar Pradesh", value: "up" },
  { label: "Delhi", value: "delhi" },
  { label: "Other", value: "other" },
];

const facilityOptions = [
  {
    label: "Residential",
    value: "residential",
    icon: House,
  },
  {
    label: "Commercial",
    value: "commercial",
    icon: Building2,
  },
  {
    label: "Industrial",
    value: "industrial",
    icon: Factory,
  },
  {
    label: "Commercial / Industrial",
    value: "commercial-industrial",
    icon: Factory,
  },
];

// Illustrative savings rates.
// Replace these with your verified business calculation.
const savingsRates: Record<string, number> = {
  "solar-battery": 0.60,
  solar: 0.45,
  battery: 0.20,
  optimization: 0.15,
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function SavingsCalculatorForm() {
  const [monthlyCost, setMonthlyCost] = useState("5000");
  const [solution, setSolution] = useState("solar");
  const [location, setLocation] = useState("mp");
  const [facility, setFacility] = useState("commercial");
  const [monthlySavings, setMonthlySavings] = useState(2250);

  const calculateSavings = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cost = Number(monthlyCost);

    if (!Number.isFinite(cost) || cost < 0) return;

    const rate = savingsRates[solution] ?? 0;

    setMonthlySavings(Math.round(cost * rate));
  };

  return (
    <div className={styles.calculatorCard}>
      <div className={styles.cardHeader}>
        <Image
          src={getImagePath("/logos/pronto-icon.svg")}
          alt="Pronto"
          width={52}
          height={52}
          className={styles.calculatorLogo}
        />

        <div>
          <h3>Calculate Your Savings</h3>
          <p>Enter a few details to get estimated savings.</p>
        </div>
      </div>

      <form onSubmit={calculateSavings}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="monthly-cost">
              Current Monthly Energy Cost (₹)
            </label>

            <div className={styles.inputWrapper}>
              <IndianRupee size={20} />

              <input
                id="monthly-cost"
                type="number"
                min="0"
                step="any"
                required
                value={monthlyCost}
                onChange={(event) =>
                  setMonthlyCost(event.target.value)
                }
                placeholder="Enter monthly bill"
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="solution-type">
              Type of Solution
            </label>

            <CustomSelect
              id="solution-type"
              label="Type of Solution"
              value={solution}
              onChange={setSolution}
              options={solutionOptions}
              icon={Layers}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="calculator-location">
              Location
            </label>

            <CustomSelect
              id="calculator-location"
              label="Location"
              value={location}
              onChange={setLocation}
              options={locationOptions}
              icon={MapPin}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="facility-type">
              Facility Type
            </label>

            <CustomSelect
              id="facility-type"
              label="Facility Type"
              value={facility}
              onChange={setFacility}
              options={facilityOptions}
              icon={Building2}
            />
          </div>
        </div>

        <div
          className={styles.savingsResult}
          aria-live="polite"
        >
          <div className={styles.resultItem}>
            <HandCoins className={styles.resultIcon} />

            <div>
              <p>Estimated Monthly Savings</p>
              <strong>
                {formatCurrency(monthlySavings)}
              </strong>
            </div>
          </div>

          <div className={styles.resultItem}>
            <ChartNoAxesCombined
              className={styles.resultIcon}
            />

            <div>
              <p>Estimated Yearly Savings</p>
              <strong>
                {formatCurrency(monthlySavings * 12)}
              </strong>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className={styles.calculateButton}
        >
          Calculate Savings
          <ArrowRight size={20} />
        </button>

        <p className={styles.disclaimer}>
          * Illustrative estimates only. Actual savings depend
          on energy usage, tariffs and system design.
        </p>
      </form>
    </div>
  );
}
