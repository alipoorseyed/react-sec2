import { portfolioData } from "../data/portfolio-data";

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id={about.id}
      aria-labelledby={`${about.id}-title`}
      className="border-t border-line py-14 sm:py-20"
    >
      <h2 id={`${about.id}-title`} className="text-heading text-ink">
        {about.title}
      </h2>

      <div className="mt-6 space-y-5">
        {about.paragraphs.map((paragraph, index) => (
          <p key={index} className="max-w-[36em] text-body text-ink">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
