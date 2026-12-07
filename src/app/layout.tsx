import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default: "Nicora | Digital Solutions & Consulting",
    template: "%s | Nicora"
  },
  description: "Nicora helps businesses grow through digital solutions, technology consulting and innovative strategies.",
  keywords: [
    "Digital Solutions",
    "Buisness Consulting",
    "Technology",
    "Digital Transformation",
  ],
  applicationName: "Nicora",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}