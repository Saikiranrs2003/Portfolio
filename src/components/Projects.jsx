import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '../data/data';
import SectionHeading from './SectionHeading';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've shipped"
        description="From a 12-hour hackathon build to a full booking platform with a normalized schema."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl p-[1.5px] bg-gradient-to-br from-indigo/40 via-lavender to-skyline"
          >
            <div className="rounded-2xl bg-white/90 backdrop-blur-sm p-7 h-full flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="eyebrow">{p.category}</span>
                  <h3 className="mt-2 text-xl font-display font-bold">{p.title}</h3>
                  <p className="text-sm text-ink/50">{p.subtitle}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} GitHub repository`} className="p-2 rounded-full bg-lavender text-indigo hover:bg-indigo hover:text-white transition-colors">
                      <FiGithub />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`} className="p-2 rounded-full bg-lavender text-indigo hover:bg-indigo hover:text-white transition-colors">
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm text-ink/70 leading-relaxed">{p.description}</p>

              <ul className="mt-4 space-y-2 flex-1">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="text-sm text-ink/60 flex gap-2">
                    <span className="text-indigo mt-1">›</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-skyline text-ink/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
