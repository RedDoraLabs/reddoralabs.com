"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Crown,
  Globe,
  Megaphone,
  MessageCircle,
  Rocket,
  Send,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

const WHATSAPP_BASE = "https://wa.me/919699646517";
const WEB3FORMS_KEY = "99b7fb62-7564-44da-8154-dc5f9122ab5e";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45 },
  }),
};

export default function AmbassadorClient() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    college: "",
    courseYear: "",
    track: "Campus Builder",
    source: "WhatsApp / Direct",
    profileUrl: "",
    pitch: "",
    agreed: true,
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    college: string;
    track: string;
  } | null>(null);

  const tracks = [
    {
      icon: Users,
      badge: "Track A",
      title: "Campus Builder",
      accent: "border-primary/30 hover:border-primary/60",
      iconStyle: "bg-primary/10 border-primary/20 text-primary",
      points: [
        "Map active tech clubs, coding societies, and student groups at your college",
        "Host or co-host at least 1 cyber-awareness talk, beginner workshop, or CTF watch party",
        "Use RedDoraLabs approved event briefs, safety notes, and feedback forms",
      ],
    },
    {
      icon: Megaphone,
      badge: "Track B",
      title: "Cyber Creator",
      accent: "border-secondary/30 hover:border-secondary/60",
      iconStyle: "bg-secondary/10 border-secondary/20 text-secondary",
      points: [
        "Create concise cybersecurity explainers, reels, event recaps, or beginner study notes",
        "Fact-check security & company claims directly with our technical reviewers",
        "Build public proof-of-work credit you can showcase on LinkedIn and resumes",
      ],
    },
    {
      icon: Globe,
      badge: "Track C",
      title: "Community Connector",
      accent: "border-emerald-500/30 hover:border-emerald-500/60",
      iconStyle: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
      points: [
        "Welcome peers and guide interested students to free RedDoraLabs workshops & CTFs",
        "Collect strictly opt-in event interest (zero spam or unconsented data sharing)",
        "Make warm college/club/client introductions while our team handles scoping",
      ],
    },
  ];

  const sprints = [
    {
      phase: "Weeks 1–3",
      title: "Belong & Build",
      desc: "Cohort kickoff, code of conduct, track selection, campus map, and your first verified contribution.",
      live: true,
    },
    {
      phase: "Weeks 4–6",
      title: "Teach & Invite",
      desc: "Run your first awareness session or publish a reviewed explainer; invite peers to free community sessions.",
      live: false,
    },
    {
      phase: "Weeks 7–9",
      title: "Ship Something Useful",
      desc: "Lead a campus workshop / mini-CTF challenge or collaborate on a scoped creator & community project.",
      live: false,
    },
    {
      phase: "Weeks 10–12",
      title: "Show Impact",
      desc: "Submit portfolio evidence, join the final Season 2 online showcase, receive verified certificates & LOR reviews.",
      live: false,
    },
  ];

  const tiers = [
    {
      name: "Member",
      emoji: "🌱",
      points: "0 – 49 pts",
      bar: "from-zinc-500 to-zinc-600",
      borderColor: "border-zinc-700/40",
      rewards: [
        "Private Season 2 Cohort Access",
        "Monthly 60-Min Skill & Q&A Sessions",
        "Written Participation Record",
      ],
    },
    {
      name: "Contributor",
      emoji: "🥉",
      points: "50 – 119 pts",
      bar: "from-amber-600 to-amber-800",
      borderColor: "border-amber-600/30",
      rewards: [
        "Everything in Member",
        "Official Verifiable Completion Certificate",
        "LinkedIn-Ready Activity Summary",
      ],
    },
    {
      name: "Builder",
      emoji: "🥈",
      points: "120 – 219 pts",
      bar: "from-cyan-400 to-blue-500",
      borderColor: "border-primary/40",
      rewards: [
        "Everything in Contributor",
        "1-on-1 Portfolio & Resume Review",
        "Founder Letter of Recommendation Eligibility",
      ],
    },
    {
      name: "Community Leader",
      emoji: "🥇",
      points: "220+ pts",
      bar: "from-yellow-400 to-amber-500",
      borderColor: "border-yellow-400/40",
      rewards: [
        "Everything in Builder",
        "Featured on RedDoraLabs Showcase",
        "1:1 Career Session + Priority Interview Track",
      ],
    },
  ];

  const pointsSystem = [
    { activity: "Complete onboarding, code of conduct & personal goal", points: 15, limit: "Once" },
    { activity: "Attend a monthly cohort skill session", points: 5, limit: "Max 15 pts" },
    { activity: "Submit monthly reflection on time", points: 5, limit: "Max 15 pts" },
    { activity: "Publish an approved beginner cyber explainer / resource", points: 10, limit: "Max 4" },
    { activity: "Support another ambassador's approved event", points: 10, limit: "Max 3" },
    { activity: "Create a reusable resource accepted by RedDoraLabs", points: 20, limit: "Max 2" },
    { activity: "Run a campus cyber awareness session (up to 20 attendees)", points: 25, limit: "Max 2" },
    { activity: "Lead a campus workshop or community event (21+ attendees)", points: 40, limit: "Max 2" },
    { activity: "Opt-in attendee who attends a paid public workshop", points: 2, limit: "Per attendee · Max 20/event" },
    { activity: "Qualified opt-in business intro converting to paid engagement", points: 50, limit: "Max 2" },
  ];

  const benefits = [
    {
      icon: Award,
      title: "Verifiable Credentials",
      desc: "Earn certificates backed by a CIN-registered cybersecurity company and verifiable on reddoralabs.com/verify.",
    },
    {
      icon: Rocket,
      title: "Real Portfolio Artifacts",
      desc: "Leave with published explainers, documented event recaps, and reviewed technical community projects — not empty promises.",
    },
    {
      icon: Briefcase,
      title: "Priority Interview Track",
      desc: "Top Community Leaders receive priority interview consideration for funded cybersecurity & AI internships.",
    },
    {
      icon: TrendingUp,
      title: "Founder & Team Feedback",
      desc: "Direct monthly sessions, resume reviews, and asynchronous feedback on your technical & leadership deliverables.",
    },
    {
      icon: Zap,
      title: "Early CTF & Lab Access",
      desc: "First access to RedDoraLabs hackathons, CTFs, bootcamps, and practitioner workshops before public release.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Guardrails",
      desc: "₹0 joining fee, exam-flexible hours (2–3 hrs/week), published points audit, and zero unpaid forced sales.",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!formData.agreed) {
      setSubmitError("Please confirm the program guidelines checkbox to submit.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Campus Ambassador S2] ${formData.fullName} — ${formData.college}`,
          from_name: "RedDoraLabs Ambassador Portal (Season 2)",
          name: formData.fullName,
          email: formData.email,
          whatsapp: formData.whatsapp,
          college: formData.college,
          course_year: formData.courseYear,
          preferred_track: formData.track,
          referral_source: formData.source,
          profile_url: formData.profileUrl || "Not provided",
          message: formData.pitch,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmittedSnapshot({
          name: formData.fullName,
          college: formData.college,
          track: formData.track,
        });
        setSubmitted(true);
        setFormData({
          fullName: "",
          email: "",
          whatsapp: "",
          college: "",
          courseYear: "",
          track: "Campus Builder",
          source: "WhatsApp / Direct",
          profileUrl: "",
          pitch: "",
          agreed: true,
        });
      } else {
        setSubmitError(
          "Could not submit right now. Please message us directly on WhatsApp or email prem@reddoralabs.com."
        );
      }
    } catch {
      setSubmitError(
        "Network error while submitting. Please connect on WhatsApp (+91 96996 46517) so we don't miss your application."
      );
    } finally {
      setLoading(false);
    }
  };

  const confirmWhatsAppUrl = submittedSnapshot
    ? `${WHATSAPP_BASE}?text=${encodeURIComponent(
        `Hi RedDoraLabs Team! I just submitted my Campus Ambassador Season 2 application.\nName: ${submittedSnapshot.name}\nCollege: ${submittedSnapshot.college}\nTrack: ${submittedSnapshot.track}`
      )}`
    : `${WHATSAPP_BASE}?text=${encodeURIComponent(
        "Hi RedDoraLabs! I have a question about Campus Ambassador Season 2."
      )}`;

  return (
    <main className="min-h-screen bg-[#050508] pt-28 pb-20 relative overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-[0.04] pointer-events-none" />
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-40 right-1/4 w-[500px] h-[500px] bg-secondary/8 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/25 rounded-full mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <Crown className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
            Season 2: The Next Wave — Applications Live
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.55 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6"
        >
          Build the Cyber Community{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            On Your Campus
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.55 }}
          className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-9 leading-relaxed"
        >
          Join RedDoraLabs Campus Ambassador Season 2 (Jan–Mar 2027). Host cyber
          sessions, create real technical proof-of-work, earn verifiable
          credentials, and gain priority access to apply for limited paid
          assignments or performance-based internships — with{" "}
          <strong className="text-zinc-200">zero joining fee</strong>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#apply"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-secondary text-white font-bold px-8 py-4 rounded-full text-base sm:text-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.35)] transition-all duration-300 group"
          >
            Apply for Season 2 — Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#tracks"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zinc-800 bg-[#0d0d15]/80 text-zinc-300 hover:text-white hover:border-primary/40 text-sm font-medium transition-all"
          >
            Explore Tracks &amp; Rewards
          </a>
        </motion.div>

        <p className="text-xs sm:text-sm text-zinc-500 font-mono mt-5">
          Rolling Shortlists · Round 1 Closes 5 Jan 2027 · Cohort: 30–50 Selected Leaders
        </p>
      </section>

      {/* Quick Stats */}
      <section className="max-w-5xl mx-auto px-6 mb-20 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "12 Weeks", label: "Jan – Mar 2027" },
            { value: "2–3 hrs/wk", label: "Exam-Flexible" },
            { value: "₹0", label: "Zero Fee · No Buying" },
            { value: "100%", label: "Remote & Pan-India" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="glass p-6 rounded-2xl text-center border border-zinc-800/50"
            >
              <div className="text-2xl font-extrabold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Student Guardrails Trust Strip */}
      <section className="max-w-5xl mx-auto px-6 mb-20 relative z-10">
        <div className="glass-cyan rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Built on Student Trust — Zero Gimmicks
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                No registration fee, no mandatory course purchases, no forced daily posting
                quotas, and no unpaid cold sales. All security sessions strictly follow ethical,
                authorized practices.
              </p>
            </div>
          </div>
          <a
            href="#apply"
            className="shrink-0 text-xs font-mono font-bold uppercase tracking-wider text-primary hover:underline"
          >
            Jump to Form →
          </a>
        </div>
      </section>

      {/* 3 Tracks */}
      <section id="tracks" className="max-w-6xl mx-auto px-6 mb-20 relative z-10">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary block mb-2">
            Pick Your Strength
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            3 Season 2 Tracks
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Every ambassador chooses one primary track aligned with their strengths — and
            can collaborate across campuses throughout the 12 weeks.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tracks.map((track, i) => (
            <motion.div
              key={track.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`glass p-7 rounded-3xl border ${track.accent} transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-5">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center ${track.iconStyle}`}
                >
                  <track.icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500">
                  {track.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{track.title}</h3>
              <ul className="space-y-3">
                {track.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Join */}
      <section className="max-w-6xl mx-auto px-6 mb-20 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            What You Actually Gain
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto text-sm sm:text-base">
            Tangible artifacts, verified credentials, and fair opportunities from a Private Limited Company
            cybersecurity startup.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="glass p-6 rounded-2xl border border-zinc-800/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 12-Week Rhythm */}
      <section className="max-w-6xl mx-auto px-6 mb-20 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Season 2 Sprint Roadmap
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Structured 3-week sprints with one concise weekly check-in and one live 60-minute
            community session each month — designed to fit around college exams.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sprints.map((item, i) => (
            <motion.div
              key={item.phase}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`glass p-6 rounded-2xl border ${
                item.live ? "border-primary/40 bg-primary/5" : "border-zinc-800/50"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-primary uppercase">
                  {item.phase}
                </span>
                {item.live && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Paid Assignments & Internship Policy */}
      <section className="max-w-5xl mx-auto px-6 mb-20 relative z-10">
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="glass p-8 sm:p-10 rounded-3xl border border-emerald-500/25 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 block">
                  Selection-Based Opportunities
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Paid Assignments &amp; Performance-Based Internships
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl mb-6">
              Ambassadors may be invited to take on paid assignments or apply for a
              performance-based internship. Opportunities are limited and subject to
              selection. Before accepting any work, students will receive the
              responsibilities, criteria, compensation, and payment schedule in
              writing. Joining the ambassador program does not guarantee paid work or
              income.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#050508]/70 border border-zinc-800/80 text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Limited &amp; Selection-Based</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#050508]/70 border border-zinc-800/80 text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Written Terms Before Work</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#050508]/70 border border-zinc-800/80 text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No Guaranteed Paid Income</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Tier System */}
      <section className="max-w-6xl mx-auto px-6 mb-20 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Recognition Tiers
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Earn verified points through weekly contributions and campus impact. Thresholds are
            practical and auditable on a shared cohort leaderboard.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`relative glass rounded-3xl border ${tier.borderColor} overflow-hidden`}
            >
              <div className={`h-1.5 bg-gradient-to-r ${tier.bar} w-full`} />
              <div className="p-6">
                <div className="text-3xl mb-3">{tier.emoji}</div>
                <h3 className="text-xl font-extrabold text-white mb-1">{tier.name}</h3>
                <p className="text-xs text-zinc-500 font-mono mb-5">{tier.points}</p>
                <ul className="space-y-2.5">
                  {tier.rewards.map((reward) => (
                    <li key={reward} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-xs sm:text-sm text-zinc-300">{reward}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Verified Points System */}
      <section className="max-w-4xl mx-auto px-6 mb-20 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Verified Points Rubric
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Zero points for spam or inflated numbers. Every submission is verified weekly with
            published caps.
          </p>
        </div>

        <div className="glass rounded-3xl border border-zinc-800/50 overflow-hidden">
          {pointsSystem.map((item, i) => (
            <div
              key={item.activity}
              className={`flex items-center justify-between gap-4 px-6 py-4 ${
                i !== pointsSystem.length - 1 ? "border-b border-zinc-800/40" : ""
              } hover:bg-white/[0.02] transition-colors`}
            >
              <div>
                <span className="text-sm text-zinc-200 block">{item.activity}</span>
                <span className="text-[11px] font-mono text-zinc-500">{item.limit}</span>
              </div>
              <span
                className={`font-mono text-sm font-bold shrink-0 ${
                  item.points >= 25
                    ? "text-yellow-400"
                    : item.points >= 15
                    ? "text-primary"
                    : "text-zinc-300"
                }`}
              >
                +{item.points} pts
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 mb-20 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Season 2 Key Dates
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { date: "19 Dec 2026", event: "Applications Open (Live)", status: "live" },
            { date: "5 Jan 2027", event: "Round 1 Deadline", status: "upcoming" },
            { date: "8 Jan 2027", event: "Cohort Kickoff & Offer Letters", status: "upcoming" },
            { date: "Jan – Mar 2027", event: "12-Week Season 2", status: "upcoming" },
          ].map((item, i) => (
            <motion.div
              key={item.event}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`glass p-6 rounded-2xl border ${
                item.status === "live" ? "border-primary/40 bg-primary/5" : "border-zinc-800/50"
              } text-center`}
            >
              {item.status === "live" && (
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse mx-auto mb-3" />
              )}
              <div className="text-lg font-extrabold text-white">{item.date}</div>
              <div className="text-xs text-zinc-400 font-mono uppercase tracking-wider mt-1">
                {item.event}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Instant Application Form */}
      <section id="apply" className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="relative rounded-3xl overflow-hidden border border-primary/20 bg-[#0d0d15]/90 p-6 sm:p-10 md:p-12">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

          <div className="relative z-10">
            <div className="text-center mb-8">
              <Trophy className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Apply for Campus Ambassador — Season 2
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto">
                Takes under 60 seconds. Rolling shortlists go out weekly before the{" "}
                <strong className="text-zinc-200">5 Jan 2027</strong> cutoff.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8 px-4 flex flex-col items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Season 2 Application Submitted!
                </h3>
                <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
                  We&apos;ve received your details. Shortlisted applicants receive rolling emails
                  and WhatsApp onboarding invites within 48–72 hours.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                  <a
                    href={confirmWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold hover:shadow-[0_0_24px_rgba(0,212,255,0.3)] transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Ping Coordinator on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-sm font-medium transition-colors"
                  >
                    Submit another application
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fullName"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@college.edu"
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="whatsapp"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      id="whatsapp"
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="college"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      College / University &amp; City *
                    </label>
                    <input
                      id="college"
                      type="text"
                      required
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      placeholder="e.g. DY Patil University, Navi Mumbai"
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="courseYear"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      Degree &amp; Year *
                    </label>
                    <input
                      id="courseYear"
                      type="text"
                      required
                      value={formData.courseYear}
                      onChange={(e) => setFormData({ ...formData, courseYear: e.target.value })}
                      placeholder="B.Tech CSE · 2nd Year"
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="track"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      Primary Track *
                    </label>
                    <select
                      id="track"
                      value={formData.track}
                      onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary/60 transition-colors cursor-pointer"
                    >
                      <option value="Campus Builder">Campus Builder (Events &amp; Clubs)</option>
                      <option value="Cyber Creator">Cyber Creator (Content &amp; Reels)</option>
                      <option value="Community Connector">Community Connector (Growth &amp; Leads)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="source"
                      className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      Where did you hear?
                    </label>
                    <select
                      id="source"
                      value={formData.source}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                      className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary/60 transition-colors cursor-pointer"
                    >
                      <option value="Unstop">Unstop</option>
                      <option value="Internshala">Internshala</option>
                      <option value="WhatsApp / Direct">WhatsApp Group / Friend</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Campus / Event">College Club / Event</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="profileUrl"
                    className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                  >
                    LinkedIn / GitHub / Portfolio Link (Optional)
                  </label>
                  <input
                    id="profileUrl"
                    type="url"
                    value={formData.profileUrl}
                    onChange={(e) => setFormData({ ...formData, profileUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/your-profile"
                    className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="pitch"
                    className="text-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider"
                  >
                    Why do you want to lead Season 2 on your campus? *
                  </label>
                  <textarea
                    id="pitch"
                    required
                    rows={3}
                    value={formData.pitch}
                    onChange={(e) => setFormData({ ...formData, pitch: e.target.value })}
                    placeholder="Tell us in 2–3 sentences about your clubs, skills, or 1 cybersecurity activity you'd love to run at your college..."
                    className="w-full bg-[#050508] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-zinc-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.agreed}
                    onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                    className="mt-0.5 accent-cyan-400"
                  />
                  <span>
                    I understand the program has a <strong className="text-zinc-200">₹0 fee</strong>,
                    takes ~2–3 hrs/week (flexible around exams), and prohibits unauthorized
                    security testing or spam.
                  </span>
                </label>

                {submitError && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 items-center pt-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:flex-1 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl hover:shadow-[0_0_24px_rgba(0,212,255,0.3)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Season 2 Application
                        <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>

                  <a
                    href={confirmWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-4 rounded-xl border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" />
                    Questions? WhatsApp
                  </a>
                </div>
              </form>
            )}

            <p className="text-[11px] text-zinc-600 font-mono text-center mt-8">
              Reddora Labs Private Limited · CIN: U62099MR2026PTC478260
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
