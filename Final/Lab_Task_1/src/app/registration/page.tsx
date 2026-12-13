import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHome() {
  return (
    <main>
      <h1>Welcome, {student.name}!</h1>

      <br />

      <p>Student Name: {student.name}</p>
      <p>Student ID: {student.id}</p>
      <p>Completed Courses: {student.completed.join(", ")}</p>

      <br />

      <h2>Registration Rules</h2>

      <br />

      <p>1. A course cannot be registered twice.</p>
      <p>2. All prerequisites must be completed.</p>
      <p>3. Maximum {MAX_SEATS} students per course.</p>
      <p>4. Maximum {MAX_CREDITS} credits per student.</p>

      <br />

      <Link href="/registration/register" className="underline">
        Start Registration
      </Link>
    </main>
  );
}