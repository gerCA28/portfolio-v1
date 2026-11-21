import { useEffect, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  // Guarda el índice de la tarjeta activa cada vez que cambia
  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    onSelect()
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => {
      api.off("select", onSelect)
      api.off("reInit", onSelect)
    }
  }, [api])

  return (
    <Carousel
      setApi={setApi}
      // containScroll: false -> permite que la primera tarjeta quede centrada
      opts={{ align: "center", containScroll: false }}
      className="w-full"
    >
      <CarouselContent className="-ml-4">
        {projects.map((project, index) => (
          <CarouselItem
            key={project.title}
            // 70% del ancho: la activa se ve completa y la siguiente asoma
            className="basis-[70%] pl-4"
          >
            <div
              onClick={() => api?.scrollTo(index)}
              className={`h-80 cursor-pointer transition-all duration-500 ${
                index === current
                  ? "scale-100 opacity-100 blur-0"
                  : "scale-95 opacity-40 blur-[2px]"
              }`}
            >
              <ProjectCard project={project} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}


type Size = "large" | "wide" | "tall" | "normal";

type Project = {
  title: string;
  description: string;
  tags?: string[];
  image?: string; // ruta en /public, ej: "/projects/mix.png"
  url?: string;
  size?: Size;
};

// Cuánto espacio ocupa cada tarjeta en el mosaico (desde md en adelante)
const sizeClasses: Record<Size, string> = {
  large: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  normal: "",
};

const projects: Project[] = [
  {
    title: "MIX",
    description:
      "App móvil con un agente virtual (Yachay) que da información rápida y entendible a los estudiantes. Chat en tiempo real por SSE y tareas pesadas en segundo plano con Trigger.dev, en un monorepo pnpm + Turborepo.",
    tags: ["Expo", "React Native", "LangGraph", "Gemini", "Express", "RAG"],
    image: "/projects/mix.png",
    size: "large",
  },
  {
    title: "MMG IMPORT",
    description:
      "Automatiza la búsqueda e importación de vehículos de subastas IAAI: una app de escritorio (Electron + Playwright) scrapea las fichas por número de stock y las envía a la web como borradores. Incluye panel administrativo y expiración automática de lotes al pasar la fecha de subasta.",
    tags: ["Electron", "Playwright", "Scraping", "React Router", "Drizzle", "Postgres"],
    size: "tall",
  },
  {
    title: "Information Search Tool",
    description:
      "CLI que busca cualquier negocio de Google Maps por rubro y zona y descubre sus redes sociales y contacto: DuckDuckGo para encontrar candidatas, Playwright para leer perfiles sin login y Gemini (visión) para confirmar que el avatar corresponde al negocio y descartar homónimos. Reanudable y con exportación a CSV.",
    tags: ["TypeScript", "Playwright", "Gemini", "Places API", "Scraping", "CLI"],
  },
  // TODO: reemplazar por tus proyectos reales
  { title: "Proyecto 4", description: "Descripción corta del proyecto.", size: "wide" },
  { title: "Proyecto 5", description: "Descripción corta del proyecto." },
];

const Tags = ({ tags }: { tags?: string[] }) =>
  tags ? (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-emerald-300">
          {tag}
        </span>
      ))}
    </div>
  ) : null;

const ProjectCard = ({ project }: { project: Project }) => {
  const Wrapper = project.url ? "a" : "div";

  // Con imagen (mockups): texto a la izquierda y pantallas completas a la derecha
  if (project.image) {
    return (
      <Wrapper
        {...(project.url ? { href: project.url, target: "_blank", rel: "noreferrer" } : {})}
        className={`group relative grid h-full grid-cols-[2fr_3fr] overflow-hidden rounded-2xl border border-neutral-800 bg-linear-to-br from-emerald-900/40 via-neutral-900 to-neutral-950 ${sizeClasses[project.size ?? "normal"]}`}
      >
        <div className="flex min-w-0 flex-col justify-center gap-3 p-5 text-left">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="text-sm text-neutral-300 line-clamp-5">{project.description}</p>
          <Tags tags={project.tags} />
        </div>
        <div className="flex min-h-0 items-center justify-center p-3">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-contain object-center drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper
      {...(project.url ? { href: project.url, target: "_blank", rel: "noreferrer" } : {})}
      className={`group relative h-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 ${sizeClasses[project.size ?? "normal"]}`}
    >
      {/* Fondo: imagen o degradado si no hay imagen */}
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 bg-linear-to-br from-emerald-900/60 via-neutral-900 to-neutral-950 transition-transform duration-500 group-hover:scale-110" />
      )}

      {/* Oscurecido para que el texto se lea */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />

      {/* Contenido */}
      <div className="relative flex h-full flex-col justify-end gap-2 p-5 text-left">
        <h3 className="text-xl font-bold text-white">{project.title}</h3>
        <p className="text-sm text-neutral-300 line-clamp-3 md:max-h-0 md:opacity-0 md:transition-all md:duration-1000 md:group-hover:max-h-24 md:group-hover:opacity-100">
          {project.description}
        </p>
        <Tags tags={project.tags} />
      </div>
    </Wrapper>
  );
};

const Projects = () => {
  return (
    <div className="mt-16 flex w-full max-w-4xl flex-col gap-8 self-center">
      <div className="mt-16 flex flex-row items-center justify-center gap-8">
        <hr className="hidden w-60 max-w-2xl md:block" />
        <p className="whitespace-nowrap text-2xl font-bold">&lt; Proyectos /&gt;</p>
        <hr className="hidden w-60 max-w-2xl md:block" />
      </div>
      <ProjectsCarousel projects={projects} />
    </div>
  );
};

export default Projects;
