import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { certifications, achievements } from '../data/data';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <SectionHeading eyebrow="Certifications & Achievements" title="Recognition along the way" />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/50 mb-4">Certifications</h3>
          <div className="space-y-4">
            {certifications.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card p-5 flex gap-4 items-start"
              >
                <div className="p-2.5 rounded-xl bg-lavender text-indigo shrink-0">
                  <FiAward />
                </div>
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-ink/60">{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
                  <p className="text-sm text-ink/50 mt-1">{c.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/50 mb-4">Achievements</h3>
          <div className="space-y-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card p-5"
              >
                <p className="font-semibold">{a.title}</p>
                <p className="text-sm text-ink/50 mt-1">{a.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
