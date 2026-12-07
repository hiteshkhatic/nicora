
import Link from "next/link";
import {
  ArrowRight,
  Target,
  Lightbulb,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

const strengths = [
  "Business-focused digital solutions",
  "Modern technology and innovation",
  "Transparent communication",
  "Long-term growth partnerships",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.05] bg-[#0b101a] py-24 sm:py-32"
    >
      <div className="container relative z-10 mx-auto">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <SectionHeading
              eyebrow="About Nexora"
              title="Turning Ideas Into Meaningful Impact."
              description="We believe technology should do more than solve problems. It should create opportunities, simplify business operations and unlock new possibilities for growth."
            />

            <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400">
              Nexora is a digital solutions and consulting company
              focused on helping ambitious businesses navigate
              the evolving digital landscape.
            </p>

            {/* Strengths */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {strengths.map((strength) => (
                <div
                  key={strength}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-400"
                  />

                  <span className="text-sm leading-6 text-gray-300">
                    {strength}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/#about"
              className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-blue-400"
            >
              Discover Our Story

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Right Content */}
          <div className="relative">

            {/* Background Glow */}
            <div className="absolute -inset-8 rounded-full bg-blue-600/10 blur-[100px]" />

            <div className="relative grid gap-5 sm:grid-cols-2">

              {/* Mission Card */}
              <div className="rounded-3xl border border-white/10 bg-[#111a29] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 sm:mt-12">

                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15">
                  <Target
                    size={25}
                    className="text-blue-400"
                  />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Our Mission
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  To empower businesses with meaningful digital
                  solutions that improve efficiency and create
                  sustainable opportunities.
                </p>
              </div>

              {/* Vision Card */}
              <div className="rounded-3xl border border-white/10 bg-[#111a29] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40">

                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15">
                  <Lightbulb
                    size={25}
                    className="text-indigo-400"
                  />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Our Vision
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  To become a trusted partner for organizations
                  seeking innovation, transformation and
                  meaningful growth.
                </p>
              </div>

              {/* Bottom Feature Card */}
              <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-[#111a29] p-7 sm:col-span-2">

                <div className="relative z-10 flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20">
                    <ShieldCheck
                      size={25}
                      className="text-blue-400"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Built Around Your Business
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      Every business is different. We focus on
                      understanding your goals before developing
                      solutions that support your direction.
                    </p>
                  </div>
                </div>

                <div className="absolute -right-10 -bottom-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
