import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <main>
      <h1>Offered Courses</h1>

      <p>Total Courses: {initialCourses.length}</p>

      <br />

      <table
        className="text-left"
        style={{
          borderCollapse: "separate",
          borderSpacing: "15px 5px",
        }}
      >
        <thead>
          <tr>
            <th className="font-normal">Code</th>
            <th className="font-normal">Name</th>
            <th className="font-normal">Credits</th>
            <th className="font-normal">Prerequisite</th>
            <th className="font-normal">Seats</th>
            <th className="font-normal">Status</th>
          </tr>
        </thead>

        <tbody>
          {initialCourses.map((c) => (
            <tr key={c.code}>
              <td>
                <Link
                  href={`/registration/courses/${c.code.replace(" ", "-")}`}
                  className="underline"
                >
                  {c.code}
                </Link>
              </td>

              <td>{c.name}</td>
              <td>{c.credits}</td>

              <td>
                {c.prereq.length > 0
                  ? c.prereq.join(", ")
                  : "None"}
              </td>

              <td>
                {c.enrolled} / {MAX_SEATS}
              </td>

              <td>
                {c.enrolled >= MAX_SEATS
                  ? "FULL"
                  : `${MAX_SEATS - c.enrolled} seats left`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}