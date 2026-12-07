
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

const projects = [
  {
    number: "01",
    title: "Digital Commerce",
    category: "E-Commerce",
    description:
      "A modern shopping experience designed to make online product discovery and purchasing simple.",
    gradient: "bg-gradient-to-br from-blue-700 to-indigo-950",
  },
  {
    number: "02",
    title: "Business Intelligence",
    category: "SaaS Platform",
    description:
      "A business dashboard concept that brings important operational insights into one interface.",
    gradient: "bg-gradient-to-br from-violet-700 to-purple-950",
  },
  {
    number: "03",
    title: "Fintech Experience",
    category: "Finance",
    description:
      "A clean digital finance interface concept focused on accessibility and clear information.",
    gradient: "bg-gradient-to-br from-cyan-700 to-blue-950",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/[0.05] bg-[#0b101a] py-24 sm:py-32"
    >
      <div className="container mx-auto">

        <div className="mb-14">
          <SectionHeading
            eyebrow="Our Work"
            title="Ideas Brought to Life."
            description="Explore our sample digital experiences, designed around usability, innovation and business objectives."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.number}
              {...project}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
          >
            Have a project in mind?
            <ArrowRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
