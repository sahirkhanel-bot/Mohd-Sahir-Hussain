/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Expertise } from "./components/Expertise";
import { Experience } from "./components/Experience";
import { Competencies } from "./components/Competencies";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Header />
      <main>
        <Hero />
        <Expertise />
        <Experience />
        <Competencies />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
