import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="mb-3 text-3xl font-medium">Page not found</h1>
      <Link href="/" className="underline">
        Go to the home page
      </Link>
    </div>
  );
}
