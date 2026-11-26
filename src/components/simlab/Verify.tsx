import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import phoneVerify from "@/assets/phone-verify.webp";

export function Verify() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [checked, setChecked] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = code.trim().toUpperCase();
    if (value.length < 6) return;
    setChecked(value);
  };

  return (
    <section id="verifikasi" className="mx-auto w-full max-w-[1180px] px-5 pt-24 md:px-10 md:pt-36">
      <div className="relative grid overflow-hidden rounded-xl bg-sun sm:min-h-[520px] sm:grid-cols-[1.2fr_1fr] lg:min-h-[620px]">
        <div className="relative z-10 flex flex-col justify-center px-6 pb-4 pt-8 sm:py-14 sm:pl-10 md:pl-14">
          <span className="inline-block self-start rounded-full border border-ink/30 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-ink">
            Verifikasi keaslian
          </span>
          <h2 className="mt-5 font-display text-[clamp(3rem,8.4vw,7.6rem)] font-bold leading-[0.86] text-ink">
            Scan QR,
            <br />
            pastikan
            <br />
            <span className="text-signal">keasliannya</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/80 md:text-base">
            Pihak bank, pemilik proyek, atau auditor cukup memindai QR pada sertifikat — atau
            mengetik nomornya — untuk memastikan dokumen benar diterbitkan laboratorium.
          </p>
          <div className="mt-7 w-full max-w-full sm:w-max">
            {checked ? (
              <button
                type="button"
                onClick={() => {
                  setChecked(null);
                  setCode("");
                }}
                className="pill-solid h-auto min-h-11 px-5 py-2 text-left text-xs normal-case tracking-normal md:min-h-12 md:text-sm"
              >
                <CircleCheck className="size-5 shrink-0 text-ok" />
                <span>
                  <span className="font-mono">{checked}</span> — contoh hasil: sertifikat asli & sah
                </span>
              </button>
            ) : open ? (
              <form
                onSubmit={onSubmit}
                className="flex h-11 items-center rounded-full bg-ink pl-5 pr-1 md:h-12"
              >
                <input
                  autoFocus
                  type="text"
                  required
                  minLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="SLFT-2026-0142"
                  aria-label="Nomor sertifikat"
                  className="w-40 bg-transparent font-mono text-sm uppercase text-primary-foreground outline-none placeholder:text-primary-foreground/50 md:w-56"
                />
                <button
                  type="submit"
                  aria-label="Verifikasi sertifikat"
                  className="flex size-9 items-center justify-center rounded-full bg-sun text-ink transition-transform hover:scale-105 md:size-10"
                >
                  <ArrowRight className="size-4" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="pill-solid h-11 px-8 text-xs md:h-12 md:px-10 md:text-sm"
              >
                Masukkan nomor sertifikat
              </button>
            )}
          </div>
        </div>

        <div className="relative h-[340px] sm:h-auto">
          <img
            src={phoneVerify}
            alt="Ponsel memindai QR code sertifikat dan menampilkan tanda valid"
            loading="lazy"
            className="pointer-events-none absolute bottom-0 right-0 h-full w-auto max-w-none object-contain object-bottom sm:h-[94%]"
          />
        </div>
      </div>
    </section>
  );
}
