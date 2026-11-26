import { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BellRing,
  CalendarClock,
  FileCheck2,
  FilePlus2,
  FlaskConical,
  QrCode,
  type LucideIcon,
} from "lucide-react";

type Step = {
  no: string;
  title: string;
  desc: string;
  actor: string;
  icon: LucideIcon;
  bg: string;
  fg: string;
  notify: boolean;
};

const steps: Step[] = [
  {
    no: "01",
    title: "Ajukan permohonan",
    desc: "Isi data sampel & jenis uji, unggah berkas pendukung secara online.",
    actor: "Klien Eksternal",
    icon: FilePlus2,
    bg: "bg-ink",
    fg: "text-primary-foreground",
    notify: true,
  },
  {
    no: "02",
    title: "Verifikasi berkas",
    desc: "Admin memeriksa kelengkapan berkas dan menerima atau meminta revisi.",
    actor: "Admin Lab",
    icon: FileCheck2,
    bg: "bg-steel",
    fg: "text-primary-foreground",
    notify: true,
  },
  {
    no: "03",
    title: "Jadwal & teknisi",
    desc: "Pengujian dijadwalkan dan teknisi yang bertugas langsung ditunjuk.",
    actor: "Admin Lab",
    icon: CalendarClock,
    bg: "bg-signal",
    fg: "text-primary-foreground",
    notify: true,
  },
  {
    no: "04",
    title: "Uji & catat hasil",
    desc: "Teknisi menguji sampel dan mencatat hasilnya langsung ke sistem.",
    actor: "Teknisi",
    icon: FlaskConical,
    bg: "bg-sun",
    fg: "text-ink",
    notify: true,
  },
  {
    no: "05",
    title: "Persetujuan hasil",
    desc: "Kepala laboratorium meninjau dan menyetujui hasil pengujian.",
    actor: "Kepala Laboratorium",
    icon: BadgeCheck,
    bg: "bg-ink",
    fg: "text-primary-foreground",
    notify: true,
  },
  {
    no: "06",
    title: "Sertifikat digital",
    desc: "Sertifikat ber-QR terbit dan siap diunduh klien kapan saja.",
    actor: "Kepala Lab → Klien",
    icon: QrCode,
    bg: "bg-concrete",
    fg: "text-ink",
    notify: false,
  },
];

export function Process() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: "smooth" });
  };

  return (
    <section id="alur" className="mx-auto w-full max-w-[1180px] px-5 pt-20 md:px-10 md:pt-28">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-none text-ink">
            Alur <span className="text-signal">layanan</span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            <BellRing
              className="mr-1.5 inline size-4 -translate-y-px text-signal"
              strokeWidth={1.8}
            />
            Setiap perubahan status otomatis dikirim sebagai notifikasi ke klien.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Sebelumnya"
            onClick={() => scroll(-1)}
            className="icon-circle size-10"
          >
            <ArrowLeft className="size-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            aria-label="Berikutnya"
            onClick={() => scroll(1)}
            className="icon-circle size-10"
          >
            <ArrowRight className="size-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:gap-5"
      >
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <article key={s.no} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31%]">
              <div
                className={`blueprint-grid group relative flex aspect-[1.25/1] flex-col justify-between overflow-hidden rounded-xl p-5 md:p-6 ${s.bg} ${s.fg}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs font-medium tracking-wide opacity-80">
                    {s.actor}
                  </span>
                </div>
                <Icon
                  className="absolute right-6 top-1/2 size-[34%] -translate-y-1/2 opacity-90 transition-transform duration-500 group-hover:scale-110"
                  strokeWidth={1.1}
                />
                <span className="font-display text-[clamp(4.5rem,9vw,7rem)] font-bold leading-[0.8]">
                  {s.no}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold leading-none text-foreground md:text-xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{s.desc}</p>
                </div>
                <span
                  className="icon-circle size-11 shrink-0"
                  title={s.notify ? "Notifikasi terkirim ke klien" : "Siap diunduh"}
                  aria-label={s.notify ? "Notifikasi terkirim ke klien" : "Siap diunduh"}
                >
                  {s.notify ? (
                    <BellRing className="size-4" strokeWidth={1.6} />
                  ) : (
                    <QrCode className="size-4" strokeWidth={1.6} />
                  )}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
