import { motion } from "motion/react";
import { Zap, ShieldCheck, Settings, Users, Building2, HardHat } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { resumeData } from "../data/resume";

const icons = [
  Zap,
  HardHat,
  Building2,
  Settings,
  ShieldCheck,
  Users,
  Settings,
  Zap,
];

export function Expertise() {
  const { coreExpertise } = resumeData;

  return (
    <section id="expertise" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Core Expertise"
          subtitle="Specialized skills and domains of engineering leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreExpertise.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center mb-6 group-hover:bg-emerald-500/10 transition-colors">
                  <Icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-medium text-white leading-tight">
                  {item}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
