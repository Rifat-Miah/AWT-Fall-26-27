import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHome() {

  const totalSeats = events.reduce(
    (sum, event) => sum + event.seats, 0
  );

  const availableSeats = events.reduce(
    (sum, event) => sum + event.seats - event.booked, 0
  );

  const stats = [
    { label: "Total Events", value: events.length },
    { label: "Total Seats", value: totalSeats },
    { label: "Available Seats", value: availableSeats },
  ];

  return (
    <div className="space-y-8">

      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-6 text-white md:p-10">

        <h1 className="text-4xl font-bold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>

        <p className="mt-3 text-lg">
          Explore coding, workshops and project showcases.
        </p>

        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
        >
          Register now
        </Link>

      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow"
          >
            <p className="text-3xl font-bold text-blue-600">
              {stat.value}
            </p>

            <p className="text-slate-600">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">
          Featured Events
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

    </div>
  );
}