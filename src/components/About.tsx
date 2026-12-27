import { useLanguage } from '../context/LanguageContext';
import { ABOUT, splitLinks } from '../data/about';

function LinkedText({ value }: { value: string }) {
  return splitLinks(value).map((part, i) => {
    if (!part.href) return part.text;
    const external = part.href.startsWith('https://');
    return (
      <a
        key={i}
        href={part.href}
        className="text-link"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {part.text}
      </a>
    );
  });
}

export function About() {
  const { lang } = useLanguage();
  const about = ABOUT[lang];
  return (
    <article className="section">
      <h1 className="display text-[clamp(34px,4.6vw,58px)] leading-[1.04]">{about.title}</h1>
      <p className="section-lead">{about.intro}</p>
      <div className="about-sections">
        {about.sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.heading}</h2>
            <div>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <LinkedText value={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
