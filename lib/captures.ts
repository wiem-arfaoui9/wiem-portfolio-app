import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Capture, Project } from "@/types";

/** Captures du projet réellement présentes dans /public/projets (les autres sont ignorées). */
export function getCaptures(project: Project): (Capture & { src: string })[] {
  return (project.captures ?? [])
    .filter((c) => existsSync(join(process.cwd(), "public", "projets", c.file)))
    .map((c) => ({ ...c, src: `/projets/${c.file}` }));
}
