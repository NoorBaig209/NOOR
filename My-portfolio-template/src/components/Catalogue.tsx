import { useState, type MouseEvent as RMouseEvent } from "react";
import { books, type Book } from "../data";

function CoverJacket({ book, small = false }: { book: Book; small?: boolean }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden cloth-emboss"
      style={{ background: book.cloth }}
    >
      <div className="absolute inset-[6px] border border-goldhi/35" />
      <div className="absolute inset-0 flex flex-col justify-between p-4 text-center">
        <span className="label text-goldhi/80">Noor</span>
        <div>
          <span className="mx-auto mb-3 block h-px w-8 bg-gold/60" />
          <span
            className="font-display text-goldhi"
            style={{
              fontSize: small ? "0.82rem" : "1.05rem",
              lineHeight: 1.15,
              display: "block",
              fontWeight: 700,
            }}
          >
            {book.title}
          </span>
          <span className="mx-auto mt-3 block h-px w-8 bg-gold/60" />
        </div>
        <span className="label text-gold/70">{book.tags[0]}</span>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0)_36%,rgba(232,199,102,.22)_49%,rgba(255,255,255,.4)_51%,rgba(232,199,102,.18)_54%,rgba(255,255,255,0)_64%)] mix-blend-screen" />
    </div>
  );
}

export default function Catalogue() {
  const [active, setActive] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: RMouseEvent<HTMLElement>) => {
    const x = Math.min(Math.max(e.clientX, 175), window.innerWidth - 175);
    const y = Math.min(Math.max(e.clientY, 350), window.innerHeight - 30);
    setPos({ x, y });
  };

  return (
    <section
      id="books"
      className="relative bg-paper text-paperink"
      onMouseMove={onMove}
      onMouseLeave={() => setActive(null)}
    >
      {/* section head */}
      <div className="mx-auto w-full max-w-[1240px] px-5 pt-20 pb-10 sm:px-8 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <span className="label text-oxblood">Section II — The Books</span>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.92] font-black tracking-[-0.02em]">
              The
              <span className="italic font-normal text-oxblood"> Catalogue</span>
            </h2>
          </div>
          <p className="max-w-[26rem] text-[0.95rem] leading-relaxed text-mute">
            Eight novels of passion, power and unexpected love — BL stories that run from
            omegaverse heat to mafia stakes. Hover a title to see its jacket.
          </p>
        </div>

        <div className="mt-10 flex items-center gap-4 border-t-2 border-paperink/80 pt-3 md:gap-6">
          <span className="label w-11 text-mute md:w-14">№</span>
          <span className="label flex-1 text-mute">Title & Synopsis</span>
          <span className="label hidden w-52 text-mute md:block">Genre</span>
          <span className="label hidden w-36 text-mute lg:block">Platform</span>
          <span className="label w-8 text-right text-mute">Read</span>
        </div>
      </div>

      {/* index rows */}
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-20 sm:px-8 md:pb-28">
        {books.map((b, i) => (
          <a
            key={b.title}
            href={b.href}
            target="_blank"
            rel="noreferrer"
            data-reveal
            style={{ transitionDelay: `${Math.min(i, 6) * 60}ms` }}
            onMouseEnter={() => setActive(i)}
            className="row-invert group -mx-4 grid grid-cols-[2.75rem_minmax(0,1fr)_1.75rem] items-start gap-x-4 border-t border-paperink/20 px-4 py-6 hover:bg-paperink hover:text-paper md:grid-cols-[3.5rem_minmax(0,1fr)_13rem_2rem] md:items-center md:gap-x-6 md:py-7 lg:grid-cols-[3.5rem_minmax(0,1fr)_13rem_9rem_2rem] last:border-b last:border-paperink/20"
          >
            <span className="label tnum text-mute transition-colors group-hover:text-goldhi">
              {b.no}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <h3 className="font-display text-[clamp(1.3rem,3.2vw,2.15rem)] leading-[1.08] font-bold tracking-[-0.01em] transition-colors group-hover:text-paper">
                  {b.title}
                </h3>
                {b.badge && (
                  <span className="rounded-[2px] bg-crimson px-2 py-[4px] text-[0.6rem] font-semibold tracking-[0.18em] text-white uppercase">
                    {b.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 max-w-[54ch] text-[0.88rem] leading-relaxed text-mute transition-colors group-hover:text-paper/70">
                {b.blurb}
              </p>
              <span className="label mt-3 block text-oxblood transition-colors group-hover:text-goldhi md:hidden">
                {b.genre}
              </span>
            </div>

            <div className="hidden md:block">
              <span className="label text-oxblood transition-colors group-hover:text-goldhi">
                {b.genre}
              </span>
            </div>

            <div className="hidden lg:block">
              <span className="text-[0.82rem] font-medium text-mute transition-colors group-hover:text-paper/75">
                {b.platform}
              </span>
            </div>

            <span className="justify-self-end text-paperink/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-goldhi">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h13M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        ))}
      </div>

      {/* cursor-following jacket preview (pointer devices only) */}
      {active !== null && (
        <div
          className="pointer-events-none fixed z-40 hidden lg:block"
          style={{ left: pos.x, top: pos.y }}
        >
          <div
            className="-translate-x-1/2 -translate-y-[calc(100%+30px)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="h-[300px] w-[200px]"
              style={{
                transform: "rotateY(-17deg) rotateX(7deg)",
                transformStyle: "preserve-3d",
                filter: "drop-shadow(0 26px 34px rgba(23,20,27,.42))",
              }}
            >
              <CoverJacket book={books[active]} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
