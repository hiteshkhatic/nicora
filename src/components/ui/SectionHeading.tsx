
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
        {eyebrow}
      </span>

      <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-base leading-8 text-gray-400">
        {description}
      </p>
    </div>
  );
}
