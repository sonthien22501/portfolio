import type { Metadata } from "next";
import { Archivo, Public_Sans, Fira_Code } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Son Thien Nguyen | Java 21 Spring Boot, Go Microservices & Systems Engineer",
  description:
    "Java 21 Spring Boot, Go Microservices, Distributed Systems & Native Engineering — Son Thien Nguyen (Hildesheim, Germany). 5 standout systems, merged JabRef PR #14963, and downloadable CV.",
  openGraph: {
    title: "Son Thien Nguyen | Java 21 Spring Boot, Go Microservices & Systems Engineer",
    description:
      "Java 21 Spring Boot, Go Microservices, Distributed Systems & Native Engineering — Son Thien Nguyen (Hildesheim, Germany).",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${publicSans.variable} ${firaCode.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[var(--paper)] text-[var(--ink)]">
        {children}
      </body>
    </html>
  );
}
