import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../data/data';

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-10">
      <div className="section !py-0 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-ink/50">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-ink/50 hover:text-indigo transition-colors">
            <FiMail size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink/50 hover:text-indigo transition-colors">
            <FiLinkedin size={18} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink/50 hover:text-indigo transition-colors">
            <FiGithub size={18} />
          </a>
        </div>

        <a
          href="#top"
          aria-label="Back to top"
          className="p-2.5 rounded-full bg-lavender text-indigo hover:bg-indigo hover:text-white transition-colors"
        >
          <FiArrowUp />
        </a>
      </div>
    </footer>
  );
}
