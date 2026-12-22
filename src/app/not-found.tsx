import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Maisonelle",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <p className="text-sm tracking-[0.3em] uppercase">Maisonelle</p>
      <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-neutral-600">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="mt-8 underline underline-offset-4">
        Back to the homepage
      </Link>
    </section>
  );
}
