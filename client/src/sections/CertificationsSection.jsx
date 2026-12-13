import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FiAward, FiExternalLink } from "react-icons/fi";

import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { profile } from "../data/portfolio";
import { CATEGORY_LABELS, CATEGORY_ORDER, fetchRemoteCertifications, mergeCertifications } from "../utils/certifications";

const CertificationsSection = () => {
  const [remote, setRemote] = useState({ source: "loading", items: [] });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let active = true;
    fetchRemoteCertifications().then((result) => {
      if (active) setRemote(result);
    });
    return () => {
      active = false;
    };
  }, []);

  const all = useMemo(() => mergeCertifications(remote.items), [remote.items]);
  const counts = useMemo(
    () => all.reduce((acc, cert) => ({ ...acc, [cert.category]: (acc[cert.category] || 0) + 1 }), {}),
    [all]
  );
  const filters = ["all", ...CATEGORY_ORDER.filter((key) => counts[key])];
  const visible = filter === "all" ? all : all.filter((cert) => cert.category === filter);
  const live = remote.source === "credly" && remote.items.length > 0;

  return (
    <section id="certifications" className="section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="06 · Certifications"
          title="Credentials & achievements"
          subtitle={`${all.length} certifications, ${counts.ai || 0} of them in AI and machine learning, plus cloud, data and AI infrastructure.`}
        />

        <div className="-mt-6 mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certifications">
            {filters.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  filter === key
                    ? "border-sky-400/50 bg-sky-400/10 text-white"
                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {CATEGORY_LABELS[key]}
                <span className="ml-2 font-mono text-xs text-slate-500">{key === "all" ? all.length : counts[key]}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {live && (
              <span className="flex items-center gap-2 text-xs text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                Synced from Credly
              </span>
            )}
            <a
              href={profile.linkedinCertifications || profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <FaLinkedin aria-hidden="true" className="text-[#0a66c2]" />
              See all on LinkedIn
            </a>
          </div>
        </div>

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((cert, index) => (
              <motion.li
                layout
                key={cert.title}
                initial={{ opacity: 0, y: 40, rotateX: -12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 900 }}
              >
                <TiltCard as="article" className="glass glow-border h-full overflow-hidden rounded-3xl p-6">
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: cert.color }}
                  />
                  <div className="relative z-10 flex h-full flex-col" style={{ transform: "translateZ(24px)" }}>
                    <div className="flex items-center justify-between gap-3">
                      {cert.image ? (
                        <img src={cert.image} alt="" loading="lazy" className="h-12 w-12 rounded-xl object-contain" />
                      ) : (
                        <span
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-ink-900/80 text-xl"
                          style={{ color: cert.color }}
                        >
                          <FiAward aria-hidden="true" />
                        </span>
                      )}
                      <div className="flex flex-col items-end gap-1">
                        {cert.category === "ai" && (
                          <span className="rounded-full border border-violet-400/40 bg-violet-400/10 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-violet-200">
                            AI
                          </span>
                        )}
                        <span className="font-mono text-xs text-slate-500">{cert.date}</span>
                      </div>
                    </div>
                    {cert.issuer && (
                      <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{cert.issuer}</p>
                    )}
                    <h3 className={`${cert.issuer ? "mt-2" : "mt-5"} font-display text-lg font-semibold leading-snug text-white`}>{cert.title}</h3>
                    {cert.skills?.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <li key={skill} className="chip">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    )}
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-sky-300 hover:text-sky-200"
                      >
                        Verify credential <FiExternalLink aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </TiltCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
};

export default CertificationsSection;
