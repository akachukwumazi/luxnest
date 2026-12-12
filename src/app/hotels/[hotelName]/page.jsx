"use client";

import React, { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { HOTELS } from "../../data/hotels";
import { ROOMS } from "../../data/rooms";
import HotelDetailsHero from "../../../components/hotels/details/HotelDetailsHero";
import HotelGallery from "../../../components/hotels/details/HotelGallery";
import HotelOverview from "../../../components/hotels/details/HotelOverview";
import HotelAmenities from "../../../components/hotels/details/HotelAmenities";
import HotelBookingBanner from "../../../components/hotels/details/HotelBookingBanner";
import RoomSection from "../../../components/hotels/rooms/RoomSection";

export default function HotelPage(props) {
  const params = React.use(props.params);
  const hotel = HOTELS.find((item) => item.slug === params.hotelName);

  if (!hotel) notFound();

  const rooms = ROOMS.filter((room) => room.hotelId === hotel.id);
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id ?? "");
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  });
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);
  const room = rooms.find((item) => item.id === selectedRoomId) ?? rooms[0];

  const nights = useMemo(() => {
    if (!form.checkIn || !form.checkOut) return 0;
    const difference =
      (new Date(form.checkOut) - new Date(form.checkIn)) / 86400000;
    return difference > 0 ? Math.round(difference) : 0;
  }, [form.checkIn, form.checkOut]);

  const total = room ? nights * room.price : 0;

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const submit = (event) => {
    event.preventDefault();
    if (!room) {
      setError("There are no rooms available to book.");
      return;
    }
    if (!form.name.trim() || !form.email.includes("@")) {
      setError("Add your name and a valid email address.");
      return;
    }
    if (nights < 1) {
      setError("Pick a check-out date after your check-in date.");
      return;
    }
    if (Number(form.guests) > room.capacity) {
      setError(`This room accommodates up to ${room.capacity} guests.`);
      return;
    }

    const record = {
      ref: `LX-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      hotel: hotel.name,
      room: room.name,
      roomId: room.id,
      nights,
      guests: Number(form.guests),
      total,
      name: form.name,
      email: form.email,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      createdAt: new Date().toISOString(),
    };

    try {
      const saved = JSON.parse(
        localStorage.getItem("luxnest.bookings") || "[]",
      );
      localStorage.setItem(
        "luxnest.bookings",
        JSON.stringify([record, ...saved]),
      );
    } catch (storageError) {
      console.warn("Could not save booking", storageError);
    }
    setBooking(record);
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] pb-16">
      <HotelDetailsHero hotel={hotel} />

      <div className="mx-auto max-w-7xl px-6">
        <HotelGallery hotel={hotel} />

        <section className="grid gap-8 border-b border-gray-200 py-10 md:grid-cols-2 md:gap-12">
          <HotelOverview hotel={hotel} />
          <HotelAmenities hotel={hotel} />
        </section>

        <RoomSection
          rooms={rooms}
          hotelImage={hotel.image}
          selectedRoomId={room?.id ?? ""}
          onSelectRoom={setSelectedRoomId}
        />

        <section
          id="booking"
          className="mx-auto my-12 max-w-2xl scroll-mt-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8"
        >
          {booking ? (
            <div>
              <p className="text-sm font-semibold text-purple-600">
                Booking confirmed
              </p>
              <h2 className="mt-1 font-serif text-2xl text-gray-900">
                {booking.ref}
              </h2>
              <dl className="mt-5 space-y-3 text-sm text-gray-600">
                <div className="flex justify-between gap-4">
                  <dt>Hotel</dt>
                  <dd className="text-right text-gray-900">{booking.hotel}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Room</dt>
                  <dd className="text-right text-gray-900">{booking.room}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Dates</dt>
                  <dd className="text-right text-gray-900">
                    {booking.checkIn} to {booking.checkOut}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Guests</dt>
                  <dd className="text-right text-gray-900">{booking.guests}</dd>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-3 font-semibold text-gray-900">
                  <dt>Total</dt>
                  <dd>${booking.total}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => setBooking(null)}
                className="mt-6 w-full rounded-lg border border-[#cca63b] py-3 font-semibold text-[#9b7f22] transition hover:bg-[#cca63b] hover:text-white"
              >
                Book another stay
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b7f22]">
                  Reserve your stay
                </p>
                <h2 className="mt-1 font-serif text-2xl text-gray-900">
                  {room ? `Book ${room.name}` : "No rooms available"}
                </h2>
              </div>
              {room && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="Full name"
                      aria-label="Full name"
                      required
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                    />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={change}
                      placeholder="Email address"
                      aria-label="Email address"
                      required
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="text-xs text-gray-500">
                      Check in
                      <input
                        name="checkIn"
                        type="date"
                        value={form.checkIn}
                        onChange={change}
                        required
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
                      />
                    </label>
                    <label className="text-xs text-gray-500">
                      Check out
                      <input
                        name="checkOut"
                        type="date"
                        min={form.checkIn || undefined}
                        value={form.checkOut}
                        onChange={change}
                        required
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
                      />
                    </label>
                  </div>
                  <label className="block text-xs text-gray-500">
                    Guests
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={change}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-purple-500"
                    >
                      {Array.from(
                        { length: Math.max(room.capacity, 1) },
                        (_, index) => index + 1,
                      ).map((count) => (
                        <option key={count} value={count}>
                          {count} guest{count > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="flex justify-between border-t border-gray-100 pt-3 text-sm text-gray-600">
                    <span>
                      ${room.price} × {nights} night{nights === 1 ? "" : "s"}
                    </span>
                    <span className="font-semibold text-gray-900">${total}</span>
                  </div>
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#cca63b] py-3 font-semibold text-white transition hover:bg-[#b59230]"
                  >
                    Confirm booking
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    No card needed, this is a demo booking.
                  </p>
                </>
              )}
            </form>
          )}
        </section>

        <HotelBookingBanner hotel={hotel} />
      </div>
    </main>
  );
}
