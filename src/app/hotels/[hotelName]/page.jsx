"use client";
import * as React from "react";

export default function HotelPage(props) {
  const params = React.use(props.params); // unwrap the promise

  const formattedName = params.hotelName
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const [likes, setLikes] = React.useState(0); // example of interactive state

  return (
    <div className="max-w-4xl mx-auto py-20">
      <h1 className="text-4xl font-bold">Hotel: {formattedName}</h1>

      {/* Example interaction */}
      <button
        className="mt-4 px-4 py-2 bg-purple-600 text-white rounded"
        onClick={() => setLikes(likes + 1)}
      >
        Like ({likes})
      </button>
    </div>
  );
}