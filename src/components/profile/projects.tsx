import { useEffect, useState } from "react"
import { FaGithub } from "react-icons/fa"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { useMediaQuery } from "@/hooks/use-media-query"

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
            // Móvil 88% / escritorio 70%: la activa se ve completa y la siguiente asoma
            className="basis-[88%] pl-4 md:basis-[70%]"
          >
            <div
              onClick={() => api?.scrollTo(index)}
              className={`h-[30rem] md:h-80 cursor-pointer transition-all duration-500 ${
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
  githubUrl?: string;
  terminal?: TerminalLine[]; // si no hay imagen, muestra una terminal falsa como visual
};

type TerminalLine = {
  text: string;
  kind?: "cmd" | "ok" | "info" | "error";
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
      "App móvil con un agente virtual que brinda información rápida y entendible desde un contexto previo.",
    tags: ["Expo", "React Native", "LangGraph", "Gemini", "Express"],
    image: "/projects/mix.png",
    size: "large",
    githubUrl: "https://github.com/gerCA28/mix",
  },
  {
    title: "Business Socials Finder",
    description:
      "CLI que toma una lista de negocios extraída de Google Maps (place_id, cid o URL) y descubre sus redes sociales y contacto: DuckDuckGo para encontrar candidatas, Playwright para leer perfiles sin login y Gemini (visión) para confirmar que el avatar corresponde al negocio y descartar homónimos. Reanudable y con exportación a CSV.",
    tags: ["TypeScript", "Playwright", "Gemini", "Places API", "Scraping", "CLI"],
    githubUrl: "https://github.com/gerCA28/business-socials-finder",
    terminal: [
      { kind: "cmd", text: "pnpm lote --input cafeterias.csv" },
      { kind: "ok", text: "20 lugar(es) en cafeterias.csv." },
      { kind: "info", text: "[1/20] Café Xyz · Miraflores" },
      { kind: "ok", text: "instagram  @cafexyz  (vía avatar)" },
      { kind: "error", text: "tiktok  @cafexyz2  (homónimo)" },
      { kind: "ok", text: "20 procesado(s) en esta corrida." },
    ],
  },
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

// Botón "Ver más" en la esquina superior derecha que abre el repo en GitHub
const GithubLink = ({ href }: { href: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    title="Ver en GitHub"
    // stopPropagation: que el clic no dispare el scrollTo del carrusel
    onClick={(e) => e.stopPropagation()}
    className="absolute top-3 right-3 z-10 inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-black/50 px-3 py-1.5 text-sm font-medium text-emerald-300 backdrop-blur-sm transition-colors hover:bg-emerald-500 hover:text-black"
  >
    <FaGithub className="h-4 w-4" />
    Ver más
  </a>
);

const terminalLineStyles: Record<NonNullable<TerminalLine["kind"]>, { prefix: string; className: string }> = {
  cmd: { prefix: "$", className: "text-white" },
  ok: { prefix: "✔", className: "text-emerald-400" },
  info: { prefix: "→", className: "text-neutral-300" },
  error: { prefix: "✗", className: "text-red-400" },
};

// Terminal decorativa para proyectos de CLI sin imagen
const Terminal = ({ lines }: { lines: TerminalLine[] }) => (
  <div className="w-full overflow-hidden rounded-lg border border-neutral-700 bg-black/70 font-mono text-[11px] leading-relaxed shadow-2xl">
    <div className="flex items-center gap-1.5 border-b border-neutral-800 bg-neutral-900 px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
      <span className="ml-2 text-[10px] text-neutral-500">terminal</span>
    </div>
    <div className="flex flex-col gap-1 p-3">
      {lines.map((line, i) => {
        const { prefix, className } = terminalLineStyles[line.kind ?? "info"];
        return (
          <p key={i} className={`flex gap-2 whitespace-pre-wrap wrap-break-word ${className}`}>
            <span className="shrink-0 text-neutral-500">{prefix}</span>
            <span className="min-w-0">{line.text}</span>
          </p>
        );
      })}
      <span className="mt-1 h-3.5 w-2 animate-pulse bg-emerald-400" />
    </div>
  </div>
);

// Contenedor que agrega el botón de GitHub fuera del enlace de la tarjeta (no se pueden anidar <a>)
const ProjectCard = ({ project }: { project: Project }) => (
  <div className={`relative h-full w-full ${sizeClasses[project.size ?? "normal"]}`}>
    <ProjectCardBody project={project} />
    {project.githubUrl && <GithubLink href={project.githubUrl} />}
  </div>
);

const ProjectCardBody = ({ project }: { project: Project }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  // Con imagen (mockups) o terminal: texto a la izquierda y visual a la derecha
  if (project.image || project.terminal) {
    return (
       isMobile?
          (
            <div
              className={`flex flex-col md:flex-row relative h-full overflow-hidden rounded-2xl border border-neutral-800 bg-linear-to-br from-emerald-900/40 via-neutral-900 to-neutral-950`}
            >
              <div className="flex flex-2 items-center justify-center p-3">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-contain object-center drop-shadow-2xl"
                  />
                ) : (
                  project.terminal && <Terminal lines={project.terminal} />
                )}
              </div>
              <div className="flex flex-2 min-w-0 flex-col justify-center gap-3 p-5 text-left">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-sm text-neutral-300 line-clamp-5">{project.description}</p>
                <Tags tags={project.tags} />
              </div>
              
            </div>
          ):
          (
            <div
              className={`flex flex-col md:flex-row group relative h-full overflow-hidden rounded-2xl border border-neutral-800 bg-linear-to-br from-emerald-900/40 via-neutral-900 to-neutral-950`}
            >
              <div className="flex flex-2 min-w-0 flex-col justify-center gap-3 p-5 text-left">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-sm text-neutral-300 line-clamp-5">{project.description}</p>
                <Tags tags={project.tags} />
              </div>
              <div className="flex flex-2 min-h-0 items-center justify-center p-3">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-contain object-center drop-shadow-2xl"
                  />
                ) : (
                  project.terminal && <Terminal lines={project.terminal} />
                )}
              </div>
            </div>
          )
    );
  }

  return (
    <div
      {...(project.url ? { href: project.url, target: "_blank", rel: "noreferrer" } : {})}
      className={`group relative h-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900`}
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
        <p className="text-sm text-neutral-300 line-clamp-3">
          {project.description}
        </p>
        <Tags tags={project.tags} />
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8 self-center">
      <div className="flex flex-row items-center justify-center gap-8">
        <hr className="hidden w-60 max-w-2xl md:block" />
        <p className="whitespace-nowrap text-2xl font-bold">&lt; Proyectos /&gt;</p>
        <hr className="hidden w-60 max-w-2xl md:block" />
      </div>
      <ProjectsCarousel projects={projects} />
    </div>
  );
};

export default Projects;
