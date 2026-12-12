'use client';

import React, { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  HardDrive,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Save,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import type { Project } from '@/lib/constants/projects';
import type { StorageStatus } from '@/lib/admin/storage';
import {
  adminLogoutAction,
  deleteProjectAction,
  reorderProjectsAction,
  toggleProjectFeaturedAction,
  type AdminActionResponse,
} from '@/lib/actions/adminProjects';
import ProjectEditorModal from '@/components/admin/ProjectEditorModal';

interface AdminDashboardProps {
  initialProjects: Project[];
  storage: StorageStatus;
  initialWarning?: string;
}

export default function AdminDashboard({
  initialProjects,
  storage,
  initialWarning,
}: AdminDashboardProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [orderDirty, setOrderDirty] = useState(false);
  const [query, setQuery] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(
    null
  );

  const [banner, setBanner] = useState<{
    type: 'success' | 'error';
    text: string;
    commitUrl?: string;
    commitSha?: string;
  } | null>(null);

  const [isPending, startTransition] = useTransition();

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [projects, query]);

  const applyActionFeedback = (
    res: AdminActionResponse,
    successLabel: string
  ) => {
    if (!res.ok) {
      setBanner({
        type: 'error',
        text: res.error || 'Operation failed.',
      });
      return;
    }

    if (res.projects) {
      setProjects(res.projects);
    }
    setOrderDirty(false);

    if (res.mode === 'github') {
      setBanner({
        type: 'success',
        text: `${successLabel} — Committed to GitHub. Vercel will finish deploying the live update in ~25s.`,
        commitSha: res.commitSha,
        commitUrl: res.commitUrl,
      });
    } else {
      setBanner({
        type: 'success',
        text: `${successLabel} — Saved directly to data/projects.json.`,
      });
    }
    router.refresh();
  };

  const moveProject = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    setProjects(next);
    setOrderDirty(true);
  };

  const handleSaveOrder = () => {
    startTransition(async () => {
      const res = await reorderProjectsAction(projects.map((p) => p.slug));
      applyActionFeedback(res, 'Project order updated');
    });
  };

  const handleToggleFeatured = (slug: string) => {
    startTransition(async () => {
      const res = await toggleProjectFeaturedAction(slug);
      applyActionFeedback(res, 'Featured status updated');
    });
  };

  const handleDelete = (slug: string) => {
    startTransition(async () => {
      const res = await deleteProjectAction(slug);
      setConfirmDeleteSlug(null);
      applyActionFeedback(res, `Deleted "${slug}"`);
    });
  };

  const handleLogout = () => {
    startTransition(async () => {
      await adminLogoutAction();
      router.refresh();
    });
  };

  return (
    <div className='py-4 sm:py-8 space-y-8'>
      {/* Studio Top Header */}
      <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10'>
        <div className='space-y-1.5'>
          <div className='flex flex-wrap items-center gap-2'>
            <span className='text-xs font-mono font-bold uppercase tracking-widest text-teal-400'>
              Zero-DB Project Studio
            </span>

            {storage.mode === 'github' ? (
              <span className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'>
                <GitBranch size={12} />
                <span>
                  GitHub Sync: {storage.repo}@{storage.branch}
                </span>
              </span>
            ) : storage.mode === 'local' ? (
              <span className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-teal-500/15 text-teal-300 border border-teal-500/30'>
                <HardDrive size={12} />
                <span>Local Disk Mode (data/projects.json)</span>
              </span>
            ) : (
              <span className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30'>
                <AlertTriangle size={12} />
                <span>Missing GITHUB_TOKEN on Vercel</span>
              </span>
            )}
          </div>

          <h1 className='text-2xl sm:text-4xl font-extrabold text-white'>
            Manage Portfolio Projects ({projects.length})
          </h1>
        </div>

        <div className='flex flex-wrap items-center gap-2.5'>
          <button
            type='button'
            onClick={() => {
              setEditingProject(null);
              setIsEditorOpen(true);
            }}
            className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-500 text-black font-bold text-xs sm:text-sm hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20 active:scale-95'
          >
            <Plus size={16} />
            <span>Add Project</span>
          </button>

          <Link
            href='/works'
            className='inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-panel-subtle text-xs font-semibold text-zinc-300 hover:text-white'
          >
            <span>View Works</span>
            <ArrowUpRight size={14} />
          </Link>

          <button
            type='button'
            onClick={handleLogout}
            disabled={isPending}
            className='inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-panel-subtle text-xs font-semibold text-zinc-400 hover:text-rose-300'
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Warning Banner if GITHUB_TOKEN missing on Vercel */}
      {initialWarning && (
        <div className='p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs sm:text-sm text-amber-200'>
          <AlertTriangle size={18} className='text-amber-400 shrink-0 mt-0.5' />
          <div>{initialWarning}</div>
        </div>
      )}

      {/* Action Status Toast / Commit Link */}
      {banner && (
        <div
          className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm ${
            banner.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
          }`}
        >
          <div className='flex items-center gap-2.5'>
            <CheckCircle2 size={17} className='shrink-0' />
            <span>{banner.text}</span>
          </div>

          {banner.commitUrl && banner.commitSha && (
            <a
              href={banner.commitUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 border border-white/10 font-mono text-xs text-teal-300 hover:text-white'
            >
              <span>Commit {banner.commitSha}</span>
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      )}

      {/* Unsaved Reorder Bar */}
      {orderDirty && (
        <div className='p-4 rounded-2xl bg-teal-500/10 border border-teal-500/35 flex flex-wrap items-center justify-between gap-3'>
          <span className='text-xs sm:text-sm text-teal-200 font-medium'>
            You reordered the project list. Save to publish the new sequence.
          </span>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => {
                setProjects(initialProjects);
                setOrderDirty(false);
              }}
              disabled={isPending}
              className='px-4 py-1.5 rounded-full text-xs font-semibold text-zinc-300 hover:text-white'
            >
              Discard
            </button>
            <button
              type='button'
              onClick={handleSaveOrder}
              disabled={isPending}
              className='inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-teal-500 text-black font-bold text-xs hover:bg-teal-400'
            >
              {isPending ? (
                <Loader2 size={14} className='animate-spin' />
              ) : (
                <Save size={14} />
              )}
              <span>Save Order</span>
            </button>
          </div>
        </div>
      )}

      {/* Quick Filter */}
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div className='relative w-full sm:w-80'>
          <Search
            size={14}
            className='absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500'
          />
          <input
            type='text'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Filter by title, slug, or domain...'
            className='w-full pl-9 pr-4 py-2 rounded-full text-xs bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-teal-500/50'
          />
        </div>

        <p className='text-xs text-zinc-500 font-mono'>
          Top 4 ★ Featured projects appear on the Homepage
        </p>
      </div>

      {/* Projects List */}
      <div className='space-y-3'>
        {filteredProjects.map((project) => {
          const realIndex = projects.findIndex((p) => p.slug === project.slug);
          const isConfirmingDelete = confirmDeleteSlug === project.slug;

          return (
            <div
              key={project.slug}
              className='glass-panel rounded-2xl p-4 border border-white/10 hover:border-teal-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4'
            >
              <div className='flex items-center gap-4 min-w-0'>
                {/* Reorder Controls */}
                {!query.trim() && (
                  <div className='flex flex-col gap-1 shrink-0'>
                    <button
                      type='button'
                      onClick={() => moveProject(realIndex, -1)}
                      disabled={realIndex === 0 || isPending}
                      aria-label={`Move ${project.title} up`}
                      className='p-1 rounded-md bg-white/5 text-zinc-400 hover:text-white disabled:opacity-25'
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type='button'
                      onClick={() => moveProject(realIndex, 1)}
                      disabled={realIndex === projects.length - 1 || isPending}
                      aria-label={`Move ${project.title} down`}
                      className='p-1 rounded-md bg-white/5 text-zinc-400 hover:text-white disabled:opacity-25'
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>
                )}

                {/* Thumbnail */}
                <div className='relative w-24 aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-zinc-900 shrink-0'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (
                        storage.mode === 'github' &&
                        !img.dataset.fallbackTried &&
                        project.image.startsWith('/')
                      ) {
                        img.dataset.fallbackTried = '1';
                        img.src = `https://raw.githubusercontent.com/${storage.repo}/${storage.branch}/public${project.image}`;
                      } else if (project.blurDataURL) {
                        img.src = project.blurDataURL;
                      }
                    }}
                    className='w-full h-full object-cover object-top'
                  />
                </div>

                {/* Info */}
                <div className='min-w-0 space-y-1'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='text-xs font-mono text-zinc-500'>
                      #{realIndex + 1}
                    </span>
                    <h2 className='text-base font-bold text-white truncate'>
                      {project.title}
                    </h2>
                    <span className='px-2 py-0.5 rounded-full text-[10px] font-mono bg-teal-500/10 text-teal-300 border border-teal-500/25'>
                      {project.domain}
                    </span>
                    <span className='text-[11px] font-mono text-zinc-500'>
                      /{project.slug}
                    </span>
                  </div>
                  <p className='text-xs text-zinc-400 truncate max-w-xl'>
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className='flex items-center gap-2 shrink-0 self-end sm:self-center'>
                <button
                  type='button'
                  onClick={() => handleToggleFeatured(project.slug)}
                  disabled={isPending}
                  title={
                    project.featured
                      ? 'Featured on Homepage (click to unfeature)'
                      : 'Not Featured (click to feature)'
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                    project.featured
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-white/5 text-zinc-500 border-white/5 hover:text-zinc-300'
                  }`}
                >
                  <Star
                    size={13}
                    className={project.featured ? 'fill-amber-300' : ''}
                  />
                  <span className='hidden md:inline'>
                    {project.featured ? 'Featured' : 'Archive'}
                  </span>
                </button>

                <Link
                  href={`/works/${project.slug}`}
                  target='_blank'
                  className='p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-teal-300 border border-white/5'
                  aria-label={`Preview ${project.title}`}
                >
                  <ArrowUpRight size={15} />
                </Link>

                <button
                  type='button'
                  onClick={() => {
                    setEditingProject(project);
                    setIsEditorOpen(true);
                  }}
                  disabled={isPending}
                  className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-200 border border-white/10'
                >
                  <Pencil size={13} />
                  <span>Edit</span>
                </button>

                {isConfirmingDelete ? (
                  <div className='inline-flex items-center gap-1'>
                    <button
                      type='button'
                      onClick={() => handleDelete(project.slug)}
                      disabled={isPending}
                      className='px-2.5 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-bold hover:bg-rose-400'
                    >
                      Confirm
                    </button>
                    <button
                      type='button'
                      onClick={() => setConfirmDeleteSlug(null)}
                      className='px-2 py-1.5 rounded-xl bg-white/5 text-xs text-zinc-400'
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <button
                    type='button'
                    onClick={() => setConfirmDeleteSlug(project.slug)}
                    disabled={isPending}
                    aria-label={`Delete ${project.title}`}
                    className='p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-rose-400 border border-white/5'
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {isEditorOpen && (
        <ProjectEditorModal
          project={editingProject}
          onClose={() => setIsEditorOpen(false)}
          onSaved={(res) => {
            setIsEditorOpen(false);
            applyActionFeedback(
              res,
              editingProject
                ? `Updated "${editingProject.title}"`
                : 'Published new project'
            );
          }}
        />
      )}
    </div>
  );
}
