import { Download, History, SearchCheck } from "lucide-react";
import statusPhone from "@/assets/status-phone.webp";
import labCompression from "@/assets/lab-compression.webp";
import labSamples from "@/assets/lab-samples.webp";

const features = [
  { icon: SearchCheck, title: "Cek status permohonan" },
  { icon: Download, title: "Unduh sertifikat & hasil uji" },
  { icon: History, title: "Lihat riwayat layanan" },
];

export function Tracking() {
  return (
    <section id="status" className="mx-auto w-full max-w-[1180px] px-5 pt-20 md:px-10 md:pt-28">
      <h2 className="text-center font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.92] text-ink">
        Pantau progres
        <br />
        <span className="text-signal">tanpa menelepon</span>
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-[1.45fr_1fr] md:gap-5">
        <div className="flex flex-col">
          <img
            src={statusPhone}
            alt="Klien memantau status pengujian lewat ponsel di kantor proyek"
            loading="lazy"
            className="aspect-[1.6/1] w-full rounded-xl object-cover"
          />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            Dari sampel diterima sampai sertifikat terbit, klien bisa melihat posisi permohonannya
            kapan saja — dan semua riwayat layanan tersimpan rapi.
          </p>
          <ul className="mt-5 flex flex-col divide-y divide-border border-y border-border">
            {features.map((f) => (
              <li key={f.title} className="flex items-center justify-between gap-3 py-3">
                <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                  <f.icon className="size-4 text-steel" strokeWidth={1.8} />
                  {f.title}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/klien" className="pill-solid h-11 px-7 text-xs md:h-12 md:px-9 md:text-sm">
              Cek status
            </a>
            <a
              href="/klien"
              className="pill-outline h-11 px-7 text-xs md:h-12 md:px-9 md:text-sm"
            >
              Riwayat layanan
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-1 md:grid-rows-2 md:gap-5">
          <img
            src={labCompression}
            alt="Teknisi menjalankan uji tekan silinder beton"
            loading="lazy"
            className="aspect-[1.6/1] h-full w-full rounded-xl object-cover md:aspect-auto"
          />
          <img
            src={labSamples}
            alt="Sampel beton dan tanah tersusun rapi di rak laboratorium"
            loading="lazy"
            className="aspect-[1.6/1] h-full w-full rounded-xl object-cover md:aspect-auto"
          />
        </div>
      </div>
    </section>
  );
}
