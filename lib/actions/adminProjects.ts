'use server';

import { revalidatePath } from 'next/cache';
import type { Project } from '@/lib/constants/projects';
import {
  clearAdminSession,
  isAdminAuthenticated,
  verifyAndCreateAdminSession,
} from '@/lib/admin/auth';
import {
  persistProjectsChange,
  readProjectsForAdmin,
  type PersistResult,
} from '@/lib/admin/storage';
import {
  adminProjectInputSchema,
  type AdminProjectInput,
} from '@/lib/admin/validation';

export interface AdminActionResponse extends Partial<PersistResult> {
  ok: boolean;
  projects?: Project[];
  error?: string;
}

export async function adminLoginAction(
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const result = await verifyAndCreateAdminSession(password);
  if (result.ok) {
    revalidatePath('/admin');
  }
  return result;
}

export async function adminLogoutAction(): Promise<void> {
  await clearAdminSession();
  revalidatePath('/admin');
}

export async function saveProjectAction(
  rawInput: AdminProjectInput
): Promise<AdminActionResponse> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: 'Session expired. Please sign in again.' };
  }

  const parsed = adminProjectInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Invalid project fields.',
    };
  }

  const input = parsed.data;
  const { projects } = await readProjectsForAdmin();
  const isEditing = Boolean(input.originalSlug);

  if (!isEditing && projects.some((p) => p.slug === input.slug)) {
    return {
      ok: false,
      error: `A project with slug "${input.slug}" already exists.`,
    };
  }

  if (
    isEditing &&
    input.originalSlug !== input.slug &&
    projects.some((p) => p.slug === input.slug)
  ) {
    return {
      ok: false,
      error: `Cannot rename slug: "${input.slug}" is already used by another project.`,
    };
  }

  let imagePath = input.image || '';
  let imageUpload: { filename: string; base64Data: string } | undefined;

  if (input.newImageWebpDataUrl) {
    const base64Data = input.newImageWebpDataUrl.replace(
      /^data:image\/webp;base64,/,
      ''
    );
    const filename = `${input.slug}.webp`;
    imagePath = `/images/projects/${filename}`;
    imageUpload = { filename, base64Data };
  }

  if (!imagePath) {
    return {
      ok: false,
      error: 'Please upload a project thumbnail image.',
    };
  }

  const nextProject: Project = {
    slug: input.slug,
    title: input.title,
    category: input.category,
    domain: input.domain,
    tagline: input.tagline,
    description: input.description,
    role: input.role,
    metrics: input.metrics,
    workflow: input.workflow,
    features: input.features,
    ...(input.impact ? { impact: input.impact } : {}),
    featured: input.featured,
    image: imagePath,
    ...(input.blurDataURL ? { blurDataURL: input.blurDataURL } : {}),
    tags: input.tags,
    ...(input.liveUrl ? { liveUrl: input.liveUrl } : {}),
    ...(input.githubUrl ? { githubUrl: input.githubUrl } : {}),
    ...(input.highlight ? { highlight: input.highlight } : {}),
  };

  let updatedProjects: Project[];
  if (isEditing) {
    const idx = projects.findIndex((p) => p.slug === input.originalSlug);
    if (idx === -1) {
      updatedProjects = [nextProject, ...projects];
    } else {
      updatedProjects = [...projects];
      updatedProjects[idx] = nextProject;
    }
  } else {
    updatedProjects =
      input.placement === 'bottom'
        ? [...projects, nextProject]
        : [nextProject, ...projects];
  }

  const commitMessage = isEditing
    ? `chore(projects): update ${nextProject.title} (${nextProject.slug})`
    : `feat(projects): add ${nextProject.title} (${nextProject.slug})`;

  const persist = await persistProjectsChange({
    projects: updatedProjects,
    commitMessage,
    imageUpload,
  });

  if (!persist.ok) {
    return { ok: false, error: persist.error, mode: persist.mode };
  }

  revalidatePath('/', 'layout');
  return {
    ...persist,
    ok: true,
    projects: updatedProjects,
  };
}

export async function deleteProjectAction(
  slug: string
): Promise<AdminActionResponse> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: 'Session expired. Please sign in again.' };
  }

  const { projects } = await readProjectsForAdmin();
  const target = projects.find((p) => p.slug === slug);
  if (!target) {
    return { ok: false, error: `Project "${slug}" was not found.` };
  }

  const updatedProjects = projects.filter((p) => p.slug !== slug);
  const persist = await persistProjectsChange({
    projects: updatedProjects,
    commitMessage: `chore(projects): remove ${target.title} (${slug})`,
  });

  if (!persist.ok) {
    return { ok: false, error: persist.error, mode: persist.mode };
  }

  revalidatePath('/', 'layout');
  return {
    ...persist,
    ok: true,
    projects: updatedProjects,
  };
}

export async function reorderProjectsAction(
  orderedSlugs: string[]
): Promise<AdminActionResponse> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: 'Session expired. Please sign in again.' };
  }

  const { projects } = await readProjectsForAdmin();
  const bySlug = new Map(projects.map((p) => [p.slug, p]));

  const reordered: Project[] = [];
  for (const slug of orderedSlugs) {
    const item = bySlug.get(slug);
    if (item) {
      reordered.push(item);
      bySlug.delete(slug);
    }
  }
  // Append any remaining items not present in orderedSlugs
  for (const leftover of Array.from(bySlug.values())) {
    reordered.push(leftover);
  }

  const persist = await persistProjectsChange({
    projects: reordered,
    commitMessage: 'chore(projects): reorder portfolio projects',
  });

  if (!persist.ok) {
    return { ok: false, error: persist.error, mode: persist.mode };
  }

  revalidatePath('/', 'layout');
  return {
    ...persist,
    ok: true,
    projects: reordered,
  };
}

export async function toggleProjectFeaturedAction(
  slug: string
): Promise<AdminActionResponse> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: 'Session expired. Please sign in again.' };
  }

  const { projects } = await readProjectsForAdmin();
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { ok: false, error: `Project "${slug}" was not found.` };
  }

  const updatedProjects = [...projects];
  const current = updatedProjects[idx];
  updatedProjects[idx] = { ...current, featured: !current.featured };

  const persist = await persistProjectsChange({
    projects: updatedProjects,
    commitMessage: `chore(projects): ${
      !current.featured ? 'feature' : 'unfeature'
    } ${current.title}`,
  });

  if (!persist.ok) {
    return { ok: false, error: persist.error, mode: persist.mode };
  }

  revalidatePath('/', 'layout');
  return {
    ...persist,
    ok: true,
    projects: updatedProjects,
  };
}
