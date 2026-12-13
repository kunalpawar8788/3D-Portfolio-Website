import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUp, FiMail } from "react-icons/fi";

import { navLinks, profile } from "../data/portfolio";
import { useScrollTo } from "../hooks/useScrollTo";

const Footer = () => {
  const scrollTo = useScrollTo();

  return (
    <footer className="relative border-t border-white/5 px-5 pb-10 pt-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-none text-white">
              Kunal <span className="text-gradient">Pawar</span>
            </p>
            <p className="mt-3 max-w-md text-sm text-slate-400">{profile.roles.join(" · ")}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/5 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and a lot of prompts.
          </p>
          <div className="flex items-center gap-2">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn btn-ghost !h-10 !w-10 !p-0">
              <FaGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn btn-ghost !h-10 !w-10 !p-0">
              <FaLinkedinIn />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="btn btn-ghost !h-10 !w-10 !p-0">
              <FiMail />
            </a>
            <button type="button" onClick={() => scrollTo("top")} className="btn btn-ghost ml-2 !px-4 !py-2 text-xs">
              Back to top <FiArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
