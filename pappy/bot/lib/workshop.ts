import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));
const workshopRoot = path.join(packageRoot, "workshop");

const WORKSHOP_HOME = "https://github.com/matomizer/emberharbor";

export type WorkshopEntry = {
  path: string;
  kind: "file" | "directory";
};

function resolveSafe(relativePath: string): string {
  const cleaned = relativePath.replaceAll("\\", "/").replace(/^\/+/, "");
  if (!cleaned || cleaned.includes("..")) {
    throw new Error("Path must stay inside the workshop (no .. segments).");
  }
  const absolute = path.resolve(workshopRoot, cleaned);
  if (
    absolute !== workshopRoot &&
    !absolute.startsWith(workshopRoot + path.sep)
  ) {
    throw new Error("Path must stay inside the workshop.");
  }
  return absolute;
}

export async function workshopOverview() {
  const projects = await listRelative("projects");
  const notes = await listRelative("notes");
  return {
    name: "Emberharbor",
    role: "Pappy's workshop home",
    url: WORKSHOP_HOME,
    layout: {
      projects: "One folder per project",
      notes: "Ideas and how-tos",
    },
    projects: projects.map((entry) => entry.path),
    notes: notes.map((entry) => entry.path),
  };
}

export async function listRelative(
  relativeDir: string,
): Promise<WorkshopEntry[]> {
  const absolute = resolveSafe(relativeDir);
  const names = await readdir(absolute);
  const entries: WorkshopEntry[] = [];
  for (const name of names) {
    const full = path.join(absolute, name);
    const info = await stat(full);
    entries.push({
      path: path.posix.join(relativeDir.replaceAll("\\", "/"), name),
      kind: info.isDirectory() ? "directory" : "file",
    });
  }
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}

export async function readWorkshopFile(relativePath: string) {
  const absolute = resolveSafe(relativePath);
  const info = await stat(absolute);
  if (!info.isFile()) {
    throw new Error(`Not a file: ${relativePath}`);
  }
  const content = await readFile(absolute, "utf8");
  return {
    path: relativePath.replaceAll("\\", "/"),
    content,
  };
}

export { WORKSHOP_HOME, workshopRoot };
