import { motion } from 'framer-motion';
import { profile } from '../data/data';
import SectionHeading from './SectionHeading';

const stats = [
  { label: 'CGPA — MCA', value: '8.45' },
  { label: 'CGPA — BCA', value: '8.88' },
  { label: 'Core Languages', value: '5' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="About" title="A builder who cares about the details" />

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 items-start">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-lg leading-relaxed text-ink/75"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="grid grid-cols-3 md:grid-cols-1 gap-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="card p-5 text-center md:text-left">
              <p className="text-3xl font-display font-bold text-indigo">{s.value}</p>
              <p className="text-sm text-ink/60 mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
