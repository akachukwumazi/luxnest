"use client";

import { useState } from "react";
import Link from "next/link";

export default function BusinessInfor({ nextStep }) {
  return (
    <main className="flex justify-center px-4 py-16 text-slate-200">
      <div className="w-full max-w-3xl md:w-3xl rounded-2xl p-8 md:p-12 bg-[rgba(30,20,50,0.6)] backdrop-blur-xl border border-white/10 shadow-2xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="text-[#f2b90d] text-xs font-bold uppercase tracking-[0.2em] mb-2">
            Step 1 of 4
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">
            Business Information
          </h2>

          <p className="text-slate-400 font-light text-lg">
            Tell us about your organization to begin the verification process.
          </p>
        </div>

        <form className="space-y-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Legal Entity */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm text-slate-300">
                  Legal Entity Name
                </label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"
                    />
                  </svg>

                  <input
                    type="text"
                    placeholder="e.g., Ritz-Carlton Hotel Company, L.L.C."
                    className="w-full rounded-lg border border-white/10 bg-[rgba(0,0,0,0.3)] py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:border-[#a855f7] focus:ring-0"
                  />
                </div>
              </div>

              {/* Property Count */}
              <div className="space-y-2">
                <label className="text-sm text-slate-300">
                  Global Property Count
                </label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 21h18M4 21V7a2 2 0 012-2h4v16M14 21V3h4a2 2 0 012 2v16"
                    />
                  </svg>

                  <select className="w-full rounded-lg border border-white/10 bg-[rgba(0,0,0,0.3)] py-3 pl-10 pr-4 text-white appearance-none focus:border-[#a855f7] focus:ring-0">
                    <option>1-5 Properties</option>
                    <option>6-20 Properties</option>
                    <option>21-50 Properties</option>
                    <option>50+ Properties</option>
                  </select>
                </div>
              </div>

              {/* Founding Year */}
              <div className="space-y-2">
                <label className="text-sm text-slate-300">Founding Year</label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>

                  <input
                    type="number"
                    placeholder="YYYY"
                    className="w-full rounded-lg border border-white/10 bg-[rgba(0,0,0,0.3)] py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:border-[#a855f7] focus:ring-0"
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="text-sm text-slate-300">
                Corporate HQ Address
              </label>

              <div className="relative">
                <svg
                  className="absolute left-3 top-4 w-5 h-5 text-slate-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11z"
                  />
                </svg>

                <textarea
                  rows="3"
                  placeholder="Street Address, City, State, Zip Code, Country"
                  className="w-full rounded-lg border border-white/10 bg-[rgba(0,0,0,0.3)] py-3 pl-10 pr-4 text-white placeholder-slate-500 resize-none focus:border-[#a855f7] focus:ring-0"
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-white">Primary Contact</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm text-slate-300">Full Name</label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19a4 4 0 00-6 0m6 0a4 4 0 10-6 0m6 0H9"
                    />
                  </svg>

                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-white/10 bg-[rgba(0,0,0,0.3)] py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:border-[#a855f7] focus:ring-0"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm text-slate-300">Business Email</label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8l-9 6-9-6m18 8H3a2 2 0 01-2-2V6a2 2 0 012-2h18a2 2 0 012 2v8a2 2 0 01-2 2z"
                    />
                  </svg>

                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-white/10 bg-[rgba(0,0,0,0.3)] py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:border-[#a855f7] focus:ring-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/"
              className="flex h-12 w-full sm:w-auto min-w-[140px] items-center justify-center gap-2 rounded-lg border border-slate-600 px-6 text-sm font-bold text-slate-300 hover:border-slate-400 hover:text-white hover:bg-white/5"
            >
              Back to Website
            </Link>

            <button
              type="button"
              onClick={nextStep}
              className="flex h-12 w-full sm:w-auto min-w-[200px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2b90d] to-[#b8860b] px-8 text-sm font-bold text-[#1a0b2e] shadow-[0_0_20px_rgba(242,185,13,0.3)] hover:scale-[1.02]"
            >
              Next: Legal Documents
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
