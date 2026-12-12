"use client";

import { useState } from "react";
import BusinessInfor from "@/components/partnership/BusinessInfor";
import LegalVerificationStep from "@/components/partnership/LegalVerificationStep";
import ReviewSubmit from "@/components/partnership/ReviewSubmit";
import PropertyAssets from "@/components/partnership/PropertyAssets";

const Page = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({})

  const nextStep = () => {
    setStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const steps = [
    {
      id: 1,
      label: "Business Info",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24px"
          height="24px"
          viewBox="0 0 128 128"
        >
          <path
            fill="none"
            stroke="#bdbdbd"
            stroke-miterlimit="10"
            stroke-width="4"
            d="M84.3 30.37c0-2.02-.51-3.95-1.42-5.73m-37.77 0c-.91 1.77-1.42 3.71-1.42 5.73"
          />
          <path
            fill="#795548"
            d="M15.04 33.97h97.93c4.36 0 7.9 3.54 7.9 7.9v66.06c0 4.36-3.54 7.9-7.9 7.9H15.04c-4.36 0-7.9-3.54-7.9-7.9V41.87c0-4.36 3.53-7.9 7.9-7.9"
          />
          <path
            fill="#5d4037"
            d="M114.36 38.88H13.64c-3.59 0-6.5 2.77-6.5 6.19V69.8c0 .98.52 1.88 1.37 2.43C21.14 80.39 42.73 84.83 64 85.24c21.27-.41 42.86-4.85 55.49-13.01c.85-.55 1.37-1.45 1.37-2.43V45.06c0-3.41-2.91-6.18-6.5-6.18"
          />
          <path
            fill="#795548"
            d="M116.01 30.37H11.99c-3.71 0-6.71 3-6.71 6.71V63.9c0 1.06.54 2.04 1.41 2.63C19.74 75.37 42.04 80.19 64 80.63c21.96-.44 44.26-5.26 57.31-14.1c.88-.59 1.41-1.57 1.41-2.63V37.08c0-3.71-3.01-6.71-6.71-6.71"
          />
          <path
            fill="#757575"
            d="M72.31 74.77v15.69c0 .89-.72 1.6-1.6 1.6H57.29c-.89 0-1.6-.72-1.6-1.6V74.77c0-.89.72-1.6 1.6-1.6h13.42c.89 0 1.6.72 1.6 1.6"
          />
          <path
            fill="#bdbdbd"
            d="M72.31 71.33v15.69c0 .89-.72 1.6-1.6 1.6H57.29c-.89 0-1.6-.72-1.6-1.6V71.33c0-.89.72-1.6 1.6-1.6h13.42c.89 0 1.6.72 1.6 1.6"
          />
          <path
            fill="#757575"
            d="M74.31 74.43v1.93c0 .89-.72 1.6-1.6 1.6H55.29c-.89 0-1.6-.72-1.6-1.6v-1.93c0-.89.72-1.6 1.6-1.6h17.42c.89 0 1.6.72 1.6 1.6"
          />
          <path
            fill="none"
            stroke="#795548"
            stroke-linecap="round"
            stroke-miterlimit="10"
            stroke-width="6"
            d="M82.89 24.64c-2.97-5.79-10.3-9.89-18.89-9.89s-15.92 4.1-18.89 9.89"
          />
        </svg>
      ),
    }, // Replace with SVG paths
    {
      id: 2,
      label: "Legal Verification",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
        >
          <g
            fill="none"
            stroke="currentColor"
            stroke-linejoin="round"
            stroke-width="1.5"
          >
            <path d="m14.001 9.798l-9.608.694c-1.289.093-2.392-.826-2.392-1.994c0-1.167 1.103-2.086 2.392-1.993l9.608.694" />
            <path
              stroke-linecap="round"
              d="M21.001 13.998h-8m8-11h-8m7 0h-6s-.5 2.962-.5 5.5c0 2.539.5 5.5.5 5.5h6s.5-2.961.5-5.5c0-2.538-.5-5.5-.5-5.5m-8 18.004H22m-8.773 0c.551-.988.963-2.877 2.915-2.983c.58-.032 1.17-.032 1.75 0c1.952.106 2.365 1.995 2.917 2.983"
            />
          </g>
        </svg>
      ),
    },
    {
      id: 3,
      label: "Property Assets",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M12 19h2V6l6.394 2.74a1 1 0 0 1 .606.92V19h2v2H1v-2h2V5.65a1 1 0 0 1 .594-.914l7.703-3.423a.5.5 0 0 1 .703.456z"
          />
        </svg>
      ),
    },
    {
      id: 4,
      label: "Review",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24px"
          height="24px"
          viewBox="0 0 48 48"
        >
          <g
            fill="none"
            stroke="currentColor"
            stroke-linejoin="round"
            stroke-width="4"
          >
            <path d="M24 36c11.046 0 20-12 20-12s-8.954-12-20-12S4 24 4 24s8.954 12 20 12Z" />
            <path d="M24 29a5 5 0 1 0 0-10a5 5 0 0 0 0 10Z" />
          </g>
        </svg>
      ),
    },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-20 bg-[#1a0b2e] text-slate-200 grid-dot">
      {/* Progress Bar */}
      <div className="w-full max-w-4xl mb-12">
        <div className="relative flex justify-between items-center">
          <div className="absolute top-1/3 left-0 w-full h-0.5 bg-white/50 -translate-y-1/2 rounded-full"></div>

          {steps.map((s, idx) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center">
              <div
                className={`flex h-10 w-20 items-center justify-center rounded-full ${
                  step >= s.id
                    ? "bg-yellow-500 text-[#1a0b2e] shadow-lg"
                    : "bg-[#2d1b4e] border border-white/20 text-slate-500"
                }`}
              >
                {s.icon}
              </div>

              <span
                className={`mt-2 text-xs text-center font-semibold ${
                  step === s.id ? "text-yellow-500" : "text-slate-500"
                }`}
              >
                {s.label}
              </span>

              {idx < steps.length - 1 && step > s.id && (
                <div className="absolute top-1/3 left-full w-16 h-0.5 bg-gradient-to-r from-yellow-500 to-transparent -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      {step === 1 && <BusinessInfor nextStep={nextStep} />}
      {step === 2 && <LegalVerificationStep nextStep={nextStep} prevStep={prevStep} />}
      {step === 3 && <PropertyAssets nextStep={nextStep} prevStep={prevStep} />}
      {step === 4 && <ReviewSubmit prevStep={prevStep} />}
    </main>
  );
};

export default Page;