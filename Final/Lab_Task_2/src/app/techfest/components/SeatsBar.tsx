export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percentage = (booked / seats) * 100;
  const full = booked >= seats;

  return (
    <div>
      <p className="mb-1 text-sm text-slate-600">
        {booked}/{seats} seats booked
      </p>

      <div className="h-3 overflow-hidden rounded-full bg-gray-200">
        <div
          className={
            full
              ? "h-full rounded-full bg-red-500"
              : "h-full rounded-full bg-blue-500"
          }
          style={{ width: percentage + "%" }}
        />
      </div>
    </div>
  );
}