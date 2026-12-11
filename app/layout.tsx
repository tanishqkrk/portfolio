import type { Metadata } from "next";
import "./globals.css";
import Avatar from "@/components/Avatar";
import Page from "@/components/Page";

export const metadata: Metadata = {
  title: "Tanishq Kaushal",
  description: "Software engineer based in New Delhi, India.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          // Apply the saved (or system) theme before first paint — no flash.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- app router root layout applies to every page */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans antialiased text-[17px] leading-relaxed">
        <Page header={<Avatar size={128} />}>{children}</Page>
      </body>
    </html>
  );
}
