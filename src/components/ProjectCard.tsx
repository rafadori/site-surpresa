import { useId, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Project = {
  title: string;
  subtitle: string;
  tags: string[];
  coverUrl: string;
  details: { label: string; value: string }[];
};

export function ProjectCard(props: { project: Project }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <article className="overflow-hidden rounded-3xl border border-[rgb(var(--border))]/50 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
      <div className="relative">
        <div className="absolute left-4 top-4 z-10 inline-flex -rotate-2 items-center rounded-xl bg-[rgb(var(--label))] px-3 py-1 text-xs font-semibold text-white shadow-[0_12px_20px_rgba(0,0,0,0.12)]">
          @sat.artes
        </div>
        <img
          src={props.project.coverUrl}
          alt=""
          className="h-44 w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold leading-snug text-[rgb(var(--text))]">
          {props.project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted))]">
          {props.project.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {props.project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[rgb(var(--border))]/60 bg-[rgb(var(--chip))] px-3 py-1 text-xs font-semibold text-[rgb(var(--text))]"
            >
              {t}
            </span>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="mt-4 inline-flex w-full items-center justify-between rounded-2xl border border-[rgb(var(--border))]/70 bg-[rgb(var(--surface))] px-4 py-3 text-sm font-semibold text-[rgb(var(--text))] active:scale-[0.99]"
        >
          <span>{open ? 'Ocultar detalhes' : 'Ver detalhes'}</span>
          {open ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>

        <div
          id={id}
          className={cn(
            'grid overflow-hidden transition-[grid-template-rows,opacity]',
            'duration-200',
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="min-h-0">
            <div className="mt-4 rounded-2xl border border-dashed border-[rgb(var(--border))]/70 bg-[rgb(var(--surface))]/70 p-4">
              <dl className="grid gap-3">
                {props.project.details.map((d) => (
                  <div key={d.label} className="grid gap-1">
                    <dt className="text-xs font-semibold tracking-[0.14em] text-[rgb(var(--muted))]">
                      {d.label}
                    </dt>
                    <dd className="text-sm font-semibold leading-relaxed text-[rgb(var(--text))]">
                      {d.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
