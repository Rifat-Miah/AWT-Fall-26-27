"use client";

import { useState } from "react";
import Link from "next/link";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";

// Component 1: CourseRow
function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  return (
    <tr>
      <td>
        <Link
          href={`/registration/courses/${course.code.replace(" ", "-")}`}
          className="underline"
        >
          {course.code}
        </Link>
      </td>

      <td>{course.name}</td>

      <td>{course.credits}</td>

      <td>
        {course.prereq.length > 0
          ? course.prereq.join(", ")
          : "None"}
      </td>

      <td>
        {course.enrolled} / {MAX_SEATS}
      </td>

      <td>
        {course.enrolled >= MAX_SEATS
          ? "FULL"
          : `${MAX_SEATS - course.enrolled} seats left`}
      </td>

      <td>
        <button
          onClick={() => onTake(course)}
          className="underline cursor-pointer"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

// Component 2: RegisteredList
function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div>
      <h2>Registered Courses</h2>

      <br />

      {registered.length === 0 ? (
        <p>No registered courses yet.</p>
      ) : (
        registered.map((c) => (
          <div key={c.code}>
            <p>
              {c.code} - {c.name} ({c.credits} credits)
              {" "}
              <button
                onClick={() => onDrop(c.code)}
                className="underline cursor-pointer"
              >
                Drop
              </button>
            </p>
          </div>
        ))
      )}

      <br />

      <p>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}

// Main Page
export default function RegisterPage() {
  const [courses, setCourses] =
    useState<Course[]>(initialCourses);

  const [registered, setRegistered] =
    useState<Course[]>([]);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const totalCredits = registered.reduce(
    (sum, c) => sum + c.credits,
    0
  );

  function takeCourse(course: Course) {
    // Rule 1: No duplicate
    if (registered.some((c) => c.code === course.code)) {
      setMessage(`You have already taken ${course.code}.`);
      setMessageType("error");
      return;
    }

    // Rule 2: Prerequisite check
    const missing = course.prereq.find(
      (p) => !student.completed.includes(p)
    );

    if (missing) {
      setMessage(
        `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`
      );
      setMessageType("error");
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage(`${course.code} is FULL (40/40).`);
      setMessageType("error");
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage(
        `Cannot take ${course.code}. Credit limit is 17 (you have ${totalCredits} cr).`
      );
      setMessageType("error");
      return;
    }

    // Register course
    setRegistered([...registered, course]);

    setCourses(
      courses.map((c) =>
        c.code === course.code
          ? { ...c, enrolled: c.enrolled + 1 }
          : c
      )
    );

    setMessage(`${course.code} registered successfully.`);
    setMessageType("success");
  }

  // Drop course
  function dropCourse(code: string) {
    setRegistered(
      registered.filter((c) => c.code !== code)
    );

    setCourses(
      courses.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled - 1 }
          : c
      )
    );

    setMessage(`${code} dropped successfully.`);
    setMessageType("success");
  }

  return (
    <main>
      <h1>Register Courses</h1>

      <br />

      <p>Student Name: {student.name}</p>
      <p>Student ID: {student.id}</p>
      <p>
        Completed Courses: {student.completed.join(", ")}
      </p>

      <br />

      {/* Message */}
      {message && (
        <p
          style={{
            color: messageType === "success" ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}

      <br />

      <div className="flex flex-wrap items-start gap-8">
        <div>
          <h2>Offered Courses</h2>

          <br />

          <table
            className="text-left"
            style={{
              borderCollapse: "separate",
              borderSpacing: "12px 5px",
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
                <th className="font-normal">Action</th>
              </tr>
            </thead>

            <tbody>
              {courses.map((c) => (
                <CourseRow
                  key={c.code}
                  course={c}
                  onTake={takeCourse}
                />
              ))}
            </tbody>
          </table>
        </div>

        <RegisteredList
          registered={registered}
          totalCredits={totalCredits}
          onDrop={dropCourse}
        />
      </div>
    </main>
  );
}