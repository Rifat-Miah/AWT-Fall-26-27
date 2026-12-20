"use client";

import { Suspense, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

function RegistrationForm() {

  const searchParams = useSearchParams();

  const initialEvent = events.find(
    (event) =>
      String(event.id) === searchParams.get("event") &&
      event.booked < event.seats
  );

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");

  const [eventId, setEventId] = useState(
    initialEvent ? String(initialEvent.id) : ""
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500";

  const errorClass =
    "w-full rounded-lg border border-red-500 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {

    e.preventDefault();

    const newErrors: Record<string, string> = {};

    const event = events.find(
      (item) =>
        String(item.id) === eventId &&
        item.booked < item.seats
    );

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!studentId.trim()) {
      newErrors.studentId = "Student ID is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!event) {
      newErrors.event = "Select an available event";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0 && event) {

      setSuccess(
        "Registration successful for " + event.title + "!"
      );

      setName("");
      setStudentId("");
      setEmail("");
      setEventId("");
    }
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg md:p-8">

      <h1 className="mb-6 text-3xl font-bold">
        Register for an Event
      </h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >

        {/* Name */}
        <div>
          <label htmlFor="name" className="mb-1 block font-medium">
            Full Name
          </label>

          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? errorClass : inputClass}
          />

          {errors.name && (
            <p className="mt-1 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Student ID */}
        <div>
          <label htmlFor="studentId" className="mb-1 block font-medium">
            Student ID
          </label>

          <input
            id="studentId"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className={errors.studentId ? errorClass : inputClass}
          />

          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">
              {errors.studentId}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1 block font-medium">
            Email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? errorClass : inputClass}
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Event selection */}
        <div>
          <label htmlFor="event" className="mb-1 block font-medium">
            Select Event
          </label>

          <select
            id="event"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className={errors.event ? errorClass : inputClass}
          >
            <option value="">Choose an event</option>

            {events.map((event) => (
              <option
                key={event.id}
                value={event.id}
                disabled={event.booked >= event.seats}
              >
                {event.title}
                {event.booked >= event.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>

          {errors.event && (
            <p className="mt-1 text-sm text-red-600">
              {errors.event}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
        >
          Register
        </button>

      </form>

      {/* Success message */}
      {success && (
        <div className="mt-4 rounded-lg bg-green-50 p-4 text-green-800">
          {success}
        </div>
      )}

    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <RegistrationForm />
    </Suspense>
  );
}