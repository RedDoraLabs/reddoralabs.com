import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | RedDoraLabs",
  description:
    "Explore RedDoraLabs cybersecurity, AI integration, web development, mobile app development, and training services.",
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}