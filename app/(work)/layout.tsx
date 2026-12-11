import { ReactNode } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function WorkLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <p className="mt-3 text-[15px]">
        <Link href="/" className="text-muted hover:text-ink">
          ← Back home
        </Link>
      </p>
      {children}
      <Footer />
    </>
  );
}
