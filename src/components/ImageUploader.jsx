"use client";

import { useRef, useState } from "react";

export default function ImageUploader({
  maxFiles = 5,
  onChange,
}) {
  const inputRef = useRef(null);
  const [images, setImages] = useState([]);

  const handleFiles = (files) => {
    const fileArray = Array.from(files);

    if (images.length + fileArray.length > maxFiles) {
      alert(`Maximum ${maxFiles} images allowed`);
      return;
    }

    const newImages = fileArray.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updated = [...images, ...newImages];

    setImages(updated);

    if (onChange) {
      onChange(updated.map((img) => img.file));
    }
  };

  const handleInput = (e) => {
    handleFiles(e.target.files);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const removeImage = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);

    if (onChange) {
      onChange(updated.map((img) => img.file));
    }
  };

  return (
    <div className="w-full">
      {/* Upload Area */}
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="cursor-pointer border-2 border-dashed border-purple-400 rounded-xl p-10 text-center bg-[#1b0d2b] text-white"
      >
        <p className="text-lg font-medium">
          Drag & Drop your images here
        </p>

        <p className="text-sm text-gray-400 mt-2">
          Supports JPG, PNG, WEBP
        </p>

        <button
          type="button"
          className="mt-6 px-6 py-2 border border-yellow-400 text-yellow-400 rounded-full hover:bg-yellow-400 hover:text-black transition"
        >
          Select Files
        </button>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleInput}
          className="hidden"
        />
      </div>

      {/* Preview Images */}
      {images.length > 0 && (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden"
            >
              <img
                src={img.preview}
                className="w-full h-28 object-cover"
                alt="preview"
              />

              <button
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded hover:bg-black/80 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}