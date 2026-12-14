import type { Metadata } from "next";
import GlassCard from "../../components/GlassCard";

export const metadata = {
  title: "Terms & Conditions | RedDoraLabs",
  description: "Read the terms and conditions for using RedDoraLabs services.",
};

const terms = [
  {
    title: "1. Acceptance of Terms",
    description:
      "These Terms of Service govern your use of the RedDoraLabs website and services operated by Reddora Labs Private Limited (CIN: U62099MR2026PTC478260). By accessing our website, you agree to these terms.",
  },
  {
    title: "2. Services & Scope",
    description:
      "RedDoraLabs provides cybersecurity, VAPT, AI automation, and training services. Formal engagements are governed by separate written agreements.",
  },
  {
    title: "3. Authorized Use Only",
    description:
      "You must not perform unauthorized security testing, scraping, or misuse of our website, tools, or services.",
  },
  {
    title: "4. Intellectual Property",
    description:
      "The RedDoraLabs brand, website content, designs, and code are protected intellectual property. Unauthorized reproduction or distribution is prohibited.",
  },
  {
    title: "5. Limitation of Liability & Disclaimer",
    description:
      "Our website and its content are provided on an as-is basis. To the extent permitted by applicable law, RedDoraLabs is not liable for indirect or consequential losses arising from website use.",
  },
  {
    title: "6. Governing Law & Jurisdiction",
    description:
      "These terms are governed by the laws of India. Courts in Maharashtra shall have jurisdiction over disputes, subject to applicable law.",
  },
  {
    title: "7. Contact",
    description:
      "For questions about these Terms of Service, contact us at prem@reddoralabs.com.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#050508] px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-4xl font-bold">
          Terms of Service
        </h1>
\
        <p className="mb-12 text-gray-400">
          Please read these terms carefully before using
          RedDoraLabs services.
        </p>

        <div className="grid gap-6">
          {terms.map((term) => (
            <GlassCard
              key={term.title}
              title={term.title}
              description={term.description}
            />
          ))}
        </div>
      </div>
    </main>
  );
}