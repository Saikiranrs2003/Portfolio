import { motion } from 'framer-motion';
import { education } from '../data/data';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading eyebrow="Education" title="Academic background" />

      <div className="relative border-l border-black/10 pl-8 space-y-10">
        {education.map((e, i) => (
          <motion.div
            key={e.degree}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
            className="relative"
          >
            <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full bg-indigo ring-4 ring-lavender" />
            <p className="text-sm font-medium text-indigo">{e.duration}{e.status ? ` · ${e.status}` : ''}</p>
            <h3 className="text-lg font-display font-semibold mt-1">{e.degree}</h3>
            <p className="text-ink/60">{e.institution}</p>
            {e.detail && <p className="text-sm text-ink/50 mt-1">{e.detail}</p>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
