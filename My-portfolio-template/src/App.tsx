import { useEffect, useState } from "react";
import Book3D from "./components/Book3D";
import Catalogue from "./components/Catalogue";
import { books, navLinks, socials } from "./data";

/* ---------------- monogram ---------------- */
function Monogram({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden className="shrink-0">
      <path
        d="M24 2.5 45.5 24 24 45.5 2.5 24 24 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.75"
      />
      <path
        d="M17 32.5V15.5h4.2L28.6 26v-10.5H33v17h-4.1L19.4 21.4v11.1H17Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ---------------- reveal hook ---------------- */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => io.observe(el));
    const t = window.setTimeout(() => els.forEach((el) => el.classList.add("is-in")), 4000);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);
}

/* ---------------- nav ---------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/25 bg-ink/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-3 text-goldhi">
          <Monogram />
          <span className="font-display text-xl font-bold tracking-[0.34em] text-paper">NOOR</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="label group relative text-paper/75 transition-colors hover:text-goldhi"
              >
                {l.label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-crimson transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://www.webnovel.com/book/36131515608958405"
          target="_blank"
          rel="noreferrer"
          className="label hidden bg-crimson px-4 py-2.5 text-white transition-colors hover:bg-gold hover:text-ink lg:inline-block"
        >
          Read Unbidden
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-paper/25 md:hidden"
        >
          <span className={`h-px w-5 bg-paper transition ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-paper transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-5 bg-paper transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <ul className="border-t border-paper/10 bg-ink px-5 pb-5 pt-2 md:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="label block border-b border-paper/10 py-4 text-paper/80"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

/* ---------------- hero ---------------- */
function Hero() {
  const featured = books[0];
  return (
    <section
      id="home"
      className="grain relative overflow-hidden pt-24 pb-14 sm:pt-28 lg:min-h-[100svh] lg:pt-24 lg:pb-20"
    >
      <img
        src="images/hero-atmosphere.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-right opacity-80"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0c0a0f_0%,rgba(12,10,15,.94)_34%,rgba(12,10,15,.62)_66%,rgba(12,10,15,.45)_100%)]" />
      <div className="absolute inset-0 bg-ink/72 lg:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(12,10,15,0),#0c0a0f)]" />

      {/* far-left rail */}
      <span className="label absolute top-1/2 left-3 hidden -translate-y-1/2 -rotate-90 text-gold/70 xl:block">
        BL · Romance · Drama
      </span>

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8">
        <div data-reveal>
          <span className="label text-goldhi">BL Author • Romance • Drama</span>

          <h1 className="mt-6 font-display font-black leading-[0.9] tracking-[-0.03em] text-paper text-[clamp(2.7rem,7.6vw,5.6rem)]">
            Welcome to the
            <span className="mt-2 block font-normal italic text-goldhi">World of Noor</span>
          </h1>

          <div className="mt-7 flex items-center gap-4">
            <span className="h-px w-16 bg-crimson" />
            <span className="label text-paper/60">Est. catalogue — 8 novels</span>
          </div>

          <p className="mt-6 max-w-[46ch] text-[1.02rem] leading-[1.8] text-paper/70">
            Writing passionate BL stories that explore love, power, and destiny. From mafia bosses
            to alpha doctors, every tale is a journey into the extraordinary.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#books"
              className="label bg-crimson px-7 py-4 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-ink"
            >
              Read My Books
            </a>
            <a
              href="#platforms"
              className="label border border-paper/30 px-7 py-4 text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-goldhi hover:text-goldhi"
            >
              Follow Me
            </a>
          </div>
        </div>

        {/* the 3D book */}
        <div
          className="relative flex justify-center lg:justify-end lg:translate-x-[6%]"
          data-reveal
          style={{ transitionDelay: "140ms" }}
        >
          <Book3D
            title={featured.title}
            cloth={featured.cloth}
            cover={featured.cover}
            label="New Release"
          />

          <div className="absolute -bottom-7 left-2 border border-gold/50 bg-panel/90 px-5 py-3 backdrop-blur sm:left-6 lg:left-0">
            <span className="font-display text-2xl font-bold text-goldhi tnum">8+</span>
            <span className="label ml-2 text-paper/70">Novels published</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- announcement ---------------- */
function Announcement() {
  const line = (
    <span className="flex shrink-0 items-center gap-8 pr-8">
      <span className="text-[0.95rem] font-semibold whitespace-nowrap">
        🔥 Check out Noor&apos;s brand new book — <strong>Unbidden [BL]</strong> — now on Webnovel!
      </span>
      <span className="h-1.5 w-1.5 rotate-45 bg-ink/50" />
      <span className="font-display italic whitespace-nowrap">true alpha · omega stepfather</span>
      <span className="h-1.5 w-1.5 rotate-45 bg-ink/50" />
    </span>
  );
  return (
    <div className="relative overflow-hidden border-y border-gold/40 bg-[linear-gradient(100deg,#e94560_0%,#b8324a_45%,#c9a227_100%)]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:gap-8">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="marquee-track">
            <div className="flex">{line}</div>
            <div className="flex">{line}</div>
          </div>
        </div>
        <a
          href="https://www.webnovel.com/book/36131515608958405"
          target="_blank"
          rel="noreferrer"
          className="label shrink-0 bg-white px-6 py-3 text-oxblood transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-goldhi"
        >
          Read Unbidden Now →
        </a>
      </div>
    </div>
  );
}

/* ---------------- social strip ---------------- */
function SocialStrip() {
  return (
    <div className="border-b border-paper/10 bg-panel">
      <ul className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-7 gap-y-3 px-5 py-5 sm:px-8">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 text-mute2 transition-colors hover:text-goldhi"
            >
              {s.d ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                  <path d={s.d} />
                </svg>
              ) : (
                <Monogram size={16} />
              )}
              <span className="label">{s.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- platforms ledger ---------------- */
function Platforms() {
  return (
    <section id="platforms" className="grain relative bg-ink py-20 md:py-28">
      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <span className="label text-gold">Section III — Elsewhere</span>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.95] font-black text-paper">
              Find Me <span className="italic font-normal text-goldhi">On</span>
            </h2>
          </div>
          <p className="max-w-[24rem] text-[0.95rem] leading-relaxed text-mute2">
            Follow the writing journey across serial platforms and social channels.
          </p>
        </div>

        <ul className="mt-12 border-t border-paper/15">
          {socials.map((s, i) => (
            <li key={s.label} data-reveal style={{ transitionDelay: `${i * 55}ms` }}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group -mx-4 grid grid-cols-[2.5rem_1fr_1.5rem] items-start gap-x-4 border-b border-paper/15 px-4 py-6 transition-colors duration-300 hover:bg-panel md:grid-cols-[3.5rem_2rem_1fr_auto_2rem] md:items-center md:gap-x-6 md:py-7"
              >
                <span className="label tnum text-mute2 transition-colors group-hover:text-goldhi">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="hidden h-5 w-5 text-gold transition-colors group-hover:text-goldhi md:block">
                  {s.d ? (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                      <path d={s.d} />
                    </svg>
                  ) : (
                    <Monogram size={20} />
                  )}
                </span>
                <span className="font-display text-[clamp(1.35rem,3.4vw,2.3rem)] leading-none font-bold text-paper transition-colors group-hover:text-goldhi">
                  {s.label}
                </span>
                <span className="col-span-2 col-start-2 text-[0.85rem] text-mute2 md:col-span-1 md:col-start-auto md:justify-self-end md:text-right">
                  {s.note}
                </span>
                <span className="hidden justify-self-end text-mute2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-goldhi md:block">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- about ---------------- */
function About() {
  const stats = [
    { n: "8+", l: "Novels" },
    { n: "3", l: "Platforms" },
    { n: "BL", l: "Genre" },
  ];
  return (
    <section id="about" className="bg-paper text-paperink">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,40%)_1fr] lg:gap-16">
        <div className="group relative" data-reveal>
          <div className="absolute -top-3 -left-3 h-full w-full border border-gold/70" aria-hidden />
          <img
            src="images/desk.jpg"
            alt="Noor's writing desk at night: notebook, fountain pen and coffee under a brass lamp"
            className="relative aspect-[4/5] w-full origin-left object-cover transition-transform duration-700 ease-out group-hover:[transform:perspective(900px)_rotateY(-7deg)]"
            loading="lazy"
          />
          <span className="label absolute -bottom-3 right-3 bg-paper px-3 py-2 text-oxblood">
            The desk · 2 a.m.
          </span>
        </div>

        <div data-reveal style={{ transitionDelay: "120ms" }}>
          <span className="label text-oxblood">Section IV — The Author</span>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,5vw,3.4rem)] leading-[1.02] font-black tracking-[-0.02em]">
            The Story Behind
            <span className="italic font-normal"> the Writer</span>
          </h2>

          <div className="mt-7 space-y-5 text-[1rem] leading-[1.85] text-mute">
            <p>
              Hello! I&apos;m Noor, a BL author passionate about creating stories that explore the
              depths of love, power, and identity. From omegaverse dynamics to mafia romance, my
              worlds are built on intense emotions and unforgettable characters.
            </p>
            <p>
              Whether it&apos;s an alpha boss marking his omega, a mafia king falling for his doctor,
              or a reincarnated prince finding love in a magical realm — I write to make hearts race
              and emotions soar.
            </p>
            <p>
              When I&apos;m not writing, you&apos;ll find me reading, gaming, or connecting with my
              amazing readers across social media. Thank you for being part of this journey!
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 border-t-2 border-paperink/80">
            {stats.map((s, i) => (
              <div
                key={s.l}
                className={`py-6 ${i > 0 ? "border-l border-paperink/20 pl-5" : "pr-5"}`}
              >
                <dt className="font-display text-[clamp(2rem,5vw,3rem)] leading-none font-black text-oxblood tnum">
                  {s.n}
                </dt>
                <dd className="label mt-3 text-mute">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */
function Footer() {
  return (
    <footer id="contact" className="grain relative bg-ink pt-20 pb-10">
      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 border-b border-paper/15 pb-12 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-3 text-goldhi">
              <Monogram size={40} />
              <span className="font-display text-3xl font-bold tracking-[0.3em] text-paper">
                NOOR
              </span>
            </div>
            <p className="mt-5 max-w-[34ch] font-display text-xl italic text-mute2">
              Creating worlds where love knows no bounds.
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:items-end">
            <ul className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    title={s.label}
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center border border-paper/25 text-paper transition-all duration-300 hover:-translate-y-1 hover:border-crimson hover:bg-crimson hover:text-white"
                  >
                    {s.d ? (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                        <path d={s.d} />
                      </svg>
                    ) : (
                      <Monogram size={20} />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-7 gap-y-3 lg:justify-end">
              {navLinks.slice(0, 4).map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="label text-mute2 transition-colors hover:text-goldhi"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="label text-mute">© 2026 Noor · All rights reserved</p>
          <p className="label text-mute">BL Author Portfolio</p>
          <a href="#home" className="label text-mute2 transition-colors hover:text-goldhi">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
        <Announcement />
        <SocialStrip />
        <Catalogue />
        <Platforms />
        <About />
      </main>
      <Footer />
    </div>
  );
}
