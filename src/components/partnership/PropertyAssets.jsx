"use client";
import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";

export default function PropertyAssets({ nextStep, prevStep }) {
  const [images, setImages] = useState([]);

  const handleImages = (files) => {
    setImages(files);
  };

  const IconArrowLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

  return (
    <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#1e1432]/70 backdrop-blur-xl p-8 md:p-12 text-slate-200">

      {/* header */}
      <div className="mb-10 text-center">
        <p className="text-[#f2b90d] text-xs font-bold uppercase tracking-[0.2em] mb-2">
          Step 3 of 4
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-3">
          Property Assets
        </h2>

        <p className="text-slate-400 text-lg">
          Showcase your property's unique character and visual identity.
        </p>
      </div>

      <form className="space-y-10">

        {/* Property Branding */}
        <div className="space-y-6">
          <h3 className="text-xl text-white border-b border-white/10 pb-4">
            Property Branding
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Hotel Name */}
            <div className="space-y-2">
              <label className="text-sm text-slate-300">
                Primary Hotel Name
              </label>

              <input
                type="text"
                placeholder="e.g., The Grand Budapest"
                className="w-full rounded-lg border border-white/10 bg-black/30 py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Tagline */}
            <div className="space-y-2">
              <label className="text-sm text-slate-300">
                Promotional Tagline
              </label>

              <input
                type="text"
                placeholder="Experience Luxury Redefined"
                className="w-full rounded-lg border border-white/10 bg-black/30 py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

          </div>
        </div>

        {/* Media Upload */}
        <div className="space-y-6">
          <h3 className="text-xl text-white border-b border-white/10 pb-4">
            Media Gallery
          </h3>

          {/* Reusable uploader */}
          <ImageUploader
            maxFiles={5}
            onChange={handleImages}
          />

          <p className="text-xs text-slate-500">
            {images.length} / 5 images uploaded
          </p>
        </div>

        {/* Description */}
        <div className="space-y-6">
          <h3 className="text-xl text-white border-b border-white/10 pb-4">
            Experience Description
          </h3>

          <textarea
            rows="5"
            placeholder="Describe the unique atmosphere of your property..."
            className="w-full rounded-lg border border-white/10 bg-black/30 py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
          />
        </div>

        {/* buttons */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between gap-4">

         <button
              type="button"
              className="group flex h-14 w-full sm:w-auto min-w-[140px] items-center justify-center gap-2 rounded-lg border border-slate-600 bg-transparent px-6 text-sm font-bold text-slate-300 transition-all hover:border-slate-400 hover:text-white hover:bg-white/5"
              onClick={prevStep}
            >
              <IconArrowLeft />
              Back
            </button>

          <button
            type="button"
            className="h-12 px-8 rounded-lg bg-gradient-to-r from-[#f2b90d] to-[#b8860b] text-black font-semibold hover:scale-[1.02] transition"
            onClick={nextStep}
          >
            Next: Review Application
          </button>

        </div>

      </form>
    </div>
  );
}