"use client";

import { useState } from "react";
import Link from "next/link";

const thumbnails = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCMTQrRKVxbGC2-4Z9rmnbUZJeCa8bUtdUD_Z99tHibAFTer9bhhCmr9cbdMwE9BmHNhnOJpqE6kXgAt7STD_YFwA4B34kphrOPZwjFHSsr4f2J39lhEacR7EOxGIi9uW_sUKoPTuRryUz8O6treoOCoLG0BC8vsrAAXM1m02WfDL-svnLJ9MunrspFHZRBiGUVgAqyk1BdzCSV7VjEsCgkifI6WBbsQevSClMzcVmawChYGVY-jYuZqqNtFwsI8SfCnhDm4j8-HXDc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB3w3YCz1aMVS0_-yqGz44PXyHa2_EsogYeV0ptTvgBZxzOSgVz3xlePjM_nTOnSXIQ-G0oYYO-kJRqywm0mvl5pF_YINI8It21mCxeBDYs2wXxRQwZV0qwM11s2axcByKLmYhgkRXHVPpIeolXAywS8CM6UWclHhcZFInmjnQ8Bp1Q8DYuf3hKo0g4Hc1jd9RhCPfmIDSFsvm0UWvb0Pmg6RjqwfZbd-z6-lb1F2_f38sKBnBqKfzxDqD24djApXuCbvzmh9glI3br",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDB2O7J7JbOw1EfUIn_-zXk4RtARTlYQ8AJMTtSO1kiBCLQsC87wvL9NIi_LnoBT5dwbcY_jtD7U9WxMX6a0HpBqAvj-Q9TJAOoMmgRlKkuSuSQimq0ZV2aejCbrtVjrIWoi8xuWqQF-cwQc1PxPRz1C-5Tv3g6bevH_OozX84rjuMWWffEz-lX0ukotjhLPS6cse47BzwpAowMRFyH2KzZDRnnadZED4sNED6Uz512l6CI8H4TO6s48f_F8b4k0XLqHLfjROdlUKVe",
];

const documents = [
  { name: "Business_License_2024.pdf", type: "file" },
  { name: "Tax_Identification_Scan.jpg", type: "image" },
];

const IconEdit = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const IconVerified = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-green-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const IconFile = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const IconImage = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21"/>
  </svg>
);

const IconStorefront = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l1-6h16l1 6"/>
    <path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/>
    <path d="M5 9v12h14V9"/>
    <rect x="9" y="14" width="6" height="7"/>
  </svg>
);

const IconGavel = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m14 13-7.5 7.5a2 2 0 1 1-3-3L11 10"/>
    <path d="m16 2 6 6-2 2-6-6z"/>
    <path d="m8 8 2-2"/>
  </svg>
);

const IconPhotos = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="15" height="13" rx="2"/>
    <path d="M17 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"/>
    <circle cx="9" cy="11" r="1.5"/>
    <polyline points="17 16 13 12 7 20"/>
  </svg>
);

const IconArrowLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform group-hover:-translate-x-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const IconRocket = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform group-hover:translate-x-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
  </svg>
);

const IconLock = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const IconPen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-500 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"/>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
  </svg>
);

export default function ReviewStep({ prevStep }) {
  const [agreed, setAgreed] = useState(false);
  const [signature, setSignature] = useState("");

  const handleSubmit = () => {
    if (!agreed || !signature.trim()) return;
    console.log("Submitted:", { agreed, signature });
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-start py-8 px-3 sm:px-6 font-sans text-slate-200 antialiased"
      style={{
        backgroundColor: "#1a0b2e",
        backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Glass Card */}
      <div
        className="w-full max-w-3xl rounded-2xl p-5 sm:p-8 md:p-12"
        style={{
          background: "rgba(30, 20, 50, 0.6)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Step 4 of 4</p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-2">Review &amp; Submit</h2>
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            Please confirm all details before finalizing your Elite Partnership application.
          </p>
        </div>

        <div className="space-y-8">
          {/* Application Summary */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg sm:text-xl text-white border-b border-white/10 pb-4">Application Summary</h3>

            {/* Business Profile */}
            <div className="rounded-xl border border-white/5 bg-white/5 p-4 sm:p-6 hover:bg-white/[0.07] transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex size-9 sm:size-10 items-center justify-center rounded-lg bg-[#2d1b4e] border border-white/10 text-yellow-400 flex-shrink-0">
                    <IconStorefront />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-white font-medium text-sm sm:text-base">Business Profile</h4>
                    <p className="text-xs text-slate-400">Step 1</p>
                  </div>
                </div>
                <button className="text-xs font-medium text-yellow-400 hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1 flex-shrink-0" type="button">
                  Edit <IconEdit />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {[
                  { label: "Company Name", value: "The Grand Budapest Hotel" },
                  { label: "Address", value: "14 Lutz Street, Nebelsbad, Zubrowka" },
                  { label: "Contact Person", value: "Monsieur Gustave H." },
                  { label: "Email", value: "concierge@grandbudapest.zub" },
                ].map((field, i) => (
                  <div key={i}>
                    <p className="text-slate-500 mb-0.5 text-xs">{field.label}</p>
                    <p className="text-slate-200 text-sm break-all">{field.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Documents */}
            <div className="rounded-xl border border-white/5 bg-white/5 p-4 sm:p-6 hover:bg-white/[0.07] transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 sm:size-10 items-center justify-center rounded-lg bg-[#2d1b4e] border border-white/10 text-yellow-400 flex-shrink-0">
                    <IconGavel />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm sm:text-base">Legal Documents</h4>
                    <p className="text-xs text-slate-400">Step 2</p>
                  </div>
                </div>
                <button className="text-xs font-medium text-yellow-400 hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1 flex-shrink-0" type="button">
                  Edit <IconEdit />
                </button>
              </div>
              <div className="mt-4 space-y-2">
                {documents.map((doc, i) => (
                  <div key={i} className="flex items-center gap-2 rounded bg-black/20 p-2 border border-white/5 min-w-0">
                    {doc.type === "file" ? <IconFile /> : <IconImage />}
                    <span className="text-xs sm:text-sm text-slate-300 flex-1 truncate min-w-0">{doc.name}</span>
                    <IconVerified />
                  </div>
                ))}
              </div>
            </div>

            {/* Property Assets */}
            <div className="rounded-xl border border-white/5 bg-white/5 p-4 sm:p-6 hover:bg-white/[0.07] transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 sm:size-10 items-center justify-center rounded-lg bg-[#2d1b4e] border border-white/10 text-yellow-400 flex-shrink-0">
                    <IconPhotos />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm sm:text-base">Property Assets</h4>
                    <p className="text-xs text-slate-400">Step 3</p>
                  </div>
                </div>
                <button className="text-xs font-medium text-yellow-400 hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1 flex-shrink-0" type="button">
                  Edit <IconEdit />
                </button>
              </div>
              <div className="mt-4">
                <p className="text-slate-500 text-xs mb-1">Tagline</p>
                <p className="text-slate-200 text-sm mb-3 font-serif italic">"Experience Luxury Redefined"</p>
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                  {thumbnails.map((src, i) => (
                    <div key={i} className="h-14 w-20 sm:h-16 sm:w-24 flex-shrink-0 rounded overflow-hidden border border-white/10 relative">
                      <img alt="Thumbnail" className="h-full w-full object-cover" src={src} />
                      {i === 0 && <div className="absolute inset-0 bg-yellow-400/20" />}
                    </div>
                  ))}
                  <div className="h-14 w-20 sm:h-16 sm:w-24 flex-shrink-0 rounded border border-white/10 bg-black/20 flex items-center justify-center text-xs text-slate-500">
                    +5 more
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="font-serif text-lg sm:text-xl text-white">Terms &amp; Agreement</h3>
            <div className="rounded-lg bg-yellow-400/5 border border-yellow-400/20 p-4">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center pt-0.5 flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="peer h-5 w-5 appearance-none rounded border border-slate-500 bg-[#2d1b4e] checked:border-yellow-400 checked:bg-yellow-400 transition-all focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <svg xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute left-0 top-0.5 w-5 h-5 text-[#1a0b2e] opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-slate-300 group-hover:text-white transition-colors leading-relaxed">
                  I agree to the{" "}
                  <Link href="#" className="text-yellow-400 hover:underline underline-offset-2">BookMe Elite Partner Terms of Service</Link>{" "}
                  and{" "}
                  <Link href="#" className="text-yellow-400 hover:underline underline-offset-2">Commission Agreement</Link>.
                  {" "}I certify that I am an authorized representative of the business entity listed above.
                </span>
              </label>
            </div>
          </div>

          {/* Signature */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg sm:text-xl text-white">Final Declaration</h3>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300" htmlFor="signature">
                Authorized Signature
              </label>
              <div className="relative rounded-lg">
                <input
                  id="signature"
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Type your full name"
                  className="block w-full rounded-lg border border-white/10 bg-black/30 py-3 sm:py-4 pl-4 pr-12 text-xl sm:text-2xl text-white placeholder-slate-600 focus:border-purple-500 focus:ring-0 tracking-wide transition-colors outline-none"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                />
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                  <IconPen />
                </div>
              </div>
              <p className="text-xs text-slate-500">By typing your name, you are electronically signing this application.</p>
            </div>
          </div>

          {/* Actions */}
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
              onClick={handleSubmit}
              className="group relative flex h-12 sm:h-14 items-center justify-center gap-2 overflow-hidden rounded-lg px-6 text-sm sm:text-base font-bold text-[#1a0b2e] transition-all active:scale-95 w-full sm:w-auto"
              style={{
                background: "linear-gradient(135deg, #f2b90d 0%, #b8860b 100%)",
                boxShadow: "0 0 20px rgba(242,185,13,0.3)",
              }}
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative z-10 whitespace-nowrap">Submit Application</span>
              <IconRocket />
            </button>
          </div>
        </div>
      </div>

      {/* SSL Notice */}
      <div className="mt-8 mb-4 flex items-center gap-2 text-xs text-slate-500 opacity-60">
        <IconLock />
        <span>256-bit SSL Encrypted Connection</span>
      </div>

      {/* Background glows */}
      <div className="fixed top-20 left-10 -z-10 h-64 w-64 rounded-full blur-[100px]" style={{ background: "rgba(242,185,13,0.05)" }} />
      <div className="fixed bottom-0 right-0 -z-10 h-96 w-96 rounded-full blur-[120px]" style={{ background: "rgba(168,85,247,0.1)" }} />
    </div>
  );
}