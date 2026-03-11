import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { resumeData } from "../data/resume";

export function Experience() {
  const { experience } = resumeData;

  return (
    <section id="experience" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Professional Experience"
          subtitle="Track record of leading and delivering complex engineering projects."
        />

        <div className="relative border-l border-zinc-800 ml-4 md:ml-6 space-y-16">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-zinc-900 border-2 border-emerald-500" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-1">
                    {job.role}
                  </h3>
                  <div className="flex items-center gap-2 text-emerald-400 font-medium text-lg">
                    <Briefcase className="w-4 h-4" />
                    {job.company}
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {job.dates}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {job.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500/50 shrink-0" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
                    Leadership Scope
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job.leadershipScope.map((scope, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300"
                      >
                        {scope}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
