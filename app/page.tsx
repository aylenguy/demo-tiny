"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Coffee,
  Croissant,
  Sparkles,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const highlightCards = [
  {
    icon: Coffee,
    title: "Café de especialidad",
    text: "Preparaciones cuidadas, buenos granos y una experiencia simple para disfrutar todos los días.",
  },
  {
    icon: Croissant,
    title: "Pastelería",
    text: "Opciones dulces pensadas para acompañar el café con una propuesta cálida y bien resuelta.",
  },
  {
    icon: Sparkles,
    title: "Ambiente",
    text: "Un espacio urbano, cómodo y con identidad para trabajar, encontrarse o hacer una pausa.",
  },
];

const galleryImages = [
  {
    src: "/images/tiny-5.webp",
    alt: "Pastelería artesanal exhibida",
    width: 800,
    height: 800,
    aspect: "aspect-[1/1]",
  },
  {
    src: "/images/tiny-2.webp",
    alt: "Producto servido en Tiny Waves",
    width: 800,
    height: 800,
    aspect: "aspect-[1/1]",
  },
  {
    src: "/images/tiny-1.webp",
    alt: "Barista preparando café",
    width: 800,
    height: 1000,
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/tiny-4.webp",
    alt: "Interior del local Tiny Waves",
    width: 800,
    height: 1000,
    aspect: "aspect-[4/5]",
  },
];

const reviewImages = [
  {
    src: "/images/google-1.webp",
    alt: "Captura de reseña real de cliente en Google",
  },
  {
    src: "/images/google-4.webp",
    alt: "Segunda captura de reseña real de cliente en Google",
  },
  {
    src: "/images/google-3.webp",
    alt: "Tercera captura de reseña real de cliente en Google",
  },
  {
    src: "/images/google-5.webp",
    alt: "Cuarta captura de reseña real de cliente en Google",
  },
];

function HighlightCard({
  icon: Icon,
  title,
  text,
  delay = 0,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  text: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      className="rounded-[28px] border border-[#e7d8c7] bg-white p-8 shadow-[0_14px_45px_rgba(45,35,28,0.06)]"
    >
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#efe2d2] text-[#8b6a4a]">
        <Icon size={20} />
      </div>

      <h3 className="mb-3 text-xl font-medium text-[#15120f]">{title}</h3>

      <p className="leading-7 text-[#6d5a4b]">{text}</p>
    </motion.div>
  );
}

function GalleryCard({
  src,
  alt,
  width,
  height,
  aspect,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="group self-start overflow-hidden rounded-[28px] border border-[#e7d8c7] bg-white shadow-[0_16px_45px_rgba(45,35,28,0.06)]"
    >
      <div className={`relative ${aspect} w-full overflow-hidden`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    
    <main className="overflow-hidden bg-white text-[#15120f]">
      {/* HERO */}
      <section className="px-6 pb-12 pt-32 md:pb-16 md:pt-28">
        <div className="mx-auto max-w-6xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <p className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#8b6a4a] md:text-xs">
              Café · Pastelería · Rosario
            </p>
<h1 className="text-6xl md:text-8xl font-[Gluten]">
  Tiny Waves
</h1>
            <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-[#6d5a4b] md:text-lg">
              Café de especialidad en Rosario. Un espacio pensado para
              disfrutar, encontrarte con alguien o hacer una pausa en medio del
              día.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/carta"
                className="inline-flex items-center gap-2 rounded-full bg-[#15120f] px-7 py-3 text-sm font-medium text-white transition duration-300 hover:bg-[#8b6a4a]"
              >
                Ver carta
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-full border border-[#15120f] bg-white px-7 py-3 text-sm font-medium text-[#15120f] transition duration-300 hover:bg-[#15120f] hover:text-white"
              >
                Cómo llegar
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15 }}
            className="mt-14 flex justify-center"
          >
            <div className="w-full max-w-6xl overflow-hidden rounded-[30px] border border-[#e7d8c7] bg-white shadow-[0_22px_65px_rgba(45,35,28,0.12)]">
              <video
                src="/videos/tiny.mp4"
                poster="/images/poster.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                controls={false}
                controlsList="nodownload nofullscreen noremoteplayback"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                className="pointer-events-none h-[260px] w-full object-cover object-center md:h-[340px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-10 text-center"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8b6a4a]">
              Lo esencial
            </p>

            <h2 className="text-4xl font-light text-[#15120f] md:text-5xl">
              Más que café, un momento para vos
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlightCards.map((item, index) => (
              <HighlightCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                text={item.text}
                delay={index * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MOSAICO */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-6 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-[32px] border border-[#e7d8c7] bg-white shadow-[0_20px_60px_rgba(45,35,28,0.1)]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/tiny-3.webp"
                alt="Mesa con café servido en Tiny Waves"
                width={1000}
                height={1200}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[32px] border border-[#e7d8c7] bg-white p-8 shadow-[0_16px_50px_rgba(45,35,28,0.08)]"
            >
              <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8b6a4a]">
                La experiencia
              </p>

              <h2 className="mb-4 text-4xl font-light leading-tight text-[#15120f]">
                Un espacio pensado para disfrutar sin apuro
              </h2>

              <p className="leading-8 text-[#6d5a4b]">
                En Tiny Waves conviven café de especialidad, pastelería y una
                estética urbana y cálida para que cada visita se sienta simple,
                cómoda y especial.
              </p>
            </motion.div>

            <div className="grid items-start gap-6 sm:grid-cols-2">
              {galleryImages.map((image) => (
                <GalleryCard
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  aspect={image.aspect}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESEÑAS */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="mb-12 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8b6a4a]">
              Opiniones
            </p>

            <h2 className="text-4xl font-light text-[#15120f] md:text-5xl">
              Lo que dicen quienes nos visitan
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#6d5a4b]">
              Experiencias reales compartidas por nuestros clientes.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {reviewImages.map((review, index) => (
              <motion.div
                key={review.src}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="overflow-hidden rounded-2xl border border-[#e7d8c7] bg-white shadow-[0_10px_30px_rgba(45,35,28,0.06)]"
              >
                <Image
                  src={review.src}
                  alt={review.alt}
                  width={400}
                  height={400}
                  className="h-48 w-full object-cover md:h-52"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-12 text-center text-sm text-[#8b6a4a]"
          >
            ⭐ 4.5 en Google · Opiniones verificadas
          </motion.div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8b6a4a]">
              Ubicación
            </p>

            <h2 className="text-4xl font-light text-[#15120f] md:text-5xl">
              Vení a conocernos
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#6d5a4b]">
              Visitá nuestro local y disfrutá la experiencia Tiny Waves en un
              espacio pensado para vos.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="rounded-[28px] border border-[#e7d8c7] bg-white p-8 text-center shadow-[0_14px_45px_rgba(45,35,28,0.08)]"
          >
            <div className="mb-4 flex justify-center text-[#8b6a4a]">
              <MapPin size={20} />
            </div>

            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[#8b6a4a]">
              Rosario
            </p>

            <p className="mb-4 text-lg font-medium text-[#15120f]">
              Rioja 1894
            </p>

            <div className="mb-6 flex flex-col items-center justify-center gap-2 text-sm leading-7 text-[#6d5a4b]">
              <div className="flex items-center gap-2">
                <Clock3 size={16} />
                <span>Horarios</span>
              </div>

              <p>
                Lunes a viernes · 08.30hs a 19.30hs
                <br />
                Sábados · 09.00hs a 13.00hs / 16.00hs a 19.30hs
              </p>
            </div>

            <Link
              href="/contacto"
              className="inline-flex rounded-full bg-[#15120f] px-6 py-2 text-sm text-white transition hover:bg-[#8b6a4a]"
            >
              Cómo llegar
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}