
import Link from "next/link";

import {
  ArrowUpRight,
  Code2,
  Smartphone,
  Palette,
  TrendingUp,
  Cloud,
  MonitorCog,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

type Service = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive and scalable websites designed to strengthen your digital presence and support business growth.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Mobile App Development",
    description:
      "Intuitive Android and mobile applications that help businesses connect with customers wherever they are.",
    icon: Smartphone,
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "User-focused interfaces and engaging experiences that make digital products easier and more enjoyable to use.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Digital Strategy",
    description:
      "Practical digital strategies that help businesses identify opportunities and make smarter technology decisions.",
    icon: TrendingUp,
  },
  {
    number: "05",
    title: "Cloud Solutions",
    description:
      "Modern cloud infrastructure and deployment solutions designed for flexibility, reliability and scalability.",
    icon: Cloud,
  },
  {
    number: "06",
    title: "Technology Consulting",
    description:
      "Expert guidance to help businesses choose the right technologies and improve their digital operations.",
    icon: MonitorCog,
  },
];

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0d1420] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#111c2d] sm:p-8">

      {/* Card Number */}
      <span className="absolute top-7 right-7 text-sm font-medium text-gray-600">
        {service.number}
      </span>

      {/* Icon */}
      <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 transition-all duration-300 group-hover:bg-blue-600">
        <Icon
          size={27}
          className="text-blue-400 transition-colors group-hover:text-white"
        />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-white">
        {service.title}
      </h3>

      <p className="mt-4 min-h-24 text-sm leading-7 text-gray-400">
        {service.description}
      </p>

      {/* Learn More */}
      <Link
        href="/#services"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More

        <ArrowUpRight
          size={17}
          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </Link>

      {/* Hover Glow */}
      <div className="pointer-events-none absolute -right-16 -bottom-20 h-40 w-40 rounded-full bg-blue-600/0 blur-3xl transition-all duration-500 group-hover:bg-blue-600/10" />

    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.05] bg-[#080b12] py-24 sm:py-32"
    >
      <div className="container relative z-10 mx-auto">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <SectionHeading
            eyebrow="What We Do"
            title="Solutions Designed for What's Next."
            description="From the first idea to the final product, we bring technology, creativity and strategy together to help businesses move forward."
          />

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-blue-500/50 hover:bg-blue-500/10"
          >
            Explore All Services
            <ArrowUpRight size={17} />
          </Link>

        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <ServiceCard
              key={service.number}
              service={service}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
