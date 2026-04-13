"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Binary,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Loader2,
  Mail,
  Monitor,
  Server,
  TriangleAlert,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { SectionWrapper } from "@/components/section-wrapper";
import { navItems, portfolioData } from "@/data/portfolio-data";

const cardClass =
  "rounded-2xl border border-slate-300 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5";

/** Formspree form endpoint — see https://formspree.io/ */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpwydgoo";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactFieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

function validateContactFields(name: string, email: string, message: string): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (!name) {
    errors.name = "Please enter your name.";
  }
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!message) {
    errors.message = "Please tell me how I can help you.";
  }
  return errors;
}

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("hero");
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [typedRole, setTypedRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 },
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const contactLinks = useMemo(
    () => [
      { icon: Mail, label: "Email", href: `mailto:${portfolioData.email}` },
      { icon: ExternalLink, label: "LinkedIn", href: portfolioData.linkedin },
    ],
    [],
  );

  useEffect(() => {
    const currentRole = portfolioData.roleVariants[roleIndex];
    const timeout = setTimeout(
      () => {
        if (charIndex < currentRole.length) {
          setTypedRole(currentRole.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
          return;
        }
        setTimeout(() => {
          setTypedRole("");
          setCharIndex(0);
          setRoleIndex((prev) => (prev + 1) % portfolioData.roleVariants.length);
        }, 1400);
      },
      charIndex < currentRole.length ? 65 : 0,
    );

    return () => clearTimeout(timeout);
  }, [charIndex, roleIndex]);

  const heroTech = ["JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js", "Node.js", "Python", "PHP", "Laravel"];
  const skillIconMap = {
    frontend: Monitor,
    backend: Server,
    devops: Cloud,
    language: Binary,
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    const errors = validateContactFields(name, email, message);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormState("idle");
      setStatusMessage("");
      return;
    }

    setFieldErrors({});
    setFormState("loading");
    setStatusMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      let result: Record<string, unknown> = {};
      try {
        result = (await response.json()) as Record<string, unknown>;
      } catch {
        // non-JSON response
      }

      if (response.ok) {
        setFormState("success");
        setStatusMessage("Thanks! Your message has been sent.");
        formElement.reset();
        return;
      }

      const nextFieldErrors: ContactFieldErrors = {};
      const apiErrors = result.errors;
      if (apiErrors && typeof apiErrors === "object" && !Array.isArray(apiErrors)) {
        for (const key of ["name", "email", "message"] as const) {
          const val = (apiErrors as Record<string, unknown>)[key];
          if (typeof val === "string") nextFieldErrors[key] = val;
        }
      }
      if (Object.keys(nextFieldErrors).length > 0) {
        setFieldErrors(nextFieldErrors);
      }

      const msg =
        typeof result.error === "string" && result.error
          ? result.error
          : "We could not send your message. Please try again or use the email link above.";
      setFormState("error");
      setStatusMessage(msg);
    } catch {
      setFormState("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-16 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-400/8 blur-3xl dark:bg-cyan-300/10" />
      </div>

      <header className="sticky top-4 z-50 mx-auto mb-4 flex w-[min(95%,72rem)] items-center justify-between rounded-full border border-slate-300 bg-white px-4 py-2 backdrop-blur-xl dark:border-white/10 dark:bg-black/35 md:px-6">
        <a href="#hero" className="text-sm font-semibold tracking-wide text-foreground">
          FK
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-3 py-1.5 text-sm transition ${
                activeSection === item.id
                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-foreground/80 dark:hover:bg-white/30 dark:hover:text-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-[min(92%,72rem)]">
        <SectionWrapper id="hero" className="pt-8 pb-4 md:pt-10 md:pb-2">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <motion.p
                className="mb-4 text-sm tracking-[0.15em] text-slate-700 uppercase dark:text-foreground/60"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {typedRole}
                <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-indigo-500 align-middle" />
              </motion.p>
              <motion.h1
                className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                {portfolioData.name}
              </motion.h1>
              <motion.p
                className="mt-5 max-w-2xl text-lg text-slate-800 md:text-xl dark:text-foreground/75"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {portfolioData.intro}
              </motion.p>
              <motion.p
                className="mt-4 max-w-2xl rounded-xl border border-indigo-400 bg-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-950 shadow-sm dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-200"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
              >
                {portfolioData.valueHook}
              </motion.p>
              {/* <motion.p
                className="mt-3 max-w-2xl text-sm text-foreground/70"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 }}
              >
                {portfolioData.motivation}
              </motion.p> */}
              <motion.div
                className="mt-7 flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 }}
              >
                <a
                  href="#projects"
                  className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.03] hover:bg-indigo-500"
                >
                  View Work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-800 backdrop-blur transition hover:scale-[1.03] hover:bg-slate-100 dark:border-foreground/15 dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10"
                >
                  Contact
                </a>
              </motion.div>
              <div className="mt-6 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {portfolioData.heroStats.map((stat) => (
                  <article
                    key={stat.label}
                    className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-center backdrop-blur dark:border-white/15 dark:bg-white/10"
                  >
                    <p className="text-xl font-bold text-indigo-600 dark:text-indigo-300">{stat.value}</p>
                    <p className="mt-1 text-xs text-slate-700 dark:text-foreground/70">{stat.label}</p>
                  </article>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className={`${cardClass} relative overflow-hidden p-5`}
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <pre className="rounded-xl bg-slate-900/90 p-4 text-xs leading-6 text-cyan-100">
                <code>{`const focus = {\n  ux: "clean + fast",\n  backend: "scalable systems",\n  outcome: "measurable impact"\n};`}</code>
              </pre>
              <div className="mt-4 flex flex-wrap gap-2">
                {heroTech.map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800 dark:border-white/15 dark:bg-white/10 dark:text-foreground"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </SectionWrapper>

        <SectionWrapper id="about" className="pt-2">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-foreground">About Me</h2>
          <div className={`${cardClass} mt-6 w-full`}>
            <div className="text-slate-800 dark:text-foreground/80">
              {portfolioData.aboutNarrative.map((paragraph) => (
                <p key={paragraph} className="leading-8">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-indigo-300/35 bg-indigo-500/8 p-4 dark:border-indigo-400/20">
              <h3 className="text-sm font-semibold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
                What I Specialize In
              </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-800 dark:text-foreground/80">
                {portfolioData.specializations.map((point) => (
                  <li key={point}>
                    <strong>-</strong> {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {portfolioData.credibilityHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-white/15 dark:bg-white/10 dark:text-foreground/85"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper id="skills" className="pt-1">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-foreground">Skills</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {portfolioData.skillGroups.map((group) => (
              <motion.article
                key={group.title}
                whileHover={{ y: -4 }}
                className={`${cardClass} border border-indigo-300 dark:border-indigo-400/20`}
                aria-label={`${group.title} skills`}
              >
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = skillIconMap[group.icon];
                    return (
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                        <Icon size={18} />
                      </span>
                    );
                  })()}
                  <h3 className="font-semibold">{group.title}</h3>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800 dark:border-white/20 dark:bg-white/10 dark:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="projects">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-foreground">Projects</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <motion.article
                key={project.name}
                whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className={`${cardClass} flex flex-col`}
              >
                <div className="mb-4 overflow-hidden rounded-xl border border-slate-300/50 dark:border-white/15">
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    width={1200}
                    height={675}
                    className="h-48 w-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-foreground">{project.name}</h3>
                <p className="mt-3 flex-1 text-sm text-slate-800 dark:text-foreground/75">{project.description}</p>
                <p className="mt-3 rounded-lg border border-indigo-400 bg-indigo-200 px-3 py-2 text-xs font-bold text-indigo-950 shadow-sm dark:border-indigo-300/35 dark:bg-indigo-500/10 dark:text-indigo-200">
                  {project.context}
                </p>
                <p className="mt-3 rounded-lg border border-emerald-400 bg-emerald-200 px-3 py-2 text-xs font-bold text-emerald-950 shadow-sm dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
                  {project.result}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={`${project.name}-${item}`}
                      className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-foreground/10 dark:bg-transparent dark:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-4 text-sm text-slate-800 dark:text-foreground">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="hover:text-indigo-400">
                      GitHub
                    </a>
                  )}
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="hover:text-indigo-400">
                    Live Demo
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="work">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-foreground">How I Work</h2>
          <div className={`${cardClass} mt-6 w-full`}>
            <p className="leading-8 text-slate-800 dark:text-foreground/80">{portfolioData.howIWork}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {portfolioData.workPrinciples.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-300 bg-white p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <p className="font-semibold text-indigo-700 dark:text-indigo-300">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-800 dark:text-foreground/75">{item.detail}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 border-l-4 border-indigo-500/70 pl-4 text-sm leading-7 text-slate-800 dark:text-foreground/85">
              <strong>Engagement fit:</strong> {portfolioData.engagementModel}
            </p>
          </div>
        </SectionWrapper>

        <SectionWrapper id="contact" className="pb-24">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-foreground">Contact</h2>
          <p className="mt-4 text-slate-800 dark:text-foreground/75">Let&apos;s build something meaningful together.</p>
          <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-300">
            Available for freelance and contract engagements.
          </p>
          <p className="mt-2 text-sm text-slate-700 dark:text-foreground/70">
            Prefer email? Reach me directly at{" "}
            <a href={`mailto:${portfolioData.email}`} className="text-indigo-500 hover:underline">
              {portfolioData.email}
            </a>
            .
          </p>
          <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            {contactLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                className={`${cardClass} flex items-center gap-3 transition hover:-translate-y-1`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </a>
            ))}
          </div>
          <form
            className={`${cardClass} mt-6 space-y-4`}
            aria-label="Contact form"
            noValidate
            onSubmit={handleContactSubmit}
          >
            <label className="block text-sm font-medium text-slate-800 dark:text-foreground" htmlFor="contact-name">
              Name <span className="text-rose-600 dark:text-rose-400">*</span>
              <input
                id="contact-name"
                className={`mt-2 w-full rounded-xl border bg-white px-3 py-2 text-slate-900 outline-none dark:bg-transparent dark:text-foreground ${
                  fieldErrors.name
                    ? "border-rose-500 focus:border-rose-500 dark:border-rose-400/70 dark:focus:border-rose-400"
                    : "border-slate-300 focus:border-indigo-500 dark:border-foreground/15 dark:focus:border-indigo-400"
                }`}
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                aria-required="true"
                aria-invalid={fieldErrors.name ? "true" : undefined}
                aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                onChange={() => setFieldErrors((prev) => ({ ...prev, name: undefined }))}
              />
              {fieldErrors.name && (
                <p id="contact-name-error" className="mt-1.5 text-sm text-rose-600 dark:text-rose-400" role="alert">
                  {fieldErrors.name}
                </p>
              )}
            </label>
            <label className="block text-sm font-medium text-slate-800 dark:text-foreground" htmlFor="contact-email">
              Email <span className="text-rose-600 dark:text-rose-400">*</span>
              <input
                id="contact-email"
                className={`mt-2 w-full rounded-xl border bg-white px-3 py-2 text-slate-900 outline-none dark:bg-transparent dark:text-foreground ${
                  fieldErrors.email
                    ? "border-rose-500 focus:border-rose-500 dark:border-rose-400/70 dark:focus:border-rose-400"
                    : "border-slate-300 focus:border-indigo-500 dark:border-foreground/15 dark:focus:border-indigo-400"
                }`}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                aria-required="true"
                aria-invalid={fieldErrors.email ? "true" : undefined}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                onChange={() => setFieldErrors((prev) => ({ ...prev, email: undefined }))}
              />
              {fieldErrors.email && (
                <p id="contact-email-error" className="mt-1.5 text-sm text-rose-600 dark:text-rose-400" role="alert">
                  {fieldErrors.email}
                </p>
              )}
            </label>
            <label className="block text-sm font-medium text-slate-800 dark:text-foreground" htmlFor="contact-message">
              How can I help you <span className="text-rose-600 dark:text-rose-400">*</span>
              <textarea
                id="contact-message"
                className={`mt-2 h-32 w-full rounded-xl border bg-white px-3 py-2 text-slate-900 outline-none dark:bg-transparent dark:text-foreground ${
                  fieldErrors.message
                    ? "border-rose-500 focus:border-rose-500 dark:border-rose-400/70 dark:focus:border-rose-400"
                    : "border-slate-300 focus:border-indigo-500 dark:border-foreground/15 dark:focus:border-indigo-400"
                }`}
                name="message"
                placeholder="Describe your project, timeline, or question…"
                aria-required="true"
                aria-invalid={fieldErrors.message ? "true" : undefined}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                onChange={() => setFieldErrors((prev) => ({ ...prev, message: undefined }))}
              />
              {fieldErrors.message && (
                <p id="contact-message-error" className="mt-1.5 text-sm text-rose-600 dark:text-rose-400" role="alert">
                  {fieldErrors.message}
                </p>
              )}
            </label>
            <button
              type="submit"
              disabled={formState === "loading"}
              className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              {formState === "loading" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </span>
              ) : (
                "Send Message"
              )}
            </button>
            {formState === "success" && (
              <p className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-300">
                <CheckCircle2 size={16} />
                {statusMessage}
              </p>
            )}
            {formState === "error" && (
              <p className="inline-flex items-center gap-2 text-sm text-rose-600 dark:text-rose-300">
                <TriangleAlert size={16} />
                {statusMessage}
              </p>
            )}
          </form>
        </SectionWrapper>
      </main>
    </div>
  );
}
