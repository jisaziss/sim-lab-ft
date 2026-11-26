import { BellRing } from "lucide-react";
import heroTeam from "@/assets/hero-team.webp";
import certificate from "@/assets/certificate.webp";
import roleKlien from "@/assets/role-klien.webp";
import roleAdmin from "@/assets/role-admin.webp";
import roleKepala from "@/assets/role-kepala.webp";

export function Hero() {
  return (
    <section id="beranda" className="mx-auto w-full max-w-[1180px] px-5 md:px-10">
      <h1 className="animate-rise pt-6 text-center font-display text-[clamp(5.5rem,26vw,20.5rem)] font-bold leading-[0.82] tracking-[-0.02em] text-ink md:pt-8">
        SIM-LAB
      </h1>

      <div
        className="animate-rise relative z-10 mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mt-4"
        style={{ animationDelay: "120ms" }}
      >
        <p className="font-display text-[clamp(1.25rem,3.2vw,2.4rem)] font-semibold leading-[1.02] text-steel sm:pl-[18%]">
          Uji material, terlacak
          <br />
          <span className="text-signal">dari sampel hingga sertifikat</span>
        </p>

        <div className="flex items-center gap-3 self-end">
          <div className="flex -space-x-2">
            {[roleKlien, roleAdmin, roleKepala].map((a, i) => (
              <img
                key={i}
                src={a}
                alt=""
                width={40}
                height={40}
                className="size-8 rounded-full border-2 border-background bg-sun object-cover object-top md:size-10"
              />
            ))}
          </div>
          <p className="text-xs font-semibold leading-tight text-foreground md:text-sm">
            5 peran,
            <br />
            satu sistem
          </p>
        </div>
      </div>

      <div
        className="animate-rise relative mt-5 aspect-[1.65/1] rounded-xl bg-sun md:mt-6"
        style={{ animationDelay: "280ms" }}
      >
        <img
          src={heroTeam}
          alt="Tim laboratorium Fakultas Teknik: admin, teknisi dengan sampel beton, dan kepala laboratorium"
          className="absolute bottom-0 right-[2%] h-[90%] w-auto max-w-[78%] object-contain object-bottom"
        />

        <img
          src={certificate}
          alt="Sertifikat hasil uji digital SIM-LAB FT dengan QR code"
          className="animate-float-doc shadow-doc absolute -left-[1%] -top-[9%] w-[13%] origin-center sm:-top-[14%] sm:w-[15%]"
        />

        <div className="status-chip absolute left-[4%] top-[48%] hidden py-2 pl-2 pr-4 sm:flex">
          <span className="flex size-8 items-center justify-center rounded-full bg-ink text-primary-foreground">
            <BellRing className="size-4" strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.7rem] text-muted-foreground">Status diperbarui</span>
            <span className="flex items-center gap-1.5 text-xs font-semibold md:text-sm">
              <span className="animate-pulse-dot size-2 rounded-full bg-ok" />
              Pengujian dijadwalkan
            </span>
          </span>
        </div>

        <a
          href="/klien"
          className="absolute bottom-[10%] left-[5%] flex aspect-square w-[15%] min-w-16 items-center justify-center rounded-full bg-ink text-center text-[clamp(0.55rem,1.4vw,1.05rem)] font-semibold uppercase leading-tight tracking-wide text-primary-foreground transition-transform hover:scale-105"
        >
          Ajukan
          <br />
          pengujian
        </a>
      </div>
    </section>
  );
}
