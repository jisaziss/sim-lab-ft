import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/simlab/Navbar";
import { Hero } from "@/components/simlab/Hero";
import { Roles } from "@/components/simlab/Roles";
import { Process } from "@/components/simlab/Process";
import { Tracking } from "@/components/simlab/Tracking";
import { Verify } from "@/components/simlab/Verify";
import { Footer } from "@/components/simlab/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SIM-LAB FT — Pengujian Laboratorium dari Sampel hingga Sertifikat" },
      {
        name: "description",
        content:
          "Ajukan permohonan pengujian, pantau status secara real-time, dan terima sertifikat hasil uji digital ber-QR dari Laboratorium Fakultas Teknik.",
      },
      {
        property: "og:title",
        content: "SIM-LAB FT — Pengujian Laboratorium dari Sampel hingga Sertifikat",
      },
      {
        property: "og:description",
        content:
          "Ajukan pengujian, pantau status, dan verifikasi sertifikat hasil uji ber-QR dalam satu sistem.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Navbar />
      <main>
        <Hero />
        <Roles />
        <Process />
        <Tracking />
        <Verify />
      </main>
      <Footer />
    </div>
  );
}
