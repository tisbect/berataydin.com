import { Suspense } from "react";
import type { Metadata } from "next";
import { NotFoundPage } from "@/components/pages/not-found-page";

export const metadata: Metadata = {
  title: "404 — Berat Aydın",
  description: "Aradığınız sayfa bulunamadı.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Suspense
      fallback={<div className="min-h-svh bg-[#050505]" aria-hidden="true" />}
    >
      <NotFoundPage />
    </Suspense>
  );
}
