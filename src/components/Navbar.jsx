import { useEffect, useState } from 'react';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav className="mx-auto max-w-5xl mt-4 px-4">
        <div className="flex items-center justify-between rounded-2xl border border-black/5 bg-white/60 backdrop-blur-lg shadow-card px-5 py-3">
          <a href="#top" className="font-display font-bold text-lg tracking-tight">
            S<span className="text-indigo">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`transition-colors hover:text-indigo ${
                    active === l.id ? 'text-indigo' : 'text-ink/70'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/resume.pdf"
            download
            className="hidden md:inline-block rounded-full bg-indigo text-white text-sm font-semibold px-4 py-2 hover:bg-indigo-soft transition-colors"
          >
            Resume
          </a>

          <button
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 rounded-2xl border border-black/5 bg-white/90 backdrop-blur-lg shadow-card px-5 py-4">
            <ul className="flex flex-col gap-4 text-sm font-medium">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="text-ink/80 hover:text-indigo">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/resume.pdf" download className="text-indigo font-semibold">
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
