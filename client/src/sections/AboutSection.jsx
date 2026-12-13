import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiBookOpen, FiCode, FiCpu, FiGitBranch, FiLayers, FiZap } from "react-icons/fi";

import CountUp from "../components/CountUp";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { about, certifications, experiences } from "../data/portfolio";
import { fetchProjects } from "../utils/api";

const INTEREST_ICONS = [FiZap, FiCpu, FiGitBranch, FiCode, FiLayers];

const AboutSection = () => {
  const [repoCount, setRepoCount] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchProjects()
      .then((projects) => !cancelled && setRepoCount(projects.length))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = [
    { label: "Public GitHub projects", value: repoCount },
    { label: "Certifications", value: certifications.length },
    { label: "Published research paper", value: 1 },
    { label: "Professional roles", value: experiences.length },
  ];

  return (
    <section id="about" className="section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="01 · About" title="Engineering intelligence into real products" />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            {about.paragraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph.slice(0, 24)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="mb-6 text-lg leading-relaxed text-slate-300 md:text-xl"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass glow-border mt-8 flex items-start gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet-300">
                <FiBookOpen />
              </span>
              <div>
                <p className="eyebrow !text-[0.65rem]">Education</p>
                <p className="mt-1 font-display text-lg text-white">{about.education.degree}</p>
                <p className="text-sm text-slate-400">
                  {about.education.school} · {about.education.period}
                </p>
              </div>
            </motion.div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="glass rounded-2xl p-5"
                >
                  <p className="font-display text-4xl font-semibold text-white md:text-5xl">
                    <span className="text-gradient">
                      <CountUp value={stat.value} />
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">What I&apos;m focused on</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {about.interests.map((interest, index) => {
                const Icon = INTEREST_ICONS[index % INTEREST_ICONS.length];
                return (
                  <motion.div
                    key={interest.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                    className={index === about.interests.length - 1 ? "sm:col-span-2" : ""}
                  >
                    <TiltCard className="glass glow-border h-full rounded-2xl p-6">
                      <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric/25 to-violet/25 text-sky-200 transition-transform duration-500 group-hover:scale-110">
                          <Icon />
                        </span>
                        <h3 className="mt-5 font-display text-lg font-semibold text-white">{interest.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">{interest.detail}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
