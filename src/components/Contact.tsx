import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { resumeData } from "../data/resume";

export function Contact() {
  const { basics } = resumeData;

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Get in Touch"
          subtitle="Available for lead and principal electrical engineering roles."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.a
            href={`mailto:${basics.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition-colors flex flex-col items-center text-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
              <Mail className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-1">Email</h3>
              <p className="text-zinc-400 text-sm">{basics.email}</p>
            </div>
          </motion.a>

          <motion.a
            href={`tel:${basics.phone}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition-colors flex flex-col items-center text-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
              <Phone className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-1">Phone</h3>
              <p className="text-zinc-400 text-sm">{basics.phone}</p>
            </div>
          </motion.a>

          <motion.a
            href={`https://${basics.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition-colors flex flex-col items-center text-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
              <Linkedin className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-1">LinkedIn</h3>
              <p className="text-zinc-400 text-sm">Connect Professionally</p>
            </div>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group p-8 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col items-center text-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
              <MapPin className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-1">Location</h3>
              <p className="text-zinc-400 text-sm">{basics.currentLocation}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
