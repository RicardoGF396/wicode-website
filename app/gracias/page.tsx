import type { Metadata } from "next";
import { Suspense } from "react";
import SubNav from "@/components/SubNav";
import GraciasContent from "@/components/GraciasContent";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gracias — wicode",
  robots: { index: false, follow: false },
};

/* /gracias: confirma y dispara la conversión (ver GraciasContent). */
export default function GraciasPage() {
  return (
    <main className="min-h-svh">
      <SubNav cta={false} />
      <Container className="py-16 sm:py-24">
        <Suspense fallback={<div className="mx-auto h-64 max-w-[640px]" />}>
          <GraciasContent />
        </Suspense>
      </Container>
    </main>
  );
}
