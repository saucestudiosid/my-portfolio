import Reveal from "@/components/Skills/Reveal";
import Icon from "@/components/Skills/Icon";

/**
 * DRAF PERTAMA — isi di bawah ini placeholder untuk di-review.
 * Skills = kemampuan (software ada di section Tools).
 */
const CONTENT = {
  intro:
    "A mix of craft, technique, and the habits that keep a project moving from first idea to final delivery.",
  groups: [
    {
      title: "Design",
      description: "The foundations behind every layout I make.",
      icon: (
        <Icon>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </Icon>
      ),
      skills: [
        "Branding & identity",
        "Logo design",
        "Typography",
        "Layout & composition",
        "Color theory",
        "Illustration",
      ],
    },
    {
      title: "Digital",
      description: "Visuals made to live on screens.",
      icon: (
        <Icon>
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </Icon>
      ),
      skills: [
        "Social media design",
        "Web graphics",
        "Presentation design",
        "Photo editing",
      ],
    },
    {
      title: "Working style",
      description: "How I work with clients and teams.",
      icon: (
        <Icon>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </Icon>
      ),
      skills: [
        "Communication",
        "Attention to detail",
        "Time management",
        "Receiving feedback",
        "Problem solving",
      ],
    },
  ],
};

export default function Skills() {
  return (
    <section id="skills" className="bg-[#131114] px-4 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-16">
          <Reveal className="md:col-span-7">
            <h2 className="font-[family-name:var(--font-poppins)] text-[clamp(2.75rem,9vw,7rem)] font-semibold leading-none tracking-[-0.06em] text-[#f5f5f5]">
              Skills
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.1}>
            <p className="max-w-md font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393] md:text-xl">
              {CONTENT.intro}
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 md:mt-24 md:grid-cols-3">
          {CONTENT.groups.map((group, i) => (
            <li key={group.title}>
              <Reveal delay={i * 0.1} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#1A171C] p-7 md:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#B4B2B9]">
                    {group.icon}
                  </span>
                  <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-xl font-semibold tracking-tight text-[#f5f5f5]">
                    {group.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393]">
                    {group.description}
                  </p>

                  <ul className="mt-8 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/15 px-3.5 py-1.5 font-[family-name:var(--font-poppins)] text-sm font-medium text-[#B4B2B9] transition-colors hover:bg-white/10 hover:text-[#f5f5f5]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}