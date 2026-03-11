import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";
import { resumeData } from "../data/resume";

export function Competencies() {
  const { technicalCompetencies } = resumeData;

  const categories = [
    {
      title: "Power Systems",
      items: technicalCompetencies.powerSystems,
    },
    {
      title: "Design & Engineering",
      items: technicalCompetencies.designAndEngineering,
    },
    {
      title: "Systems & Controls",
      items: technicalCompetencies.systemsAndControls,
    },
    {
      title: "Standards & Compliance",
      items: technicalCompetencies.standardsAndCompliance,
    },
    {
      title: "Software & Tools",
      items: technicalCompetencies.softwareAndTools,
    },
  ];

  return (
    <section id="competencies" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Technical Competencies"
          subtitle="Comprehensive expertise across electrical systems, design, and compliance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800"
            >
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-sm font-bold">
                  0{index + 1}
                </span>
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-400">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
