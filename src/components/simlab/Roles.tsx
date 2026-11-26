import roleKlien from "@/assets/role-klien.webp";
import roleAdmin from "@/assets/role-admin.webp";
import roleTeknisi from "@/assets/role-teknisi.webp";
import roleKepala from "@/assets/role-kepala.webp";
import roleVerifikator from "@/assets/role-verifikator.webp";

const roles = [
  {
    name: "Klien Eksternal",
    href: "/klien",
    img: roleKlien,
    bg: "bg-ink",
    label: "text-primary-foreground",
    desc: "Ajukan permohonan, pantau status, unduh hasil uji.",
  },
  {
    name: "Admin Lab",
    href: "/admin",
    img: roleAdmin,
    bg: "bg-signal",
    label: "text-primary-foreground",
    desc: "Verifikasi berkas, jadwalkan uji, tugaskan teknisi.",
  },
  {
    name: "Teknisi",
    href: "/teknisi",
    img: roleTeknisi,
    bg: "bg-steel",
    label: "text-primary-foreground",
    desc: "Catat hasil pengujian langsung ke sistem.",
  },
  {
    name: "Kepala Laboratorium",
    href: "/kepala",
    img: roleKepala,
    bg: "bg-sun",
    label: "text-ink",
    desc: "Setujui hasil dan terbitkan sertifikat digital.",
  },
  {
    name: "Verifikator Eksternal",
    href: "/verifikasi",
    img: roleVerifikator,
    bg: "bg-concrete",
    label: "text-ink",
    desc: "Cek keaslian sertifikat cukup lewat QR.",
  },
];

export function Roles() {
  return (
    <section id="peran" className="mx-auto w-full max-w-[1180px] px-5 pt-20 md:px-10 md:pt-28">
      <h2 className="text-center font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.92] text-ink">
        Satu sistem
        <br />
        <span className="text-signal">setiap peran</span>
      </h2>
      <p className="mx-auto mt-5 max-w-lg text-center text-sm leading-relaxed text-muted-foreground md:text-base">
        Klien, admin, teknisi, kepala lab, hingga pihak verifikator bekerja di alur yang sama —
        tanpa berkas tercecer dan tanpa tanya-tanya status.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 md:mt-12 lg:grid-cols-5 lg:gap-x-5">
        {roles.map((r) => (
          <a key={r.name} href={r.href} className="group max-sm:last:col-span-2 block cursor-pointer transition-transform hover:-translate-y-1">
            <div
              className={`blueprint-grid relative flex aspect-[3/4] items-end justify-center overflow-hidden rounded-xl max-sm:group-last:aspect-[2/1.3] ${r.bg}`}
            >
              <img
                src={r.img}
                alt={r.name}
                loading="lazy"
                className="h-[84%] w-auto max-w-none object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className={`absolute inset-x-3 top-3 font-display text-base font-semibold leading-[0.95] tracking-wide md:inset-x-4 md:top-4 md:text-xl lg:text-lg ${r.label}`}
              >
                {r.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-snug text-foreground">{r.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
