'use client';

import React, { useEffect, useRef, useState, useTransition } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  PROJECT_DOMAINS,
  type Project,
  type ProjectDomain,
  type ProjectMetric,
  type ProjectWorkflowStep,
} from '@/lib/constants/projects';
import {
  saveProjectAction,
  type AdminActionResponse,
} from '@/lib/actions/adminProjects';

interface ProjectEditorModalProps {
  project: Project | null; // null = create new
  onClose: () => void;
  onSaved: (res: AdminActionResponse) => void;
}

const SUGGESTED_TAGS = [
  'Next.js 16',
  'Next.js',
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Shadcn UI',
  'Radix UI',
  'TanStack Query',
  'Zustand',
  'Zod',
  'Supabase',
  'Three.js',
  'React Three Fiber',
  'PWA',
  'REST APIs',
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

async function convertFileToWebpAndBlur(file: File): Promise<{
  webpDataUrl: string;
  blurDataURL: string;
  sizeKb: number;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      try {
        const maxWidth = 1600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas 2D context unavailable');
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        const webpDataUrl = canvas.toDataURL('image/webp', 0.86);
        if (!webpDataUrl.startsWith('data:image/webp')) {
          throw new Error('Browser does not support WebP encoding');
        }

        // Generate tiny 16x10 blur placeholder
        const blurCanvas = document.createElement('canvas');
        blurCanvas.width = 16;
        blurCanvas.height = 10;
        const blurCtx = blurCanvas.getContext('2d');
        if (blurCtx) {
          blurCtx.drawImage(img, 0, 0, 16, 10);
        }
        const blurDataURL = blurCanvas.toDataURL('image/webp', 0.45);

        const base64Len = webpDataUrl.replace(
          /^data:image\/webp;base64,/,
          ''
        ).length;
        const sizeKb = Math.round(((base64Len * 3) / 4 / 1024) * 10) / 10;

        resolve({
          webpDataUrl,
          blurDataURL,
          sizeKb,
          width: targetWidth,
          height: targetHeight,
        });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode selected image file.'));
    };
    img.src = objectUrl;
  });
}

export default function ProjectEditorModal({
  project,
  onClose,
  onSaved,
}: ProjectEditorModalProps) {
  const isEditing = Boolean(project);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(project?.title ?? '');
  const [slug, setSlug] = useState(project?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [domain, setDomain] = useState<ProjectDomain>(
    project?.domain ?? 'Platform'
  );
  const [category, setCategory] = useState(
    project?.category ?? 'Next.js / Web App'
  );
  const [highlight, setHighlight] = useState(project?.highlight ?? '');
  const [role, setRole] = useState(project?.role ?? 'Frontend Developer');
  const [featured, setFeatured] = useState(project?.featured ?? true);
  const [placement, setPlacement] = useState<'top' | 'bottom'>('top');

  const [tagline, setTagline] = useState(project?.tagline ?? '');
  const [description, setDescription] = useState(project?.description ?? '');
  const [impact, setImpact] = useState(project?.impact ?? '');
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl ?? '');
  const [githubUrl, setGithubUrl] = useState(project?.githubUrl ?? '');

  const [tags, setTags] = useState<string[]>(
    project?.tags ?? ['Next.js', 'TypeScript', 'Tailwind CSS']
  );
  const [tagDraft, setTagDraft] = useState('');

  const [metrics, setMetrics] = useState<ProjectMetric[]>(
    project?.metrics?.length
      ? project.metrics
      : [{ value: '100%', label: 'Type-Safe Architecture' }]
  );

  const [workflow, setWorkflow] = useState<ProjectWorkflowStep[]>(
    project?.workflow?.length
      ? project.workflow
      : [{ step: 'Core Flow', detail: 'Primary user interaction and data flow.' }]
  );

  const [features, setFeatures] = useState<string[]>(
    project?.features?.length
      ? project.features
      : ['Responsive Next.js App Router architecture with strict TypeScript']
  );

  const [existingImage] = useState(project?.image ?? '');
  const [blurDataURL, setBlurDataURL] = useState(project?.blurDataURL ?? '');
  const [newImageWebpDataUrl, setNewImageWebpDataUrl] = useState<
    string | undefined
  >(undefined);
  const [imageMeta, setImageMeta] = useState<string | null>(null);
  const [convertingImage, setConvertingImage] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending) onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isPending, onClose]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setConvertingImage(true);
    try {
      const converted = await convertFileToWebpAndBlur(file);
      setNewImageWebpDataUrl(converted.webpDataUrl);
      setBlurDataURL(converted.blurDataURL);
      setImageMeta(
        `Converted to WebP (${converted.width}×${converted.height} · ${converted.sizeKb} KB)`
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed converting image to WebP.'
      );
    } finally {
      setConvertingImage(false);
    }
  };

  const addTag = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned || tags.includes(cleaned) || tags.length >= 15) return;
    setTags([...tags, cleaned]);
    setTagDraft('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanedFeatures = features.map((f) => f.trim()).filter(Boolean);
    const cleanedMetrics = metrics.filter(
      (m) => m.value.trim() && m.label.trim()
    );
    const cleanedWorkflow = workflow.filter(
      (w) => w.step.trim() && w.detail.trim()
    );

    startTransition(async () => {
      const res = await saveProjectAction({
        originalSlug: project?.slug,
        slug,
        title,
        category,
        domain,
        tagline,
        description,
        role,
        highlight,
        impact,
        featured,
        liveUrl,
        githubUrl,
        tags,
        metrics: cleanedMetrics,
        workflow: cleanedWorkflow,
        features: cleanedFeatures,
        image: existingImage,
        blurDataURL,
        newImageWebpDataUrl,
        placement,
      });

      if (res.ok) {
        onSaved(res);
      } else {
        setError(res.error || 'Could not save project.');
      }
    });
  };

  const previewSrc = newImageWebpDataUrl || existingImage;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={isEditing ? `Edit ${project?.title}` : 'Add New Project'}
      className='fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-start justify-center overflow-y-auto p-4 sm:p-6'
    >
      <div className='glass-panel bg-zinc-950/95 rounded-3xl border border-white/15 max-w-4xl w-full my-6 overflow-hidden shadow-2xl'>
        {/* Sticky Modal Header */}
        <div className='flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-950/90'>
          <div>
            <span className='text-[11px] font-mono uppercase tracking-widest text-teal-400'>
              {isEditing ? 'Update Case Study' : 'New Portfolio Entry'}
            </span>
            <h2 className='text-xl font-bold text-white'>
              {isEditing ? `Edit "${project?.title}"` : 'Add New Project'}
            </h2>
          </div>

          <button
            type='button'
            onClick={onClose}
            disabled={isPending}
            aria-label='Close editor'
            className='p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors'
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-6 sm:p-8 space-y-8'>
          {error && (
            <div className='p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-rose-300'>
              {error}
            </div>
          )}

          {/* 1. Thumbnail Image & Automatic WebP Converter */}
          <section className='space-y-3'>
            <div className='flex items-center justify-between'>
              <label className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
                1. Thumbnail Screenshot (Auto-Converted to WebP)
              </label>
              {imageMeta && (
                <span className='inline-flex items-center gap-1 text-xs font-mono text-emerald-400'>
                  <CheckCircle2 size={13} />
                  <span>{imageMeta}</span>
                </span>
              )}
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFileSelect(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              className='cursor-pointer rounded-2xl border-2 border-dashed border-white/15 hover:border-teal-500/50 bg-white/[0.02] p-4 transition-colors'
            >
              <input
                ref={fileInputRef}
                type='file'
                accept='image/png,image/jpeg,image/webp,image/avif'
                onChange={(e) => handleFileSelect(e.target.files?.[0])}
                className='hidden'
              />

              {previewSrc ? (
                <div className='grid grid-cols-1 sm:grid-cols-12 gap-4 items-center'>
                  <div className='sm:col-span-6 aspect-[16/10] relative rounded-xl overflow-hidden border border-white/10 bg-zinc-900'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewSrc}
                      alt='Project preview'
                      className='w-full h-full object-cover object-top'
                    />
                  </div>
                  <div className='sm:col-span-6 space-y-2 text-xs text-zinc-400'>
                    <p className='text-sm font-semibold text-white'>
                      {convertingImage
                        ? 'Converting image to WebP...'
                        : 'Click or drop a new image to replace'}
                    </p>
                    <p>
                      Any PNG/JPG/WebP screenshot is automatically resized (max 1600px) and encoded to high-efficiency <code className='text-teal-300'>.webp</code> + a 16×10 blur placeholder directly in your browser.
                    </p>
                    <span className='inline-block font-mono text-[11px] text-teal-400'>
                      Saved as: /images/projects/{slug || 'project-slug'}.webp
                    </span>
                  </div>
                </div>
              ) : (
                <div className='py-8 flex flex-col items-center justify-center text-center gap-2'>
                  <div className='w-11 h-11 rounded-2xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400'>
                    {convertingImage ? (
                      <Loader2 size={20} className='animate-spin' />
                    ) : (
                      <ImagePlus size={20} />
                    )}
                  </div>
                  <div className='text-sm font-semibold text-white'>
                    Drop screenshot here or click to upload
                  </div>
                  <div className='text-xs text-zinc-500'>
                    PNG, JPG, or WebP (16:10 recommended) — auto-converted to WebP
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 2. Core Identity */}
          <section className='space-y-4'>
            <div className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
              2. Core Identity &amp; Links
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  Project Title *
                </label>
                <input
                  type='text'
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder='e.g., Zinvo'
                  required
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
                />
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  URL Slug * <span className='text-zinc-500 font-mono'>(/works/{slug || '...'})</span>
                </label>
                <input
                  type='text'
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder='e.g., zinvo'
                  required
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-mono text-teal-300 focus:outline-none focus:border-teal-500/60'
                />
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  Domain Filter *
                </label>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value as ProjectDomain)}
                  className='w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
                >
                  {PROJECT_DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  Category Label *
                </label>
                <input
                  type='text'
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder='e.g., Fintech / Next.js'
                  required
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
                />
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  Your Role *
                </label>
                <input
                  type='text'
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder='e.g., Frontend Architect'
                  required
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
                />
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  Highlight Pill Badge
                </label>
                <input
                  type='text'
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  placeholder='e.g., Fintech & Crowdfunding Network'
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
                />
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  Live URL
                </label>
                <input
                  type='url'
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder='https://example.com'
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-mono text-white focus:outline-none focus:border-teal-500/60'
                />
              </div>

              <div>
                <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                  GitHub Repository URL
                </label>
                <input
                  type='url'
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder='https://github.com/darka1pha/...'
                  className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-mono text-white focus:outline-none focus:border-teal-500/60'
                />
              </div>
            </div>

            <div className='flex flex-wrap items-center gap-6 pt-1'>
              <label className='inline-flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm text-zinc-200'>
                <input
                  type='checkbox'
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className='w-4 h-4 accent-teal-500 rounded'
                />
                <span>Eligible for Homepage Featured Spotlight</span>
              </label>

              {!isEditing && (
                <div className='inline-flex items-center gap-2 text-xs text-zinc-400'>
                  <span>Position:</span>
                  <button
                    type='button'
                    onClick={() => setPlacement('top')}
                    className={`px-2.5 py-1 rounded-lg font-semibold ${
                      placement === 'top'
                        ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                        : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    Top (First)
                  </button>
                  <button
                    type='button'
                    onClick={() => setPlacement('bottom')}
                    className={`px-2.5 py-1 rounded-lg font-semibold ${
                      placement === 'bottom'
                        ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                        : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    Bottom
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* 3. Copy & Impact */}
          <section className='space-y-4'>
            <div className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
              3. Tagline, Overview &amp; Impact
            </div>

            <div>
              <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                One-Line Tagline *
              </label>
              <input
                type='text'
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder='Smart corporate financing, crowdfunding & investor matching platform'
                required
                className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
              />
            </div>

            <div>
              <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                Full Overview Description *
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder='Describe what the system does, who it was built for, and core architectural choices...'
                required
                className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
              />
            </div>

            <div>
              <label className='block text-xs font-semibold text-zinc-300 mb-1.5'>
                Measurable Business Impact (Optional Callout)
              </label>
              <input
                type='text'
                value={impact}
                onChange={(e) => setImpact(e.target.value)}
                placeholder='e.g., Reduced funding review times by 20% across 60+ partner funds.'
                className='w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-teal-500/60'
              />
            </div>
          </section>

          {/* 4. Tech Stack Tags */}
          <section className='space-y-3'>
            <div className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
              4. Technology Stack Tags *
            </div>

            <div className='flex flex-wrap gap-1.5'>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-teal-500/15 text-teal-300 border border-teal-500/30'
                >
                  <span>{tag}</span>
                  <button
                    type='button'
                    onClick={() => setTags(tags.filter((t) => t !== tag))}
                    aria-label={`Remove ${tag}`}
                    className='hover:text-white'
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>

            <div className='flex gap-2'>
              <input
                type='text'
                value={tagDraft}
                onChange={(e) => setTagDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault();
                    addTag(tagDraft);
                  }
                }}
                placeholder='Type a tag and press Enter...'
                className='flex-1 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-teal-500/60'
              />
              <button
                type='button'
                onClick={() => addTag(tagDraft)}
                className='px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white'
              >
                Add Tag
              </button>
            </div>

            <div className='flex flex-wrap gap-1.5 pt-1'>
              {SUGGESTED_TAGS.filter((t) => !tags.includes(t)).map((t) => (
                <button
                  key={t}
                  type='button'
                  onClick={() => addTag(t)}
                  className='px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 text-zinc-400 hover:text-teal-300 border border-white/5'
                >
                  + {t}
                </button>
              ))}
            </div>
          </section>

          {/* 5. Key Features */}
          <section className='space-y-3'>
            <div className='flex items-center justify-between'>
              <span className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
                5. Key Architecture &amp; Features *
              </span>
              {features.length < 10 && (
                <button
                  type='button'
                  onClick={() => setFeatures([...features, ''])}
                  className='inline-flex items-center gap-1 text-xs font-semibold text-teal-400 hover:text-teal-300'
                >
                  <Plus size={13} />
                  <span>Add Bullet</span>
                </button>
              )}
            </div>

            <div className='space-y-2'>
              {features.map((feat, idx) => (
                <div key={idx} className='flex items-center gap-2'>
                  <input
                    type='text'
                    value={feat}
                    onChange={(e) => {
                      const next = [...features];
                      next[idx] = e.target.value;
                      setFeatures(next);
                    }}
                    placeholder={`Feature bullet #${idx + 1}...`}
                    className='flex-1 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-teal-500/60'
                  />
                  {features.length > 1 && (
                    <button
                      type='button'
                      onClick={() =>
                        setFeatures(features.filter((_, i) => i !== idx))
                      }
                      aria-label='Remove feature'
                      className='p-2 rounded-lg text-zinc-500 hover:text-rose-400'
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 6. KPI Metrics & Workflow Steps */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            {/* KPI Metrics */}
            <section className='space-y-3'>
              <div className='flex items-center justify-between'>
                <span className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
                  6. KPI Stat Strip (Up to 4)
                </span>
                {metrics.length < 4 && (
                  <button
                    type='button'
                    onClick={() =>
                      setMetrics([...metrics, { value: '', label: '' }])
                    }
                    className='inline-flex items-center gap-1 text-xs font-semibold text-teal-400 hover:text-teal-300'
                  >
                    <Plus size={13} />
                    <span>Add KPI</span>
                  </button>
                )}
              </div>

              <div className='space-y-2'>
                {metrics.map((m, idx) => (
                  <div key={idx} className='flex items-center gap-2'>
                    <input
                      type='text'
                      value={m.value}
                      onChange={(e) => {
                        const next = [...metrics];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setMetrics(next);
                      }}
                      placeholder='-20%'
                      className='w-24 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-teal-300 focus:outline-none focus:border-teal-500/60'
                    />
                    <input
                      type='text'
                      value={m.label}
                      onChange={(e) => {
                        const next = [...metrics];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setMetrics(next);
                      }}
                      placeholder='Funding Review Time'
                      className='flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-teal-500/60'
                    />
                    <button
                      type='button'
                      onClick={() =>
                        setMetrics(metrics.filter((_, i) => i !== idx))
                      }
                      aria-label='Remove KPI'
                      className='p-1.5 text-zinc-500 hover:text-rose-400'
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Workflow Pipeline */}
            <section className='space-y-3'>
              <div className='flex items-center justify-between'>
                <span className='text-xs font-mono font-bold uppercase tracking-wider text-teal-400'>
                  7. Workflow Steps (Up to 4)
                </span>
                {workflow.length < 4 && (
                  <button
                    type='button'
                    onClick={() =>
                      setWorkflow([...workflow, { step: '', detail: '' }])
                    }
                    className='inline-flex items-center gap-1 text-xs font-semibold text-teal-400 hover:text-teal-300'
                  >
                    <Plus size={13} />
                    <span>Add Step</span>
                  </button>
                )}
              </div>

              <div className='space-y-2'>
                {workflow.map((w, idx) => (
                  <div
                    key={idx}
                    className='p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5'
                  >
                    <div className='flex items-center gap-2'>
                      <span className='text-[10px] font-mono text-teal-400'>
                        0{idx + 1}
                      </span>
                      <input
                        type='text'
                        value={w.step}
                        onChange={(e) => {
                          const next = [...workflow];
                          next[idx] = { ...next[idx], step: e.target.value };
                          setWorkflow(next);
                        }}
                        placeholder='Step title (e.g., Smart Matching)'
                        className='flex-1 bg-transparent text-xs font-semibold text-white focus:outline-none'
                      />
                      <button
                        type='button'
                        onClick={() =>
                          setWorkflow(workflow.filter((_, i) => i !== idx))
                        }
                        aria-label='Remove step'
                        className='text-zinc-500 hover:text-rose-400'
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <input
                      type='text'
                      value={w.detail}
                      onChange={(e) => {
                        const next = [...workflow];
                        next[idx] = { ...next[idx], detail: e.target.value };
                        setWorkflow(next);
                      }}
                      placeholder='Short step description...'
                      className='w-full bg-transparent text-xs text-zinc-400 focus:outline-none'
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Submit Footer */}
          <div className='flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10'>
            <button
              type='button'
              onClick={onClose}
              disabled={isPending}
              className='px-5 py-2.5 rounded-full glass-panel-subtle text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white'
            >
              Cancel
            </button>

            <button
              type='submit'
              disabled={isPending || convertingImage}
              className='inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-teal-500 text-black font-bold text-xs sm:text-sm hover:bg-teal-400 transition-all active:scale-95 disabled:opacity-50'
            >
              {isPending ? (
                <>
                  <Loader2 size={15} className='animate-spin' />
                  <span>Committing Project...</span>
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  <span>{isEditing ? 'Save Changes' : 'Publish Project'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
