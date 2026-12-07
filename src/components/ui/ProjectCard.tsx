
import { ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  number: string;
  title: string;
  category: string;
  description: string;
  gradient: string;
};

export default function ProjectCard({
  number,
  title,
  category,
  description,
  gradient,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#101725] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40">

      {/* Project Visual */}
      <div
        className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden ${gradient}`}
      >
        <div className="absolute inset-0 bg-black/10" />

        <div className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl transition-transform duration-500 group-hover:scale-110 sm:h-44 sm:w-44">
          <span className="text-5xl font-bold text-white/90 sm:text-6xl">
            {number}
          </span>
        </div>

        <span className="absolute top-5 left-5 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
          {category}
        </span>

        <ArrowUpRight
          size={24}
          className="absolute right-5 bottom-5 text-white transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>

      {/* Project Details */}
      <div className="p-7">
        <h3 className="text-xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-400">
          {description}
        </p>
      </div>
    </article>
  );
}
