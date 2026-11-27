import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIMCASYS Technologies",
  description:
    "Turning Ideas into Real Solutions — Web, Mobile, Cloud, DevOps & Enterprise IT Services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
