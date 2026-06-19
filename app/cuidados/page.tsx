import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Cuidados Generales — Nikants",
  description:
    "Guía general de cuidados para hormigas: alimentación, hábitat, temperatura, humedad y más.",
}

const sections = [
  {
    title: "Hábitat (Hormiguero)",
    content:
      "El hormiguero debe ser del tamaño adecuado para la colonia. Para especies pequeñas (Carebara, Pheidole) un nido de acrílico o yeso funciona bien. Para especies grandes (Camponotus, Atta) se recomiendan nidos de mayor capacidad con sistema de humedad. Siempre incluye un área de forrajeo donde las hormigas puedan buscar alimento y desechar residuos.",
  },
  {
    title: "Alimentación",
    content:
      "Las hormigas necesitan dos tipos de alimento: 1) Fuente de carbohidratos: agua azucarada (1:4), miel diluida o jarabe comercial. 2) Fuente de proteínas: insectos vivos o muertos (grillos, moscas, cucarachas), camarón de salmuera, o alimento proteico comercial. Las especies granívoras (Messor, Pheidole) también necesitan semillas. La frecuencia de alimentación varía: carbohidratos 2-3 veces por semana, proteínas 1-2 veces por semana.",
  },
  {
    title: "Temperatura",
    content:
      "La mayoría de las hormigas tropicales prosperan entre 24-28°C. Especies de clima templado pueden tolerar 20-24°C. Usa un cable térmico o alfombra térmica en un lado del nido para crear un gradiente térmico. Evita temperaturas extremas (>35°C o <10°C) que pueden ser letales. Cada especie tiene requisitos específicos — consulta la ficha de cuidados en la página del producto.",
  },
  {
    title: "Humedad",
    content:
      "La humedad es crítica para la supervivencia de la colonia. La mayoría de las especies necesitan 50-70% de humedad en el nido. Especies tropicales (Odontomachus, Pachycondyla) requieren 70-80%. Usa un sistema de humedad con esponja, tubo de agua o yeso humedecido. El área de forrajeo debe estar seca para evitar hongos.",
  },
  {
    title: "Diapausa (Hibernación)",
    content:
      "Algunas especies de clima templado (Camponotus, Formica, Lasius) necesitan un período de diapausa invernal de 2-4 meses a 5-10°C. Durante este tiempo, la actividad se reduce y no necesitan alimentación frecuente. Especies tropicales generalmente no requieren diapausa. Investiga los requisitos específicos de tu especie antes de inducir la diapausa.",
  },
  {
    title: "Manejo y Seguridad",
    content:
      "La mayoría de las hormigas que ofrecemos son seguras y no agresivas. Sin embargo, algunas especies (Odontomachus, Pachycondyla) tienen aguijón y pueden picar si se sienten amenazadas. Usa pinzas suaves para transferencias y evita manipulaciones bruscas. Siempre lava tus manos antes y después del manejo. Aplica una capa de talco o aceite mineral en los bordes del área de forrajeo para evitar escapes.",
  },
  {
    title: "Crecimiento de la Colonia",
    content:
      "Las colonias crecen gradualmente. Las especies fundadoras (claustales) pasan los primeros meses alimentándose solo de sus reservas. Después de las primeras obreras, el crecimiento se acelera. No alimentes en exceso a colonias pequeñas — el alimento no consumido puede descomponerse y causar infecciones. Una colonia establecida puede tardar 1-3 años en alcanzar su tamaño maduro dependiendo de la especie.",
  },
  {
    title: "Limpieza",
    content:
      "Las hormigas son animales limpios y establecen áreas específicas para desechos. Sin embargo, debes limpiar el área de forrajeo regularmente: retira restos de alimento después de 24-48 horas, limpia el bebedero semanalmente, y revisa el nido en busca de moho u hongos. Si aparece moho, reduce la humedad y mejora la ventilación.",
  },
]

export default function CuidadosPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="sticky top-0 z-40 border-b border-pink-900/30 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3 text-white transition-colors hover:text-pink-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-xl font-bold tracking-tight">
              Nik<span className="text-pink-400">ants</span>
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Cuidados Generales
        </h1>
        <p className="mb-10 text-base leading-relaxed text-zinc-400">
          Guía básica para el cuidado de hormigas. Cada especie tiene
          requisitos particulares — revisa la ficha de cuidados en la
          página de cada producto para información específica.
        </p>

        <div className="space-y-8">
          {sections.map((section, i) => (
            <section
              key={i}
              className="rounded-xl border border-pink-900/20 bg-zinc-900/60 p-6"
            >
              <h2 className="mb-3 text-lg font-semibold text-white">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <footer className="mt-16 border-t border-pink-900/20 pt-8 text-center">
          <Link
            href="/"
            className="text-sm text-zinc-500 transition-colors hover:text-pink-400"
          >
            ← Volver al catálogo
          </Link>
        </footer>
      </main>
    </div>
  )
}
