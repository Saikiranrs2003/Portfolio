import { motion } from 'framer-motion';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { profile } from '../data/data';
import SectionHeading from './SectionHeading';

const contactLinks = [
  { icon: FiMail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: FiMapPin, label: profile.location, href: null },
  { icon: FiLinkedin, label: 'LinkedIn Profile', href: profile.linkedin },
  { icon: FiGithub, label: 'GitHub Profile', href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to SDE-1 opportunities and collaborations. Reach out — I usually reply within a day."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="card p-8 sm:p-10"
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {contactLinks.map(({ icon: Icon, label, href }) => {
            const content = (
              <div className="flex items-center gap-3 text-ink/75">
                <span className="p-2.5 rounded-xl bg-lavender text-indigo">
                  <Icon />
                </span>
                <span className="font-medium">{label}</span>
              </div>
            );
            return href ? (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="hover:text-indigo transition-colors">
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-indigo text-white font-semibold px-6 py-3 shadow-soft hover:bg-indigo-soft transition-colors"
          >
            <FiMail /> Say Hello
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 font-semibold hover:border-indigo hover:text-indigo transition-colors"
          >
            <FiDownload /> Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
