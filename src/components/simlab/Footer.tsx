export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1180px] px-5 pb-10 pt-16 md:px-10">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
        <span className="flex items-baseline gap-1.5 font-display text-xl font-bold text-ink">
          SIM-LAB
          <span className="rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[0.6rem] font-medium leading-none text-primary-foreground">
            FT
          </span>
        </span>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Sistem Informasi Manajemen Laboratorium · Fakultas Teknik
        </p>
      </div>
    </footer>
  );
}
