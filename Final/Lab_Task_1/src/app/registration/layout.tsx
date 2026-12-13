import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-4">
      <h1>AIUB Course Registration System</h1>

      <br />

      <nav>
        <Link href="/registration" className="underline">
          Home
        </Link>
        {"    "}
        <Link href="/registration/courses" className="underline">
          Courses
        </Link>
        {"   "}
        <Link
          href="/registration/courses/CSC-2211"
          className="underline"
        >
          Course Detail
        </Link>
        {"    "}
        <Link href="/registration/register" className="underline">
          Register
        </Link>
      </nav>

      <br />
      <hr />
      <br />

      {children}
    </div>
  );
}