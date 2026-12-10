
import Link from "next/link";
import type { ReactNode } from "react";

interface GlassCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  href?: string;
  accent?: "cyan" | "purple";
}

export default function GlassCard({
  title,
  description,
  icon,
  href,
  accent = "cyan",
}: GlassCardProps) {
  const accentStyles =
    accent === "cyan"
      ? "hover:border-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff33]"
      : "hover:border-[#8b5cf6] hover:shadow-[0_0_20px_#8b5cf633]";

  const cardContent = (
    <>
      {icon && <div className="mb-4 text-2xl">{icon}</div>}

      <h2 className="mb-3 text-xl font-semibold text-white">
        {title}
      </h2>

      <p className="text-sm leading-7 text-gray-400">
        {description}
      </p>
    </>
  );

  const className = `h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 sm:p-8 ${accentStyles}`;

  if (href) {
    return (
      <Link href={href} className={`block ${className}`}>
        {cardContent}
      </Link>
    );
  }

  return <div className={className}>{cardContent}</div>;
}