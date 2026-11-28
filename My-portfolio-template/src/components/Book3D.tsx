import { useRef, useState, type PointerEvent as RPointerEvent } from "react";

type Props = {
  title: string;
  cloth: string;
  cover?: string;
  label?: string;
};

/**
 * A real CSS-3D hardcover: front board, spine, page block, back board.
 * Tilts toward the pointer with a damped spring; a foil sheen rakes across
 * the board as it turns.
 */
export default function Book3D({ title, cloth, cover, label = "BL Romance" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: -6, y: -22 });
  const [sheen, setSheen] = useState(46);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setRot({ x: (0.5 - py) * 30 - 4, y: (px - 0.5) * 46 - 14 });
    setSheen(18 + px * 64);
  };

  const onLeave = () => {
    setRot({ x: -6, y: -22 });
    setSheen(46);
  };

  return (
    <div
      className="relative"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ touchAction: "pan-y" }}
    >
      <div className="book-stage relative inline-block">
        <div
          ref={ref}
          className="book cursor-grab active:cursor-grabbing"
          style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}
        >
          {/* FRONT BOARD */}
          <div className="book-face bk-front" style={{ background: cloth }}>
            {cover ? (
              <>
                <img
                  src={cover}
                  alt={`${title} cover`}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="eager"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(12,10,15,.62) 0%, rgba(12,10,15,.08) 38%, rgba(12,10,15,.86) 100%)",
                  }}
                />
              </>
            ) : (
              <div className="cloth-emboss absolute inset-0" />
            )}

            {/* jacket typography */}
            <div className="absolute inset-0 flex flex-col justify-between p-[7%] text-center">
              <div>
                <span className="label text-goldhi/85">Noor</span>
                <span className="mx-auto mt-3 block h-px w-10 bg-gold/60" />
              </div>
              <div className="px-1">
                <h3
                  className="font-display text-goldhi"
                  style={{
                    fontSize: "clamp(1.05rem, 2.1vw, 1.55rem)",
                    lineHeight: 1.12,
                    textShadow: "0 1px 0 rgba(0,0,0,.55)",
                    fontWeight: 700,
                  }}
                >
                  {title}
                </h3>
                <span className="mx-auto mt-4 block h-px w-14 bg-gold/70" />
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="label text-gold/75">{label}</span>
                <span className="label text-goldhi/70">BL</span>
              </div>
            </div>

            <div className="foil-sheen" style={{ backgroundPosition: `${sheen}% 0` }} />
          </div>

          {/* BACK BOARD */}
          <div className="book-face bk-back" style={{ background: cloth }}>
            <div className="cloth-emboss absolute inset-0" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
              <span className="font-display text-5xl text-goldhi/70">N</span>
              <span className="h-px w-12 bg-gold/50" />
              <span className="label text-gold/60">The Complete Works</span>
            </div>
          </div>

          {/* SPINE */}
          <div className="book-face bk-spine" style={{ background: cloth }}>
            <div className="cloth-emboss absolute inset-0" />
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ writingMode: "vertical-rl" }}
            >
              <span
                className="font-display text-goldhi/90 truncate"
                style={{
                  fontSize: "clamp(.6rem, 1vw, .8rem)",
                  letterSpacing: "0.16em",
                  maxHeight: "92%",
                  overflow: "hidden",
                }}
              >
                {title} · Noor
              </span>
            </div>
          </div>

          {/* PAGE BLOCK */}
          <div className="book-face bk-pages page-edge" />
          <div className="book-face bk-top page-edge-top" />
        </div>

        <div className="book-shadow" aria-hidden />
      </div>
    </div>
  );
}
