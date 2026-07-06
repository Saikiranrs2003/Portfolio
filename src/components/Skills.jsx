import { motion } from 'framer-motion';
import { skills } from '../data/data';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        eyebrow="Skills"
        title="What I build with"
        description="Grounded in fundamentals — data structures, OOP, and databases — and applied through full-stack, hands-on projects."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="card p-6"
          >
            <h3 className="font-display font-semibold text-lg mb-4">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-lavender text-indigo"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
