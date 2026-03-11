import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { resumeData } from "../data/resume";

export function Education() {
  const { education, certifications } = resumeData;

  return (
    <section id="education" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Education & Credentials"
          subtitle="Academic background and professional certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-6 border-l border-zinc-800"
                >
                  <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-emerald-500" />
                  <h4 className="text-lg font-medium text-white mb-1">
                    {edu.degree}
                  </h4>
                  <div className="text-emerald-400 font-medium mb-2">
                    {edu.institution}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-zinc-500">
                    <span>{edu.location}</span>
                    <span>&bull;</span>
                    <span>{edu.dates}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Certifications</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-start gap-3"
                >
                  <Award className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-300 leading-relaxed">
                    {cert}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
