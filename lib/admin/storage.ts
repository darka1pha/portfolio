import fs from 'fs/promises';
import path from 'path';
import type { Project } from '@/lib/constants/projects';
import bundledProjects from '@/data/projects.json';

export type StorageMode = 'github' | 'local' | 'unconfigured-vercel';

export interface StorageStatus {
  mode: StorageMode;
  repo: string;
  branch: string;
}

export interface PersistResult {
  ok: boolean;
  mode: StorageMode;
  commitSha?: string;
  commitUrl?: string;
  error?: string;
}

interface PersistOptions {
  projects: Project[];
  commitMessage: string;
  imageUpload?: {
    filename: string; // e.g. 'my-app.webp'
    base64Data: string; // pure base64 without data: prefix
  };
}

const DEFAULT_REPO = 'darka1pha/portfolio';
const DEFAULT_BRANCH = 'main';

export function getStorageStatus(): StorageStatus {
  const repo = (process.env.GITHUB_REPO || DEFAULT_REPO).trim();
  const branch = (process.env.GITHUB_BRANCH || DEFAULT_BRANCH).trim();
  const hasGithubToken = Boolean(
    process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim().length > 0
  );

  if (hasGithubToken) {
    return { mode: 'github', repo, branch };
  }
  if (process.env.VERCEL === '1') {
    return { mode: 'unconfigured-vercel', repo, branch };
  }
  return { mode: 'local', repo, branch };
}

async function githubRequest<T>(
  endpoint: string,
  init: RequestInit = {}
): Promise<T> {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    throw new Error('Missing GITHUB_TOKEN environment variable.');
  }

  const res = await fetch(`https://api.github.com${endpoint}`, {
    ...init,
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(
      `GitHub API error (${res.status} on ${endpoint}): ${body.slice(0, 220)}`
    );
  }

  return (await res.json()) as T;
}

export async function readProjectsForAdmin(): Promise<{
  projects: Project[];
  warning?: string;
}> {
  const status = getStorageStatus();

  if (status.mode === 'github') {
    try {
      const encodedBranch = encodeURIComponent(status.branch);
      const data = await githubRequest<{ content: string; encoding: string }>(
        `/repos/${status.repo}/contents/data/projects.json?ref=${encodedBranch}`
      );
      const raw = Buffer.from(data.content.replace(/\s/g, ''), 'base64').toString(
        'utf8'
      );
      return { projects: JSON.parse(raw) as Project[] };
    } catch (err) {
      return {
        projects: bundledProjects as Project[],
        warning:
          err instanceof Error
            ? `Could not fetch live projects.json from GitHub (${err.message}). Showing bundled snapshot.`
            : 'Could not fetch live projects.json from GitHub.',
      };
    }
  }

  if (status.mode === 'local') {
    try {
      const jsonPath = path.join(process.cwd(), 'data', 'projects.json');
      const raw = await fs.readFile(jsonPath, 'utf8');
      return { projects: JSON.parse(raw) as Project[] };
    } catch {
      return { projects: bundledProjects as Project[] };
    }
  }

  return {
    projects: bundledProjects as Project[],
    warning:
      'Running on Vercel without GITHUB_TOKEN. Add GITHUB_TOKEN in Vercel Project Settings → Environment Variables to enable saving.',
  };
}

export async function persistProjectsChange({
  projects,
  commitMessage,
  imageUpload,
}: PersistOptions): Promise<PersistResult> {
  const status = getStorageStatus();

  if (status.mode === 'unconfigured-vercel') {
    return {
      ok: false,
      mode: status.mode,
      error:
        'Vercel filesystem is read-only. Please set GITHUB_TOKEN in Vercel Environment Variables to commit changes to GitHub.',
    };
  }

  const serializedJson = `${JSON.stringify(projects, null, 2)}\n`;

  // Local development disk persistence
  if (status.mode === 'local') {
    try {
      if (imageUpload) {
        const imagesDir = path.join(
          process.cwd(),
          'public',
          'images',
          'projects'
        );
        await fs.mkdir(imagesDir, { recursive: true });
        const imgBuffer = Buffer.from(imageUpload.base64Data, 'base64');
        await fs.writeFile(
          path.join(imagesDir, imageUpload.filename),
          imgBuffer
        );
      }

      const jsonPath = path.join(process.cwd(), 'data', 'projects.json');
      await fs.writeFile(jsonPath, serializedJson, 'utf8');

      return { ok: true, mode: 'local' };
    } catch (err) {
      return {
        ok: false,
        mode: 'local',
        error:
          err instanceof Error
            ? err.message
            : 'Failed writing project files locally.',
      };
    }
  }

  // GitHub Atomic Commit Persistence (Single commit for image + projects.json -> single Vercel deploy)
  try {
    const { repo, branch } = status;

    const refData = await githubRequest<{ object: { sha: string } }>(
      `/repos/${repo}/git/ref/heads/${encodeURIComponent(branch)}`
    );
    const latestCommitSha = refData.object.sha;

    const commitData = await githubRequest<{ tree: { sha: string } }>(
      `/repos/${repo}/git/commits/${latestCommitSha}`
    );
    const baseTreeSha = commitData.tree.sha;

    const treeEntries: Array<{
      path: string;
      mode: '100644';
      type: 'blob';
      sha: string;
    }> = [];

    if (imageUpload) {
      const imgBlob = await githubRequest<{ sha: string }>(
        `/repos/${repo}/git/blobs`,
        {
          method: 'POST',
          body: JSON.stringify({
            content: imageUpload.base64Data,
            encoding: 'base64',
          }),
        }
      );

      treeEntries.push({
        path: `public/images/projects/${imageUpload.filename}`,
        mode: '100644',
        type: 'blob',
        sha: imgBlob.sha,
      });
    }

    const jsonBlob = await githubRequest<{ sha: string }>(
      `/repos/${repo}/git/blobs`,
      {
        method: 'POST',
        body: JSON.stringify({
          content: serializedJson,
          encoding: 'utf-8',
        }),
      }
    );

    treeEntries.push({
      path: 'data/projects.json',
      mode: '100644',
      type: 'blob',
      sha: jsonBlob.sha,
    });

    const newTree = await githubRequest<{ sha: string }>(
      `/repos/${repo}/git/trees`,
      {
        method: 'POST',
        body: JSON.stringify({
          base_tree: baseTreeSha,
          tree: treeEntries,
        }),
      }
    );

    const newCommit = await githubRequest<{ sha: string; html_url: string }>(
      `/repos/${repo}/git/commits`,
      {
        method: 'POST',
        body: JSON.stringify({
          message: commitMessage,
          tree: newTree.sha,
          parents: [latestCommitSha],
        }),
      }
    );

    await githubRequest(
      `/repos/${repo}/git/refs/heads/${encodeURIComponent(branch)}`,
      {
        method: 'PATCH',
        body: JSON.stringify({
          sha: newCommit.sha,
          force: false,
        }),
      }
    );

    return {
      ok: true,
      mode: 'github',
      commitSha: newCommit.sha.slice(0, 7),
      commitUrl: newCommit.html_url,
    };
  } catch (err) {
    return {
      ok: false,
      mode: 'github',
      error:
        err instanceof Error
          ? err.message
          : 'Failed committing changes to GitHub.',
    };
  }
}
