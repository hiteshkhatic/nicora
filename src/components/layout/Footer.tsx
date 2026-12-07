
import Link from "next/link";
import {
    ArrowUpRight
} from "lucide-react";

const footerLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#080b12]">

            <div className="container mx-auto py-16">

                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div className="lg:col-span-2">

                        <Link
                            href="/"
                            className="inline-flex items-center gap-2"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                                N
                            </span>

                            <span className="text-xl font-bold text-white">
                                nicora<span className="text-blue-500">.</span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                            Building meaningful digital experiences through
                            technology, creativity and business innovation.
                        </p>

                        <div className="flex items-center gap-4">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="text-sm text-gray-400 transition hover:text-white"
                            >
                                GitHub
                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="text-sm text-gray-400 transition hover:text-white"
                            >
                                LinkedIn
                            </a>

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="text-sm text-gray-400 transition hover:text-white"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="font-semibold text-white">
                            Quick Links
                        </h3>

                        <div className="mt-6 flex flex-col gap-4">
                            {footerLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm text-gray-400 transition-colors hover:text-blue-400"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-white">
                            Get in Touch
                        </h3>

                        <p className="mt-6 text-sm leading-7 text-gray-400">
                            Have a project in mind? Let's discuss your next
                            digital idea.
                        </p>

                        <a
                            href="mailto:hello@nexora.example"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
                        >
                            Email Us
                            <ArrowUpRight size={16} />
                        </a>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

                    <p className="text-xs text-gray-500">
                        © 2026 Nicora. All rights reserved.
                    </p>

                    <p className="text-xs text-gray-500">
                        Designed with purpose. Built for growth.
                    </p>

                </div>

            </div>
        </footer>
    );
}
