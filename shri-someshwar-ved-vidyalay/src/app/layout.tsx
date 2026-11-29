
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "श्री सोमेश्वर वेद विद्यालय | उज्जैन",
    template: "%s | श्री सोमेश्वर वेद विद्यालय",
  },
  description:
    "श्री सोमेश्वर वेद विद्यालय, उज्जैन। वैदिक शिक्षा, भारतीय संस्कृति, संस्कृत एवं गुरु-शिष्य परंपरा को समर्पित संस्थान।",
  keywords: [
    "Shri Someshwar Ved Vidyalaya",
    "Vedic Gurukul Ujjain",
    "वैदिक विद्यालय उज्जैन",
    "गुरुकुल उज्जैन",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
