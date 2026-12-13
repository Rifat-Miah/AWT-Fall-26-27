import Link from "next/link";
import { notFound } from "next/navigation";
import {
  initialCourses,
  student,
  MAX_SEATS,
} from "../../data";

export function generateStaticParams() {
  return initialCourses.map((c) => ({
    code: c.code.replace(" ", "-"),
  }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <main>
      <h1>Course Details</h1>

      <br />

      <p>Course Code: {course.code}</p>
      <p>Course Name: {course.name}</p>
      <p>Credits: {course.credits}</p>

      <p>
        Prerequisite:{" "}
        {course.prereq.length > 0
          ? course.prereq.join(", ")
          : "None"}
      </p>

      <p>
        Seats: {course.enrolled} / {MAX_SEATS}
      </p>

      <p>
        Status:{" "}
        {course.enrolled >= MAX_SEATS
          ? "FULL"
          : `${MAX_SEATS - course.enrolled} seats left`}
      </p>

      <br />

      <p>
        {missing
          ? `Not eligible: missing ${missing}`
          : "Eligible"}
      </p>

      <br />

      <Link href="/registration/courses" className="underline">
        Back to Courses
      </Link>
    </main>
  );
}