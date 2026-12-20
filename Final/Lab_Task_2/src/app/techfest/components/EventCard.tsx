import type { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export default function EventCard({
  event,
}: {
  event: (typeof events)[number];
}) {
  const full = event.booked >= event.seats;

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow hover:shadow-xl">

      <div>
        <CategoryBadge category={event.category} />
      </div>

      <h2 className="text-xl font-bold">
        {event.title}
      </h2>

      <p className="text-sm text-slate-600">
        Date: {event.date}
      </p>

      <p className="text-sm text-slate-600">
        Venue: {event.venue}
      </p>

      <SeatsBar
        booked={event.booked}
        seats={event.seats}
      />

      <form
        action="/techfest/register"
        method="get"
        className="mt-auto"
      >
        <button
          type="submit"
          name="event"
          value={event.id}
          disabled={full}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {full ? "Sold out" : "Book"}
        </button>
      </form>
    </article>
  );
}