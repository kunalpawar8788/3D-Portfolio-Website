import { AnimatePresence, motion, useInView } from "framer-motion";
import { Suspense, lazy, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiAlertCircle, FiArrowUpRight, FiCheckCircle, FiDownload, FiMail, FiPhone, FiSend } from "react-icons/fi";

import ConfettiBlast from "../components/ConfettiBlast";
import MagneticButton from "../components/MagneticButton";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";
import { useWebGLSupport } from "../hooks/useWebGLSupport";
import { submitContact } from "../utils/api";

const GlobeScene = lazy(() => import("../components/GlobeScene"));

const SUBJECTS = ["Project / Freelance Inquiry", "Job Opportunity", "Collaboration", "General Question"];
const MESSAGE_MAX = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = { name: "", email: "", subject: SUBJECTS[0], message: "", website: "" };

const validateField = (name, value) => {
  const trimmed = value.trim();
  switch (name) {
    case "name":
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name should be at least 2 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email.";
      if (!EMAIL_PATTERN.test(trimmed)) return "Please enter a valid email address.";
      return "";
    case "message":
      if (!trimmed) return "Please write a message.";
      if (trimmed.length < 10) return "Message should be at least 10 characters.";
      if (trimmed.length > MESSAGE_MAX) return `Message should be under ${MESSAGE_MAX} characters.`;
      return "";
    default:
      return "";
  }
};

const CHANNELS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: FiPhone },
  { label: "GitHub", value: `@${profile.githubHandle}`, href: profile.github, icon: FaGithub, external: true },
  { label: "LinkedIn", value: "Kunal Pawar", href: profile.linkedin, icon: FaLinkedinIn, external: true },
];

const Field = ({ id, label, error, children, hint }) => (
  <div>
    <div className="mb-2 flex items-center justify-between">
      <label htmlFor={id} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      {hint}
    </div>
    {children}
    <AnimatePresence>
      {error && (
        <motion.p
          id={`${id}-error`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
        >
          <FiAlertCircle aria-hidden="true" /> {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

const ContactSection = () => {
  const sectionRef = useRef(null);
  const submitRef = useRef(null);
  const nearView = useInView(sectionRef, { once: true, margin: "400px 0px" });
  const inView = useInView(sectionRef, { amount: 0.05 });
  const webgl = useWebGLSupport();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [confetti, setConfetti] = useState(null);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    if (status.type === "error") setStatus({ type: "idle", message: "" });
  };

  const onBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      message: validateField("message", form.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = Object.keys(nextErrors).find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      setStatus({ type: "error", message: "Please fix the highlighted fields." });
      return;
    }

    // Honeypot: real visitors never see or fill this field.
    if (form.website) {
      setStatus({ type: "success", message: "Thanks! Your message has been sent." });
      setForm(initialForm);
      return;
    }

    try {
      setStatus({ type: "loading", message: "" });
      await submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        message: `[${form.subject}] ${form.message.trim()}`,
      });
      setStatus({ type: "success", message: "Thanks! Your message has been sent. I'll get back to you soon." });
      setForm(initialForm);
      setTouched({});
      setErrors({});
      const rect = submitRef.current?.getBoundingClientRect();
      setConfetti(
        rect
          ? { x: Math.round(rect.left + rect.width / 2), y: Math.round(rect.top + rect.height / 2) }
          : { x: window.innerWidth / 2, y: window.innerHeight / 2 }
      );
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
    }
  };

  const loading = status.type === "loading";

  return (
    <section id="contact" ref={sectionRef} className="section overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[50rem] w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="08 · Contact"
          title="Let's build something intelligent"
          subtitle="Have a role, a project or an idea involving AI or full stack work? Send a message and I'll get back to you."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="flex flex-col">
            <ul className="grid gap-3 sm:grid-cols-2">
              {CHANNELS.map((channel, index) => {
                const Icon = channel.icon;
                return (
                  <motion.li
                    key={channel.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.07 }}
                  >
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="glass glow-border group flex items-center gap-4 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/25 to-violet/25 text-sky-200 transition-colors group-hover:text-white">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-[0.16em] text-slate-500">{channel.label}</span>
                        <span className="block truncate text-sm text-slate-200">{channel.value}</span>
                      </span>
                      <FiArrowUpRight className="ml-auto shrink-0 text-slate-500 transition group-hover:text-sky-300" aria-hidden="true" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <a
              href={profile.resume}
              download="Kunal_Pawar_Resume.pdf"
              className="glass glow-border group mt-3 flex items-center justify-between gap-4 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <span>
                <span className="block font-display text-white">Download my resume</span>
                <span className="block text-sm text-slate-400">PDF · experience, skills and projects</span>
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet text-white">
                <FiDownload aria-hidden="true" />
              </span>
            </a>

            <div className="relative mt-6 hidden min-h-[320px] flex-1 sm:block">
              {nearView && webgl ? (
                <Suspense fallback={null}>
                  <GlobeScene className="absolute inset-0" active={inView} />
                </Suspense>
              ) : (
                <div className="fallback-orb absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden="true" />
              )}
              <p className="pointer-events-none absolute bottom-2 left-0 font-mono text-xs text-slate-500">
                Based in {profile.location} · drag to rotate
              </p>
            </div>
          </div>

          <motion.form
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="glass-strong glow-border relative space-y-5 self-start rounded-[2rem] p-6 md:p-9"
            aria-describedby="contact-status"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Name" error={touched.name && errors.name}>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={onChange}
                  onBlur={onBlur}
                  className="field"
                  placeholder="Your name"
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? "contact-name-error" : undefined}
                  required
                />
              </Field>
              <Field id="contact-email" label="Email" error={touched.email && errors.email}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={form.email}
                  onChange={onChange}
                  onBlur={onBlur}
                  className="field"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? "contact-email-error" : undefined}
                  required
                />
              </Field>
            </div>

            <Field id="contact-subject" label="What's this about?">
              <select id="contact-subject" name="subject" value={form.subject} onChange={onChange} className="field appearance-none">
                {SUBJECTS.map((subject) => (
                  <option key={subject} value={subject} className="bg-ink-900">
                    {subject}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="contact-message"
              label="Message"
              error={touched.message && errors.message}
              hint={
                <span className={`font-mono text-xs ${form.message.length > MESSAGE_MAX ? "text-red-300" : "text-slate-500"}`}>
                  {form.message.length}/{MESSAGE_MAX}
                </span>
              }
            >
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={onChange}
                onBlur={onBlur}
                className="field resize-y"
                placeholder="Tell me about the role, project or idea..."
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={touched.message && errors.message ? "contact-message-error" : undefined}
                required
              />
            </Field>

            {/* Honeypot field for bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
            </div>

            <div id="contact-status" role="status" aria-live="polite" className="min-h-[1.5rem]">
              <AnimatePresence mode="wait">
                {(status.type === "success" || status.type === "error") && (
                  <motion.p
                    key={status.type + status.message}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                        : "border-red-400/30 bg-red-400/10 text-red-200"
                    }`}
                  >
                    {status.type === "success" ? <FiCheckCircle className="mt-0.5 shrink-0" /> : <FiAlertCircle className="mt-0.5 shrink-0" />}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <MagneticButton
              ref={submitRef}
              type="submit"
              variant="primary"
              strength={0.15}
              disabled={loading}
              className="w-full !py-4 text-base disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <FiSend aria-hidden="true" /> Send message
                </>
              )}
            </MagneticButton>
          </motion.form>
        </div>
      </div>
      {confetti && <ConfettiBlast x={confetti.x} y={confetti.y} onComplete={() => setConfetti(null)} />}
    </section>
  );
};

export default ContactSection;
