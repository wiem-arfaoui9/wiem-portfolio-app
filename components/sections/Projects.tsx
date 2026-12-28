import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="03 / Projets"
          title="Projets réalisés."
          description="Quatre applications web, avec leurs fonctionnalités, leur architecture et ma contribution."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
