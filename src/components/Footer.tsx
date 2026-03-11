import { resumeData } from "../data/resume";

export function Footer() {
  const { basics } = resumeData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-900 text-center">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 rounded bg-emerald-500 flex items-center justify-center text-zinc-950 font-bold text-xl">
            {basics.fullName.split(" ").map((n) => n[0]).join("").substring(0, 2)}
          </div>
          <h2 className="text-xl font-semibold text-white">{basics.fullName}</h2>
          <p className="text-zinc-500 text-sm max-w-md">
            {basics.headline}
          </p>
        </div>
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>&copy; {currentYear} {basics.fullName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href={`mailto:${basics.email}`} className="hover:text-white transition-colors">Email</a>
            <a href={`https://${basics.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
