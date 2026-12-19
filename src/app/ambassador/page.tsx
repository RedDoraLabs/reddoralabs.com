import type { Metadata } from "next";
import AmbassadorClient from "./AmbassadorClient";

export const metadata: Metadata = {
  title: "Campus Ambassador Program — Season 2 | RedDoraLabs",
  description:
    "Apply for RedDoraLabs Campus Ambassador Season 2 (Jan–Mar 2027). Lead cybersecurity sessions, create content, build verified proof of work, earn certificates, and apply for limited paid assignments or performance-based internships. ₹0 fee.",
  openGraph: {
    title: "Campus Ambassador Season 2 — The Next Wave | RedDoraLabs",
    description:
      "12-week remote cybersecurity & AI campus program (Jan–Mar 2027). 3 tracks, verifiable credentials, founder mentorship, and limited paid assignment opportunities. Apply free now.",
    siteName: "RedDoraLabs",
    images: ["/logo-full.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Ambassador Season 2 | RedDoraLabs",
    description:
      "Represent RedDoraLabs on your campus (Jan–Mar 2027). ₹0 joining fee, verifiable credentials, and real proof-of-work.",
    images: ["/logo-full.png"],
  },
};

export default function AmbassadorPage() {
  return <AmbassadorClient />;
}
