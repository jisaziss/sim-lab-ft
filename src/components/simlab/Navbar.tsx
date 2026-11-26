import { useState } from "react";
import { Menu, Search, User, X } from "lucide-react";

const links = [
  { label: "Beranda", href: "#beranda" },
  { label: "Alur", href: "#alur" },
  { label: "Verifikasi", href: "#verifikasi" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1180px] px-5 pt-5 md:px-10 md:pt-7">
      <nav className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-border pb-4 md:pb-5">
        <ul className="hidden items-center gap-2 sm:flex">
          {links.map((l, i) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`pill-outline h-9 px-5 text-xs ${i === 0 ? "border-foreground" : ""}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="sm:hidden" />
        <a
          href="#beranda"
          className="flex items-baseline gap-1.5 font-display text-2xl font-bold text-ink md:text-3xl"
        >
          SIM-LAB
          <span className="rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[0.6rem] font-medium leading-none tracking-wide text-primary-foreground md:text-xs">
            FT
          </span>
        </a>
        <div className="flex items-center justify-end gap-2">
          <a href="#status" aria-label="Cek status permohonan" className="icon-circle size-9">
            <Search className="size-4" strokeWidth={1.6} />
          </a>
          <a href="/masuk" aria-label="Masuk" className="icon-circle size-9">
            <User className="size-4" strokeWidth={1.6} />
          </a>
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="icon-circle size-9"
          >
            {open ? (
              <X className="size-4" strokeWidth={1.6} />
            ) : (
              <Menu className="size-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="absolute inset-x-5 top-full mt-2 rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-chip)] md:inset-x-auto md:right-10 md:w-64">
          <ul className="flex flex-col">
            {[
              ...links,
              { label: "Masuk / Ruang kerja", href: "/masuk" },
              { label: "Cek status", href: "#status" },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
