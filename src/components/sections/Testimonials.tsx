
import { Quote, Star } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    name: "Alex Morgan",
    role: "Business Owner",
    company: "Demo Company",
    quote:
      "The team understood our business requirements and translated our ideas into a clear digital experience.",
  },
  {
    name: "Sophia Williams",
    role: "Marketing Director",
    company: "Demo Studio",
    quote:
      "A thoughtful approach to technology and design. The entire experience was smooth and professional.",
  },
  {
    name: "Daniel Carter",
    role: "Startup Founder",
    company: "Demo Ventures",
    quote:
      "We appreciated the focus on usability, communication and finding the right solution for our needs.",
  },
];

export default function Testimonials() {
  return (
    <section className="border-t border-white/[0.05] bg-[#080b12] py-24 sm:py-32">
      <div className="container mx-auto">

        <div className="mb-16">
          <SectionHeading
            eyebrow="Client Experiences"
            title="Built on Trust. Driven by Results."
            description="Strong partnerships begin with understanding, communication and a shared vision for success."
            align="center"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-3xl border border-white/10 bg-[#101725] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30"
            >

              <Quote
                size={30}
                className="text-blue-400"
              />

              <div className="mt-7 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={15}
                    className="fill-blue-400 text-blue-400"
                  />
                ))}
              </div>

              <p className="mt-6 min-h-32 text-sm leading-8 text-gray-300">
                "{item.quote}"
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <h3 className="font-semibold text-white">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.role} · {item.company}
                </p>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
