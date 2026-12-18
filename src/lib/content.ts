import { createReader } from '@keystatic/core/reader';
import Markdoc from '@markdoc/markdoc';
import keystaticConfig from '../../keystatic.config';

/** Reads the content files written by the admin. Runs at build time only. */
export const reader = createReader(process.cwd(), keystaticConfig);

const byOrder = <T extends { entry: { order?: number | null } }>(a: T, b: T) =>
  (a.entry.order ?? 99) - (b.entry.order ?? 99);

export async function getSite() {
  const [profile, documents, publications] = await Promise.all([
    reader.singletons.profile.readOrThrow(),
    reader.singletons.documents.readOrThrow(),
    reader.collections.publications.all(),
  ]);
  return { profile, documents, hasPublications: publications.length > 0 };
}

export async function getProjects() {
  const all = await reader.collections.projects.all();
  return all.sort(byOrder);
}

export async function getExperience() {
  return (await reader.collections.experience.all()).sort(byOrder);
}

export async function getEducation() {
  return (await reader.collections.education.all()).sort(byOrder);
}

export async function getAwards() {
  return (await reader.collections.awards.all()).filter((a) => a.entry.isPublic).sort(byOrder);
}

export async function getActivities() {
  return (await reader.collections.activities.all()).sort(byOrder);
}

export async function getTestimonials() {
  return (await reader.collections.testimonials.all()).filter((t) => t.entry.isPublic);
}

/** Turns a Markdoc field from the admin into HTML. */
export async function renderMarkdoc(content: () => Promise<{ node: any }>) {
  const { node } = await content();
  return Markdoc.renderers.html(Markdoc.transform(node));
}

export const areaLabels: Record<string, string> = {
  'full-stack': 'Full-stack',
  backend: 'Backend',
  data: 'Data',
  ml: 'Machine learning',
  research: 'Research',
};
