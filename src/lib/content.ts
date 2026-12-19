import { createReader } from '@keystatic/core/reader';
import Markdoc from '@markdoc/markdoc';
import keystaticConfig from '../../keystatic.config';
import type { Lang } from './i18n';

/** Reads the content files written by the admin. Runs at build time only. */
export const reader = createReader(process.cwd(), keystaticConfig);

const byOrder = <T extends { entry: { order?: number | null } }>(a: T, b: T) =>
  (a.entry.order ?? 99) - (b.entry.order ?? 99);

const filled = (v: unknown) =>
  typeof v === 'string' ? v.trim() !== '' : Array.isArray(v) ? v.length > 0 : v != null;

/** Copies every non-empty translated field over the English entry. */
function overlay<T extends object>(en: T, fi: object | null | undefined, skip: string[] = []): T {
  if (!fi) return en;
  const out = { ...en } as Record<string, unknown>;
  for (const [k, v] of Object.entries(fi)) {
    if (k === 'key' || k === 'content' || k === 'galleryCaptions' || skip.includes(k)) continue;
    if (k in out && filled(v)) out[k] = v;
  }
  return out as T;
}

function captions<G extends { caption: string }>(gallery: readonly G[], fiCaptions?: readonly string[]): G[] {
  return gallery.map((g, i) => (fiCaptions?.[i]?.trim() ? { ...g, caption: fiCaptions[i] } : g));
}

/** Merges a Finnish overlay collection into an English one by file name. */
async function withFi<E extends { slug: string; entry: object }>(
  lang: Lang,
  en: E[],
  readFi: () => Promise<{ slug: string; entry: object }[]>,
): Promise<E[]> {
  if (lang !== 'fi') return en;
  const fi = new Map((await readFi()).map((x) => [x.slug, x.entry]));
  return en.map((e) => ({ ...e, entry: overlay(e.entry, fi.get(e.slug)) }));
}

export async function getSite(lang: Lang = 'en') {
  const [profile, documents, publications] = await Promise.all([
    reader.singletons.profile.readOrThrow(),
    reader.singletons.documents.readOrThrow(),
    reader.collections.publications.all(),
  ]);
  let p = profile;
  if (lang === 'fi') {
    const fi = await reader.singletons.profileFi.read();
    p = overlay(profile, fi);
    p = { ...p, gallery: captions(profile.gallery, fi?.galleryCaptions) };
  }
  return { profile: p, documents, hasPublications: publications.length > 0 };
}

export async function getSkills(lang: Lang = 'en') {
  const en = await reader.singletons.skills.read();
  if (!en || lang !== 'fi') return en;
  return overlay(en, await reader.singletons.skillsFi.read());
}

export async function getThesis(lang: Lang = 'en') {
  const en = await reader.singletons.thesis.readOrThrow();
  return lang === 'fi' ? overlay(en, await reader.singletons.thesisFi.read()) : en;
}

export async function getProjects(lang: Lang = 'en') {
  const en = (await reader.collections.projects.all()).sort(byOrder);
  if (lang !== 'fi') return en;
  const fi = new Map((await reader.collections.projectsFi.all()).map((x) => [x.slug, x.entry]));
  return en.map((e) => {
    const t = fi.get(e.slug);
    if (!t) return e;
    const entry = overlay(e.entry, t);
    return { ...e, entry: { ...entry, gallery: captions(e.entry.gallery, t.galleryCaptions), fiContent: t.content } };
  });
}

export async function getExperience(lang: Lang = 'en') {
  return withFi(lang, (await reader.collections.experience.all()).sort(byOrder), () => reader.collections.experienceFi.all());
}

export async function getEducation(lang: Lang = 'en') {
  return withFi(lang, (await reader.collections.education.all()).sort(byOrder), () => reader.collections.educationFi.all());
}

export async function getAwards(lang: Lang = 'en') {
  const en = (await reader.collections.awards.all()).filter((a) => a.entry.isPublic).sort(byOrder);
  return withFi(lang, en, () => reader.collections.awardsFi.all());
}

export async function getActivities(lang: Lang = 'en') {
  return withFi(lang, (await reader.collections.activities.all()).sort(byOrder), () => reader.collections.activitiesFi.all());
}

export async function getTestimonials() {
  return (await reader.collections.testimonials.all()).filter((t) => t.entry.isPublic);
}

/** Turns a Markdoc field from the admin into HTML. */
export async function renderMarkdoc(content: () => Promise<{ node: any }>) {
  const { node } = await content();
  return Markdoc.renderers.html(Markdoc.transform(node));
}

/** Uses the Finnish case study when it has text, otherwise the English one. */
export async function renderProjectBody(entry: { content: () => Promise<{ node: any }>; fiContent?: () => Promise<{ node: any }> }) {
  if (entry.fiContent) {
    const html = await renderMarkdoc(entry.fiContent);
    if (html.replace(/<[^>]+>/g, '').trim()) return html;
  }
  return renderMarkdoc(entry.content);
}

/** Kept for older templates; new code uses ui[lang].areas from i18n. */
export const areaLabels: Record<string, string> = {
  'full-stack': 'Full-stack', backend: 'Backend', data: 'Data', ml: 'Machine learning', research: 'Research',
};
