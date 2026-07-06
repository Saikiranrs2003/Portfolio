import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../data/data';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-10">
      {/* Background shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-lavender blur-3xl opacity-70" />
        <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-skyline blur-3xl opacity-70" />
      </div>

      <div className="section grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center py-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="eyebrow mb-4">Bengaluru, Karnataka</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight">
            Saikiran Shinde
          </h1>
          <p className="mt-3 text-xl sm:text-2xl font-medium text-ink/70">
            Pursuing MCA at BMS Institute of Technology
          </p>
          <p className="mt-6 text-base sm:text-lg text-ink/70 max-w-xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full bg-indigo text-white font-semibold px-6 py-3 shadow-soft hover:bg-indigo-soft transition-colors"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 font-semibold hover:border-indigo hover:text-indigo transition-colors"
            >
              <FiLinkedin /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 font-semibold hover:border-indigo hover:text-indigo transition-colors"
            >
              <FiGithub /> GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 font-semibold hover:border-indigo hover:text-indigo transition-colors"
            >
              <FiMail /> Email
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-indigo/20 via-lavender to-skyline blur-2xl" />
          <div className="relative rounded-[2rem] border border-white/60 bg-white/50 backdrop-blur-md p-3 shadow-soft">
            <img
              src={profile.photo}
              alt="Portrait of Saikiran Shinde"
              className="w-full h-full object-cover rounded-[1.5rem] aspect-[4/5]"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="mx-auto mt-8 flex w-fit flex-col items-center gap-2 text-ink/40 hover:text-indigo transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
