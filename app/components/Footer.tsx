import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f5eee6] text-[#2b211c]">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <div className="grid gap-12 text-center md:grid-cols-3 md:gap-10">
          
          {/* Marca */}
          <div className="flex flex-col items-center">
          <h3
  style={{ fontFamily: "Gluten, cursive" }}
  className="mb-5 text-2xl leading-tight text-[#15120f] md:text-3xl"
>
  Tiny Waves
</h3>

            <p className="max-w-xs text-sm leading-7 text-[#6f5d52]">
              Café de especialidad y pastelería en Rosario. Un espacio pensado
              para disfrutar sin apuro.
            </p>
          </div>

          {/* Info */}
          <div className="flex flex-col items-center">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#b99b7b]">
              Información
            </p>

            <ul className="space-y-2 text-sm leading-7 text-[#6f5d52]">
              <li>Rioja 1894, Rosario</li>
              <li>
                Lunes a viernes<br />
                08:30hs a 19:30hs<br />
                Sábados<br />
                09:00hs a 13:00hs<br />
                16:00hs a 19:30hs
              </li>
            </ul>
          </div>

          {/* Navegación */}
          <div className="flex flex-col items-center">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#b99b7b]">
              Navegación
            </p>

            <div className="flex flex-col gap-3">
              <Link
                href="/carta"
                className="text-sm text-[#6f5d52] transition hover:text-[#2b211c]"
              >
                Ver carta
              </Link>

              <Link
                href="/contacto"
                className="text-sm text-[#6f5d52] transition hover:text-[#2b211c]"
              >
                Cómo llegar
              </Link>

              <a
                href="https://www.instagram.com/tinywavescafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#6f5d52] transition hover:text-[#2b211c]"
              >
                Instagram
              </a>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-[#e6d8c5] pt-6 text-center text-xs text-[#b99b7b]">
          © {new Date().getFullYear()} Tiny Waves
        </div>
      </div>
    </footer>
  );
}