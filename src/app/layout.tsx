import React from "react";
import "./globals.css";

export const metadata = {
  title: "WebMistri - Digital Solutions",
  description: "Professional web development and digital solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
