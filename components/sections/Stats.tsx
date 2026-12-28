import { certifications } from "@/data/certifications";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";

// Chiffres calculés depuis /data : ils se mettent à jour tout seuls.
const stats = [
  { value: projects.length, label: "applications web" },
  { value: experience.length, label: "stages en entreprise" },
  { value: certifications.length, label: "certificats et attestations" },
];

export default function Stats() {
  return (
    <div className="px-6">
      <dl className="glass mx-auto grid max-w-6xl divide-y divide-border-subtle rounded-lg sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse px-7 py-6">
            <dt className="mt-1 text-sm text-ink-muted">{s.label}</dt>
            <dd className="font-display text-4xl font-bold text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
