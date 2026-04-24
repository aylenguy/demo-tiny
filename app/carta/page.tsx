"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";

export default function CartaPage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <main className="min-h-screen bg-white px-6 pb-20 pt-24 text-[#15120f] md:pt-28">
        <section className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8b6a4a]">
            Tiny Waves
          </p>

          <h1 className="mb-5 text-4xl font-light text-[#15120f] md:text-5xl">
            Nuestra carta
          </h1>

          <p className="mx-auto mb-12 max-w-2xl leading-8 text-[#6d5a4b]">
            Descubrí nuestra propuesta de café, pastelería y opciones pensadas
            para disfrutar sin apuro.
          </p>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir carta ampliada"
            aria-expanded={open}
            className="group mx-auto block w-full max-w-3xl overflow-hidden rounded-[28px] border border-[#e7d8c7] bg-white shadow-[0_16px_50px_rgba(45,35,28,0.08)] transition hover:shadow-[0_22px_60px_rgba(45,35,28,0.12)]"
          >
            <div className="relative">
              <Image
                src="/images/image-6.jpg"
                alt="Carta de Tiny Waves"
                width={1000}
                height={1400}
                priority
                quality={75}
                sizes="(max-width: 768px) 100vw, 700px"
                className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.01]"
              />

              <div className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/5" />

              <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm text-[#15120f] shadow-[0_8px_24px_rgba(45,35,28,0.12)]">
                <ZoomIn size={16} />
                Ampliar carta
              </div>
            </div>
          </button>

          <p className="mt-4 text-sm text-[#8b6a4a]">
            Tocá la imagen para verla en grande
          </p>
        </section>
      </main>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 p-4 pt-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Carta ampliada de Tiny Waves"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#15120f] shadow-md transition hover:scale-105 hover:bg-[#f5eee6]"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>

          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-[24px] border border-[#e7d8c7] bg-white p-1 shadow-[0_20px_70px_rgba(0,0,0,0.22)] md:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/image-6.jpg"
              alt="Carta ampliada de Tiny Waves"
              width={1600}
              height={2200}
              loading="lazy"
              quality={85}
              sizes="100vw"
              className="h-auto w-full rounded-[18px] object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}