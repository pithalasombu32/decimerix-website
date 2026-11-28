import Link from "next/link";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-28">
      <div className="container-page max-w-xl text-center">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="mt-3 text-4xl font-bold">This page does not exist.</h1>
        <p className="mt-4 text-lg">The page may have moved. Use the links below to continue.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClass("primary", "lg")}>Go to home page</Link>
          <Link href="/contact" className={buttonClass("secondary", "lg")}>Contact us</Link>
        </div>
      </div>
    </section>
  );
}
