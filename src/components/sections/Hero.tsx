
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Sparkles,
} from "lucide-react";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years of Experience" },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[120px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container relative z-10 mx-auto grid items-center gap-16 py-20 lg:grid-cols-2">

        {/* Left Content */}
        <div>

          {/* Eyebrow */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">
            <Sparkles size={15} className="text-blue-400" />

            <span className="text-xs font-medium tracking-wide text-blue-300">
              DIGITAL INNOVATION & STRATEGY
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-2xl text-5xl leading-[1.1] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            We Build
            <span className="block">Digital</span>

            <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
              Possibilities.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-lg text-base leading-8 text-gray-400 sm:text-lg">
            We help ambitious businesses transform ideas into
            powerful digital experiences through technology,
            strategy and innovation.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">

            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25"
            >
              Start a Project

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/#projects"
              className="inline-flex items-center gap-3 rounded-full border border-white/10 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-blue-500/50 hover:bg-white/5"
            >
              <Play size={15} className="fill-current" />

              Explore Work
            </Link>

          </div>

          {/* Statistics */}
          <div className="mt-16 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-8">

            {stats.map((stat) => (
              <div key={stat.label}>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">

          {/* Outer Glow */}
          <div className="absolute h-72 w-72 rounded-full bg-blue-600/20 blur-[90px] sm:h-96 sm:w-96" />

          {/* Main Visual */}
          <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center rounded-[40px] border border-white/10 bg-gradient-to-br from-[#17233a] via-[#0d1422] to-[#080b12] shadow-2xl shadow-blue-950/40">

            {/* Orbit Rings */}
            <div className="absolute h-[75%] w-[75%] rounded-full border border-blue-400/20" />

            <div className="absolute h-[55%] w-[55%] rounded-full border border-blue-400/20" />

            <div className="absolute h-[35%] w-[35%] rounded-full border border-blue-400/20" />

            {/* Center Orb */}
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-900 shadow-[0_0_100px_rgba(59,130,246,0.45)] sm:h-52 sm:w-52">

              <div className="absolute inset-3 rounded-full border border-white/20" />

              <Sparkles
                size={65}
                className="text-white drop-shadow-lg"
              />
            </div>

            {/* Floating Card 1 */}
            <div className="absolute left-4 top-12 rounded-2xl border border-white/10 bg-[#151f30]/90 p-4 shadow-xl backdrop-blur-xl sm:left-0">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/20 p-2">
                  <ArrowUpRight size={18} className="text-blue-400" />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Business Growth
                  </p>
                  <p className="text-sm font-bold text-white">
                    Innovation First
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute bottom-12 right-4 rounded-2xl border border-white/10 bg-[#151f30]/90 p-4 shadow-xl backdrop-blur-xl sm:right-0">
              <p className="text-xs text-gray-400">
                Our Approach
              </p>

              <p className="mt-1 text-sm font-bold text-white">
                Strategy + Technology
              </p>

              <div className="mt-3 h-1.5 w-32 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-blue-500" />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
