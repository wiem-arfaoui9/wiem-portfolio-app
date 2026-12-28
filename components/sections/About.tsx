import SectionHeading from "@/components/ui/SectionHeading";

const strengths = [
  "Backend APIs",
  "DevOps et CI/CD",
  "Java et Spring Boot",
  "Laravel et API REST",
  "Angular",
  "React et Next.js",
  "Bases de données MySQL",
  "Contrôle d'accès par rôles",
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="01 / À propos" title="Développement full-stack, de la conception au déploiement." />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-ink-muted">
            <p>
              Je suis en 3e année de la Licence en Technologie de l&apos;Informatique (DSI) à l&apos;ISET Zaghouan, en
              Tunisie. J&apos;ai travaillé avec Spring Boot et Angular pendant mon stage chez SIGA, et avec Laravel, React
              et Next.js dans mes projets personnels. Côté DevOps, j&apos;ai mis en place Docker et un pipeline CI/CD GitHub
              Actions pour SmartDent.
            </p>
            <p>
              Je suis aussi webmaster du club IEEE de l&apos;ISET Zaghouan, membre actif du club de cybersécurité
              SecuriNets, et titulaire du certificat NVIDIA Fundamentals of Deep Learning.
            </p>
            <p className="text-ink">
              Je cherche un stage de PFE (2026/2027) en développement full-stack, pour contribuer à des projets concrets au
              sein d&apos;une équipe.
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {strengths.map((s) => (
              <li key={s} className="glass rounded-lg px-4 py-4 font-bold text-ink">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
