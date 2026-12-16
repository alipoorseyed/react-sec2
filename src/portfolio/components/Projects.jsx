import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "../data/portfolio-data";

const EASE = [0.22, 1, 0.36, 1];

export default function Projects() {
  const { projects, ui } = portfolioData;
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState(null);

  const panelTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.32, ease: EASE };

  return (
    <section
      id={projects.id}
      aria-labelledby={`${projects.id}-title`}
      className="border-t border-line py-14 sm:py-20"
    >
      <h2 id={`${projects.id}-title`} className="text-heading text-ink">
        {projects.title}
      </h2>

      <p className="mt-5 max-w-[36em] text-body text-muted">{projects.intro}</p>
      <p className="mt-1 max-w-[38em] text-small text-muted">{ui.projectsHint}</p>

      <ul className="mt-10 border-t border-line">
        {projects.items.map((project) => {
          const isOpen = openId === project.id;
          const buttonId = `${project.id}-trigger`;
          const panelId = `${project.id}-panel`;

          return (
            <li key={project.id} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                  className="group flex w-full cursor-pointer items-start justify-between gap-5 rounded-portfolio py-6 text-start"
                >
                  <span className="min-w-0">
                    <span className="block text-lead text-ink underline-offset-4 group-hover:underline group-hover:decoration-accent group-hover:decoration-2">
                      {project.title}
                    </span>
                    <span className="mt-1 block text-body text-muted">
                      {project.summary}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-300 motion-reduce:transition-none ${
                      isOpen ? "rotate-45 text-accent" : "text-muted"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-5 w-5"
                    >
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key={panelId}
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={panelTransition}
                    className="overflow-hidden"
                  >
                    <div className="ps-2 pe-2 pb-7 sm:pe-10">
                      <p className="max-w-[38em] text-body text-muted">
                        {project.description}
                      </p>

                      <ul
                        aria-label={ui.projectTechLabel}
                        className="mt-5 flex flex-wrap gap-2.5"
                      >
                        {project.tech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-portfolio bg-accent-soft px-3.5 py-1.5 text-small text-ink"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {project.link && (
                        <a
                          href={project.link.href}
                          className="mt-6 inline-flex min-h-11 items-center text-body text-ink underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:decoration-ink"
                        >
                          {project.link.label}
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
