import Image from "next/image";
import Reveal from "@/components/Skills/Reveal";

type Project = {
  title: string;
  category: string;
  year: string;
  /** Path gambar di /public, misalnya "/projects/project-one.jpg". Kosongkan untuk placeholder. */
  image?: string;
  /** Warna placeholder (dari palet) */
  tone: string;
  /** true bila warna placeholder terang, supaya teksnya gelap */
  light?: boolean;
};

/**
 * DRAF PERTAMA — semua isi di bawah ini placeholder untuk di-review.
 * Proyek pertama tampil besar (featured), sisanya dua kolom.
 */
const CONTENT = {
  intro:
    "A selection of recent work across branding, social media, and print.",
  projects: [
    {
      title: "Project One",
      category: "Branding & identity",
      year: "2026",
      tone: "#2a262c",
    },
    {
      title: "Project Two",
      category: "Social media design",
      year: "2026",
      tone: "#5F5D66",
    },
    {
      title: "Project Three",
      category: "Print & layout",
      year: "2025",
      tone: "#8E8C94",
      light: true,
    },
    {
      title: "Project Four",
      category: "Branding & identity",
      year: "2025",
      tone: "#131114",
    },
  ] satisfies Project[],
};

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article className={`group ${featured ? "md:col-span-2" : ""}`}>
      <div
        className={`relative overflow-hidden rounded-3xl border border-white/10 ${
          featured ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        {/* Lapisan gambar: membesar pelan saat di-hover (PC) */}
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out md:group-hover:scale-105"
          style={{ backgroundColor: project.tone }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category}`}
              fill
              sizes={
                featured
                  ? "(min-width: 1152px) 1152px, 100vw"
                  : "(min-width: 1152px) 564px, (min-width: 768px) 50vw, 100vw"
              }
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-end p-6">
              <span
                className={`font-[family-name:var(--font-poppins)] text-sm font-medium ${
                  project.light ? "text-[#131114]" : "text-[#B4B2B9]"
                }`}
              >
                Project image goes here
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3
            className={`font-[family-name:var(--font-poppins)] font-semibold tracking-tight text-[#f5f5f5] ${
              featured ? "text-2xl md:text-3xl" : "text-xl"
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-1 font-[family-name:var(--font-serif)] text-lg text-[#939393]">
            {project.category}
          </p>
        </div>
        <span className="font-[family-name:var(--font-serif)] text-lg text-[#939393]">
          {project.year}
        </span>
      </div>
    </article>
  );
}

export default function Projects() {
  const [featured, ...rest] = CONTENT.projects;

  return (
    <section id="projects" className="bg-[#1A171C] px-4 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-16">
          <Reveal className="md:col-span-7">
            <h2 className="font-[family-name:var(--font-poppins)] text-[clamp(2.75rem,9vw,7rem)] font-semibold leading-none tracking-[-0.06em] text-[#f5f5f5]">
              Projects
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.1}>
            <p className="max-w-md font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393] md:text-xl">
              {CONTENT.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-14 md:mt-24 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={featured} featured />
          </Reveal>
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Ajakan menghubungi */}
        <Reveal className="mt-24 md:mt-32">
          <div className="flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-12 md:flex-row md:items-center">
            <p className="max-w-xl font-[family-name:var(--font-poppins)] text-2xl font-medium leading-snug tracking-tight text-[#f5f5f5] md:text-4xl">
              Have a project in mind? Let&apos;s make it look right.
            </p>
            <a
              href="#contact"
              className="shrink-0 rounded-full bg-[#f5f5f5] px-7 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#131114] transition-colors hover:bg-[#B4B2B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
            >
              Contact Me
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}