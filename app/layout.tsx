import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Nnamdi Uzoigwe — Mobile & Web Developer",
  description:
    "CS graduate and full-stack developer from Abuja, Nigeria. Building fast web and mobile apps with Next.js, React Native, and Node.js.",
  keywords: ["Nnamdi Uzoigwe", "developer", "Nigeria", "Next.js", "React Native", "portfolio"],
  authors: [{ name: "Nnamdi Uzoigwe" }],
  openGraph: {
    title: "Nnamdi Uzoigwe — Mobile & Web Developer",
    description: "Building fast web and mobile apps since 2020.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${poppins.variable} font-mono antialiased bg-[#0a0a0a]`}>
        {children}
      </body>
    </html>
  );
}
