"use client";

import { useState } from "react";
import Link from "next/link";

const sidebarFeatures = [
  {
    title: "Bank-Grade Security",
    description: "AES-256 encryption for all uploaded sensitive documents.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#660fbd] mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <lock />
      </svg>
    ),
  },
  {
    title: "Verified Trust Badge",
    description: 'Get the "Elite Partner" badge immediately upon verification.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#660fbd] mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
  {
    title: "Priority Processing",
    description: "Verified accounts enjoy 24h payout cycles.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#660fbd] mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
];

function UploadZone({ label, required }) {
  return (
    <div className="flex flex-col gap-3 group">
      <div className="flex justify-between items-center">
        <label className="text-white font-semibold text-sm uppercase tracking-wide">{label}</label>
        {required && (
          <span className="text-xs text-[#D4AF37] flex items-center gap-1 bg-[#D4AF37]/10 px-2 py-0.5 rounded border border-[#D4AF37]/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Required
          </span>
        )}
      </div>
      <div className="relative h-32 w-full rounded-lg bg-[#261933]/50 hover:bg-[#261933] transition-all duration-300 cursor-pointer group"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23660FBDFF' stroke-width='2' stroke-dasharray='12%2c 12' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-2 text-[#ad92c9] group-hover:text-white transition-colors">
          <div className="size-10 rounded-full bg-[#362348] group-hover:bg-[#660fbd] flex items-center justify-center transition-colors shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#D4AF37] group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 16 12 12 8 16"/>
              <line x1="12" y1="12" x2="12" y2="21"/>
              <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
            </svg>
          </div>
          <span className="text-sm font-medium">Click to upload or drag &amp; drop</span>
          <span className="text-xs opacity-60">PDF, JPG or PNG (Max 5MB)</span>
        </div>
        <input className="absolute inset-0 opacity-0 cursor-pointer" type="file" />
      </div>
    </div>
  );
}

function UploadedFile({ name, size, onDelete }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <label className="text-white font-semibold text-sm uppercase tracking-wide">Tax Identification (TIN)</label>
        <span className="text-xs text-[#D4AF37] flex items-center gap-1 bg-[#D4AF37]/10 px-2 py-0.5 rounded border border-[#D4AF37]/20">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          Required
        </span>
      </div>
      <div className="relative h-20 w-full rounded-lg bg-[#261933] border border-[#660fbd]/30 flex items-center px-4 justify-between">
        <div className="flex items-center gap-4">
          <div className="size-10 rounded bg-[#660fbd]/20 flex items-center justify-center text-[#660fbd]">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-white text-sm font-medium">{name}</span>
            <span className="text-[#ad92c9] text-xs">{size} • Uploaded just now</span>
          </div>
        </div>
        <button onClick={onDelete} className="size-8 flex items-center justify-center rounded-full hover:bg-red-500/20 text-[#ad92c9] hover:text-red-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6"/>
            <path d="M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
        {/* Green verified badge */}
        <div className="absolute -right-2 -top-2 bg-green-500 rounded-full p-0.5 border-2 border-[#1a1122]">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function LegalVerificationStep({ nextStep , prevStep }) {
  const [tinUploaded, setTinUploaded] = useState(true);
  const IconArrowLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform group-hover:-translate-x-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);
  const IconRocket = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <polyline points="19 12 12 5 5 12"/>
  </svg>
);


  return (
    <div
      className="relative flex min-h-screen w-full flex-col  overflow-hidden font-sans text-slate-50 antialiased"
      style={{ backgroundColor: "transparent" }}
    >
      {/* Background Ambient Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: "rgba(102,15,189,0.2)" }} />
      <div className="fixed bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[100px] pointer-events-none" style={{ backgroundColor: "rgba(102,15,189,0.1)" }} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10 p-6 md:p-10 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col gap-8">

          {/* Glass Card */}
          <div
            className="rounded-2xl overflow-hidden flex flex-col lg:flex-row min-h-[600px]"
            style={{
              background: "rgba(30, 20, 40, 0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
            }}
          >
            {/* Left: Form Section */}
            <div className="flex-1 p-8 lg:p-12 flex flex-col gap-8 border-b lg:border-b-0 lg:border-r border-[#362348]">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  {/* Shield verified icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#D4AF37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <polyline points="9 12 11 14 15 10"/>
                  </svg>
                  Legal Verification
                </h2>
                <p className="text-[#ad92c9]">Please upload valid government-issued documents to verify your hospitality group's legal standing.</p>
              </div>

              {/* Upload Grid */}
              <div className="grid grid-cols-1 gap-6">
                <UploadZone label="Business License" required />
                {tinUploaded ? (
                  <UploadedFile
                    name="TIN_Certificate_2024.pdf"
                    size="1.2 MB"
                    onDelete={() => setTinUploaded(false)}
                  />
                ) : (
                  <UploadZone label="Tax Identification (TIN)" required />
                )}
                <UploadZone label="Insurance Coverage Proof" required={false} />
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="w-full lg:w-[360px] bg-[#150d1c]/60 p-8 flex flex-col gap-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" style={{ backgroundColor: "rgba(102,15,189,0.05)" }} />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold">Quality Compliance</h3>
                  <p className="text-[#ad92c9] text-sm leading-relaxed">We verify all partners to maintain elite marketplace standards and protect your assets.</p>
                </div>

                <div className="flex flex-col gap-4">
                  {sidebarFeatures.map((feature, i) => (
                    <div key={i} className="flex gap-4 items-start p-3 rounded-lg bg-[#261933] border border-[#362348]">
                      {feature.icon}
                      <div className="flex flex-col">
                        <h4 className="text-white text-sm font-bold">{feature.title}</h4>
                        <p className="text-[#ad92c9] text-xs mt-1">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-[#362348]">
                  <div className="flex items-center gap-3">
                    <div className="size-10 bg-[#362348] rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
                        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-sm font-bold">Need assistance?</span>
                      <Link href="#" className="text-[#660fbd] text-xs hover:text-white transition-colors">Contact Legal Support</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
           <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-white/10">
            <button
              type="button"
              className="group flex h-12 sm:h-14 items-center justify-center gap-2 rounded-lg border border-slate-600 bg-transparent px-6 text-sm font-bold text-slate-300 transition-all hover:border-slate-400 hover:text-white hover:bg-white/5 w-full sm:w-auto"
              onClick={prevStep}
            >
              <IconArrowLeft />
              Back
            </button>
            <button
              type="button"
              onClick={nextStep}
              className="group relative flex h-12 sm:h-14 items-center justify-center gap-2 overflow-hidden rounded-lg px-6 text-sm sm:text-base font-bold text-[#1a0b2e] transition-all active:scale-95 w-full sm:w-auto"
              style={{
                background: "linear-gradient(135deg, #f2b90d 0%, #b8860b 100%)",
                boxShadow: "0 0 20px rgba(242,185,13,0.3)",
              }}
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative z-10 whitespace-nowrap">Next: Property Asset</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}