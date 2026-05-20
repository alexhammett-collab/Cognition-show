"use client";
import { motion, useMotionValue, useTransform, animate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Code2, GitBranch, Bug, FileSearch, Workflow, Rocket, ShieldCheck,
  Database, TerminalSquare, Cpu, Users, Bell, Layers, Radar, Lock, ArrowUpRight, Sparkles,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Animation primitives
   ───────────────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function SplitWords({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-baseline pb-[0.15em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function CountUp({ to, duration = 2, suffix = "", prefix = "" }: { to: number; duration?: number; suffix?: string; prefix?: string }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => `${prefix}${Math.round(v).toLocaleString()}${suffix}`);
  useEffect(() => {
    const controls = animate(mv, to, { duration, ease: EASE });
    return controls.stop;
  }, [to, duration, mv]);
  return <motion.span>{rounded}</motion.span>;
}

function MeshBackdrop({ intense = false }: { intense?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="blob blob-a" style={{ width: "55vw", height: "55vw", left: "-10%", top: "-10%", background: intense ? "rgba(34,0,255,0.25)" : "rgba(34,0,255,0.14)" }} />
      <div className="blob blob-b" style={{ width: "45vw", height: "45vw", right: "-10%", top: "10%", background: "rgba(255,90,30,0.10)" }} />
      <div className="blob blob-c" style={{ width: "50vw", height: "50vw", left: "20%", bottom: "-20%", background: "rgba(34,0,255,0.10)" }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Frame
   ───────────────────────────────────────────────────────────── */
function Frame({
  children,
  label,
  invertHeader = false,
}: {
  children: React.ReactNode;
  label: string;
  invertHeader?: boolean;
}) {
  const headerText = invertHeader ? "text-white/70" : "text-ink/55";
  const headerDot = invertHeader ? "bg-white" : "bg-accent";
  const logoSrc = invertHeader ? "/cognition-logo-white.png" : "/cognition-logo-black.png";
  return (
    <div className="relative w-full h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`flex items-center justify-between px-12 lg:px-20 pt-8 font-mono-label text-[11px] tracking-[0.25em] uppercase ${headerText} z-20`}
      >
        <div className="flex items-center gap-4 min-w-0">
          <span className={`w-2 h-2 rounded-full ${headerDot} animate-pulse`} />
          <img src={logoSrc} alt="Cognition" className="h-28 w-auto" />
        </div>
        <span className="hidden md:block">{label}</span>
        <span className="hidden md:block">Devin · Virtual Software Engineer</span>
      </motion.div>

      <div className="flex-1 min-h-0 relative">{children}</div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className={`flex items-center justify-between px-12 lg:px-20 pb-6 font-mono-label text-[10px] tracking-[0.3em] uppercase ${headerText} z-20`}
      >
        <span>cognition.ai</span>
        <span className="flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-current animate-pulse" />
          Live demo at the booth
        </span>
      </motion.div>
    </div>
  );
}

/* ─────── 01 Hero ─────── */
export function HeroSlide() {
  return (
    <Frame label="01 / Introducing">
      <MeshBackdrop intense />
      <div className="absolute inset-0 blueprint-grid opacity-40" />
      <div className="relative z-10 h-full flex flex-col justify-center px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="flex items-center gap-3 mb-10 font-mono-label text-[11px] tracking-[0.3em] uppercase text-muted"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="inline-block h-px bg-ink/40"
          />
          The world's first
        </motion.div>

        <h1 className="font-sans font-medium text-ink leading-[0.88] tracking-tightest" style={{ fontSize: "clamp(64px, 10vw, 200px)" }}>
          <SplitWords text="Virtual" delay={0.2} />
          <br />
          <SplitWords text="Software" delay={0.35} />
          <br />
          <span className="italic font-serif text-accent">
            <SplitWords text="Engineer." delay={0.55} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
          className="mt-12 font-serif text-muted max-w-3xl"
          style={{ fontSize: "clamp(20px, 1.8vw, 32px)", lineHeight: 1.35 }}
        >
          Meet Devin — an autonomous AI teammate that plans, writes, tests and ships production code, end‑to‑end.
        </motion.p>

        {/* Floating accent badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
          className="absolute top-16 right-16 hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-white/60 backdrop-blur-sm font-mono-label text-[11px] tracking-[0.25em] uppercase text-accent"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 radar-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          Now shipping
        </motion.div>
      </div>
    </Frame>
  );
}

/* ─────── 02 What is Devin ─────── */
export function WhatIsDevinSlide() {
  const tiles = [
    { icon: Cpu, label: "Plans & reasons" },
    { icon: TerminalSquare, label: "Runs a real shell" },
    { icon: GitBranch, label: "Opens PRs" },
    { icon: ShieldCheck, label: "Works in your VPC" },
  ];
  return (
    <Frame label="02 / What is Devin">
      <MeshBackdrop />
      <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-2 gap-12 px-12 lg:px-20 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-mono-label text-[11px] tracking-[0.3em] uppercase text-accent mb-6"
          >
            Not a copilot.
          </motion.div>
          <h2 className="font-sans font-medium text-ink leading-[0.9] tracking-tightest" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
            <SplitWords text="A" delay={0.1} />{" "}
            <span className="italic font-serif text-accent">
              <SplitWords text="teammate." delay={0.25} />
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            className="mt-8 font-serif text-muted max-w-xl"
            style={{ fontSize: "clamp(18px, 1.4vw, 26px)", lineHeight: 1.4 }}
          >
            Devin reasons across a full codebase, plans multi‑step work, runs its own terminal, browser and editor — and delivers pull requests you can review.
          </motion.p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {tiles.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.1, ease: EASE }}
              className="rounded-2xl border border-line bg-white/80 backdrop-blur p-7 aspect-[5/4] flex flex-col justify-between float-card"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <motion.div
                animate={{ rotate: [0, 4, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
              >
                <Icon className="w-8 h-8 text-accent" strokeWidth={1.5} />
              </motion.div>
              <div className="text-ink text-2xl font-medium tracking-tight">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ─────── 03 Capabilities ─────── */
export function CapabilitiesSlide() {
  const caps = [
    { icon: Code2, t: "Write code", d: "Ship features across languages & stacks" },
    { icon: Bug, t: "Fix bugs", d: "Reproduce, root‑cause, patch and verify" },
    { icon: FileSearch, t: "Read codebases", d: "Million‑line repos, fully indexed" },
    { icon: Workflow, t: "Automate workflows", d: "Migrations, refactors, upgrades at scale" },
    { icon: Database, t: "Touch real systems", d: "DBs, cloud, CI/CD, browsers, APIs" },
    { icon: Rocket, t: "Ship to prod", d: "Tests, reviews, deploys end‑to‑end" },
  ];
  return (
    <Frame label="03 / Capabilities">
      <MeshBackdrop />
      <div className="relative z-10 h-full flex flex-col px-12 lg:px-20 py-10">
        <h2 className="font-sans font-medium text-ink leading-[0.92] tracking-tightest" style={{ fontSize: "clamp(44px, 6vw, 110px)" }}>
          <SplitWords text="What Devin" delay={0.1} />{" "}
          <span className="italic font-serif text-accent">
            <SplitWords text="does." delay={0.3} />
          </span>
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-0">
          {caps.map(({ icon: Icon, t, d }, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.09, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-line bg-white p-7 flex flex-col justify-between min-h-0 overflow-hidden"
            >
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-accent/10 blur-2xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, delay: i * 0.4 }}
              />
              <Icon className="w-10 h-10 text-accent relative z-10" strokeWidth={1.5} />
              <div className="relative z-10">
                <div className="text-ink text-3xl font-medium tracking-tight leading-tight">{t}</div>
                <div className="text-muted text-base mt-2 leading-snug">{d}</div>
              </div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 1 + i * 0.09, ease: EASE }}
                className="absolute bottom-0 left-0 right-0 h-px bg-accent origin-left"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ─────── 04 Use cases ─────── */
export function UseCasesSlide() {
  const cases = [
    { n: "01", t: "Backlog burndown", d: "Hand Devin Jira tickets. Get PRs back overnight." },
    { n: "02", t: "Legacy modernization", d: "Migrate frameworks, languages and infra at scale." },
    { n: "03", t: "Bug triage at scale", d: "Reproduce, root‑cause and fix from a stack trace." },
    { n: "04", t: "Test coverage", d: "Generate, run and maintain real test suites." },
    { n: "05", t: "Refactors & upgrades", d: "Codemod thousands of files with confidence." },
    { n: "06", t: "Integrations", d: "Wire new APIs, SDKs and internal services." },
  ];
  return (
    <Frame label="04 / Use cases">
      <MeshBackdrop />
      <div className="relative z-10 h-full flex flex-col px-12 lg:px-20 py-10">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <h2 className="font-sans font-medium text-ink leading-[0.92] tracking-tightest" style={{ fontSize: "clamp(44px, 6vw, 110px)" }}>
            <SplitWords text="Problems we" delay={0.1} />{" "}
            <span className="italic font-serif text-accent">
              <SplitWords text="solve." delay={0.35} />
            </span>
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="font-mono-label text-[11px] tracking-[0.3em] uppercase text-muted"
          >
            Where teams deploy Devin today
          </motion.div>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 flex-1 min-h-0">
          {cases.map(({ n, t, d }, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.08, ease: EASE }}
              className="relative flex items-start gap-6 py-5 group"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.5 + i * 0.08, ease: EASE }}
                className="absolute top-0 left-0 right-0 h-px bg-line origin-left"
              />
              <div className="font-mono-label text-accent text-sm pt-2 w-10">{n}</div>
              <div className="flex-1">
                <div className="text-ink text-3xl md:text-4xl font-medium tracking-tight">{t}</div>
                <div className="text-muted text-base mt-2 leading-snug">{d}</div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.2 + i * 0.08 }}
                className="self-center text-accent opacity-0 group-hover:opacity-100"
              >
                <ArrowUpRight className="w-5 h-5" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ─────── 05 Auto-Triage ─────── */
export function AutoTriageSlide() {
  const pillars = [
    { icon: Bell, t: "Always on call", d: "Monitors Slack, alerts and incidents 24/7." },
    { icon: Cpu, t: "Smarter each incident", d: "Continuously updating, team‑specific memory." },
    { icon: Layers, t: "Deduplicates noise", d: "Links related threads, recognises repeats." },
    { icon: Lock, t: "Built for security", d: "Sandboxed sub‑Devins, hardened against prompt‑injection." },
  ];
  return (
    <Frame label="05 / Auto‑Triage">
      <MeshBackdrop intense />
      <div className="absolute inset-0 blueprint-grid opacity-30" />
      <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-2 gap-10 px-12 lg:px-20 py-10 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-mono-label text-[11px] tracking-[0.3em] uppercase text-accent mb-6 flex items-center gap-3"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 radar-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            Devin Auto‑Triage
          </motion.div>
          <h2 className="font-sans font-medium text-ink leading-[0.9] tracking-tightest" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
            <SplitWords text="A self‑" delay={0.15} />
            <br />
            <span className="italic font-serif text-accent">
              <SplitWords text="maintaining" delay={0.35} />
            </span>
            <br />
            <SplitWords text="codebase." delay={0.55} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="mt-6 font-serif text-muted max-w-xl"
            style={{ fontSize: "clamp(16px, 1.3vw, 24px)", lineHeight: 1.4 }}
          >
            Devin watches your alerts and bug channels. When something breaks it investigates with your tools, connects related reports, and opens a PR — before on‑call sees the page.
          </motion.p>
          <div className="mt-6 flex gap-2 flex-wrap">
            {["Slack", "Linear", "GitHub", "PagerDuty", "Sentry", "Datadog"].map((x, i) => (
              <motion.span
                key={x}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.3 + i * 0.06 }}
                className="px-3.5 py-1.5 rounded-full border border-line bg-white text-ink/70 text-xs font-mono-label tracking-wide"
              >
                {x}
              </motion.span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 relative">
          {pillars.map(({ icon: Icon, t, d }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85, rotateZ: -2 }}
              animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease: EASE }}
              className="relative rounded-2xl border border-line bg-white p-6 flex flex-col gap-4 min-h-[180px] overflow-hidden float-card"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <motion.div
                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-accent/10 blur-2xl"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
              />
              <Icon className="w-7 h-7 text-accent relative z-10" strokeWidth={1.5} />
              <div className="relative z-10">
                <div className="text-ink text-xl font-medium tracking-tight leading-tight">{t}</div>
                <div className="text-muted text-sm mt-1.5 leading-snug">{d}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ─────── 06 Customers ─────── */
export function CustomersSlide() {
  const logos = [
    "Goldman Sachs", "Nubank", "Ramp", "MongoDB", "Citi", "Dell",
    "Lonely Planet", "Trafilea", "ANZ Bank", "Bilt", "Cisco", "Anthropic",
  ];
  return (
    <Frame label="06 / Customers">
      <MeshBackdrop />
      <div className="relative z-10 h-full flex flex-col px-12 lg:px-20 py-10">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-mono-label text-[11px] tracking-[0.3em] uppercase text-accent mb-6 flex items-center gap-2"
          >
            <Users className="w-3.5 h-3.5" /> Trusted by engineering leaders
          </motion.div>
          <h2 className="font-sans font-medium text-ink leading-[0.92] tracking-tightest" style={{ fontSize: "clamp(44px, 6vw, 110px)" }}>
            <SplitWords text="Shipping with" delay={0.1} />{" "}
            <span className="italic font-serif text-accent">
              <SplitWords text="the best." delay={0.35} />
            </span>
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 flex-1 min-h-0">
          {logos.map((l, i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.65, delay: 0.6 + i * 0.05, ease: EASE }}
              whileHover={{ scale: 1.04 }}
              className="rounded-xl border border-line bg-white flex items-center justify-center text-ink/80 text-xl md:text-2xl font-medium tracking-tight px-4 text-center"
            >
              {l}
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ─────── 07 Impact ─────── */
export function ImpactSlide() {
  const stats = [
    { num: 12, suffix: "×", v: "Faster ticket‑to‑PR" },
    { num: 70, suffix: "%", v: "Of backlog auto‑resolved" },
    { num: 24, suffix: "/7", v: "Always‑on engineering capacity" },
    { num: 1, suffix: "M+", v: "Lines of code shipped weekly" },
  ];
  return (
    <Frame label="07 / Impact">
      <MeshBackdrop />
      <div className="relative z-10 h-full flex flex-col justify-center px-12 lg:px-20 py-10">
        <h2 className="font-sans font-medium text-ink leading-[0.92] tracking-tightest" style={{ fontSize: "clamp(44px, 6vw, 110px)" }}>
          <SplitWords text="Real" delay={0.1} />{" "}
          <span className="italic font-serif text-accent">
            <SplitWords text="outcomes." delay={0.25} />
          </span>
        </h2>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.12, ease: EASE }}
              className="relative"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 + i * 0.12, ease: EASE }}
                className="h-px bg-ink origin-left mb-5"
              />
              <div className="font-sans font-medium text-accent tracking-tightest" style={{ fontSize: "clamp(56px, 7vw, 110px)", lineHeight: 1 }}>
                <CountUp to={s.num} duration={2 + i * 0.2} suffix={s.suffix} />
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.5 + i * 0.12 }}
                className="text-ink/80 text-lg md:text-xl mt-4 font-serif"
              >
                {s.v}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ─────── 08 CTA ─────── */
export function CTASlide() {
  return (
    <Frame label="08 / Visit us" invertHeader>
      <div className="absolute inset-0 bg-accent" />
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/3 -right-1/3 w-[80vw] h-[80vw] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 60%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/3 -left-1/4 w-[70vw] h-[70vw] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,0,0,0.25), transparent 60%)" }}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="relative z-10 h-full flex flex-col justify-center items-start px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-mono-label text-[11px] tracking-[0.3em] uppercase text-white/70 mb-8 flex items-center gap-3"
        >
          <Sparkles className="w-3.5 h-3.5" /> Stop by the booth
        </motion.div>
        <h2 className="font-sans font-medium text-white leading-[0.88] tracking-tightest" style={{ fontSize: "clamp(64px, 10vw, 200px)" }}>
          <SplitWords text="See Devin" delay={0.15} />
          <br />
          <SplitWords text="ship code." delay={0.35} />
          <br />
          <span className="italic font-serif">
            <SplitWords text="Live." delay={0.6} />
          </span>
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
          className="mt-12 flex items-center gap-5 text-white text-xl md:text-2xl"
        >
          <span className="font-mono-label tracking-wide">cognition.ai</span>
          <span className="w-px h-6 bg-white/40" />
          <span className="font-mono-label tracking-wide">devin.ai</span>
          <motion.span
            animate={{ x: [0, 6, 0], y: [0, -6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowUpRight className="w-7 h-7" />
          </motion.span>
        </motion.div>
      </div>
      <div className="absolute bottom-16 left-0 right-0 overflow-hidden py-4 border-t border-white/20">
        <div className="flex gap-12 whitespace-nowrap animate-marquee text-white font-sans font-medium text-2xl tracking-tight">
          {Array.from({ length: 3 }).flatMap((_, j) =>
            ["COGNITION", "DEVIN", "VIRTUAL SOFTWARE ENGINEER", "SHIPPING 24/7"].map((w, i) => (
              <span key={`${j}-${i}`} className="flex items-center gap-12">
                {w} <span className="opacity-50">✦</span>
              </span>
            ))
          )}
        </div>
      </div>
    </Frame>
  );
}
