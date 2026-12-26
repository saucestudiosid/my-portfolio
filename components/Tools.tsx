import Reveal from "@/components/Skills/Reveal";

/**
 * DRAF PERTAMA — daftar software di bawah ini placeholder untuk di-review.
 * Ganti, tambah, atau hapus sesuai tools yang benar-benar kamu pakai.
 * "mark" = singkatan 2 huruf yang tampil di kotak kecil (tanpa logo merek, tetap monochrome).
 */
const CONTENT = {
  intro:
    "The software I use to take an idea from first sketch to final files.",
  tools: [
    {
      mark: "Ps",
      name: "Adobe Photoshop",
      usage: "Photo editing, retouching, and compositing.",
    },
    {
      mark: "Ai",
      name: "Adobe Illustrator",
      usage: "Logos, vector artwork, and illustration.",
    },
    {
      mark: "Id",
      name: "Adobe InDesign",
      usage: "Print and editorial layouts.",
    },
    {
      mark: "Fi",
      name: "Figma",
      usage: "Digital layouts and working with others.",
    },
    {
      mark: "Lr",
      name: "Adobe Lightroom",
      usage: "Color correction and photo batches.",
    },
    {
      mark: "Cv",
      name: "Canva",
      usage: "Fast, editable social media templates.",
    },
  ],
};

export default function Tools() {
  return (
    <section id="tools" className="bg-[#131114] px-4 py-28 md:px-8 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12 md:gap-16">
        {/* Judul: menempel saat scroll di desktop */}
        <div className="md:col-span-4 md:self-start md:sticky md:top-32">
          <Reveal>
            <h2 className="font-[family-name:var(--font-poppins)] text-[clamp(2.75rem,9vw,5.5rem)] font-semibold leading-none tracking-[-0.06em] text-[#f5f5f5]">
              Tools
            </h2>
            <p className="mt-6 max-w-sm font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393] md:text-xl">
              {CONTENT.intro}
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 md:col-span-8 md:gap-5">
          {CONTENT.tools.map((tool, i) => (
            <li key={tool.name}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#1A171C] p-6 transition-colors duration-300 hover:border-white/25 md:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#f5f5f5]">
                    {tool.mark}
                  </span>
                  <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-lg font-semibold tracking-tight text-[#f5f5f5]">
                    {tool.name}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393]">
                    {tool.usage}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}