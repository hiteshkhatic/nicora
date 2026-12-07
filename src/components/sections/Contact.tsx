
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.05] bg-[#0b101a] py-24 sm:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto">

        <div className="overflow-hidden rounded-[32px] border border-blue-500/20 bg-gradient-to-br from-[#172b4c] via-[#101b30] to-[#0d1420] px-7 py-16 text-center sm:px-16 sm:py-24">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/15">
            <Sparkles size={26} className="text-blue-400" />
          </div>

          <span className="mt-8 block text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Let's Work Together
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Have an Idea?
            <span className="block text-blue-400">
              Let's Build It.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
            Whether you're starting something new or improving
            an existing business, we'd love to hear about your
            vision and explore how we can help.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="mailto:hello@nicora.example?subject=Project%20Enquiry"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25"
            >
              <Mail size={17} />
              Send an Email
              <ArrowUpRight size={17} />
            </a>

            <a
              href="mailto:hello@nicora.example?subject=Let's%20Discuss%20a%20Project"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-white/5"
            >
              <MessageCircle size={17} />
              Let's Discuss
            </a>

          </div>

          <p className="mt-8 text-xs text-gray-500">
            Replace hello@nicora.example with the real business email before launch.
          </p>

        </div>
      </div>
    </section>
  );
}
