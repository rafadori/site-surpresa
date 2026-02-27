import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Props = {
  initialLabel: string;
  teasingLabels: string[];
  unlockedLabel: string;
  onUnlockedClick: () => void;
  onUnlocked?: () => void;
};

function pickNewPosition(params: {
  arena: DOMRect;
  button: DOMRect;
  current: { x: number; y: number };
  reducedMotion: boolean;
}) {
  const margin = 12;
  const maxX = Math.max(
    margin,
    params.arena.width - params.button.width - margin,
  );
  const maxY = Math.max(
    margin,
    params.arena.height - params.button.height - margin,
  );

  const tries = params.reducedMotion ? 6 : 10;
  let best = { x: params.current.x, y: params.current.y };
  let bestScore = -1;

  for (let i = 0; i < tries; i += 1) {
    const x = margin + Math.random() * (maxX - margin);
    const y = margin + Math.random() * (maxY - margin);
    const dx = x - params.current.x;
    const dy = y - params.current.y;
    const score = dx * dx + dy * dy;
    if (score > bestScore) {
      bestScore = score;
      best = { x, y };
    }
  }

  return best;
}

function clampPosition(params: {
  arena: DOMRect;
  button: DOMRect;
  current: { x: number; y: number };
}) {
  const margin = 12;
  const maxX = Math.max(
    margin,
    params.arena.width - params.button.width - margin,
  );
  const maxY = Math.max(
    margin,
    params.arena.height - params.button.height - margin,
  );
  return {
    x: Math.min(Math.max(params.current.x, margin), maxX),
    y: Math.min(Math.max(params.current.y, margin), maxY),
  };
}

export function FleeingButton(props: Props) {
  const reducedMotion = usePrefersReducedMotion();
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const unlockedReportedRef = useRef(false);

  const teasingTotal = props.teasingLabels.length;
  const [attempts, setAttempts] = useState(0);
  const isUnlocked = attempts >= teasingTotal;

  const label = useMemo(() => {
    if (isUnlocked) return props.unlockedLabel;
    if (attempts === 0) return props.initialLabel;
    return (
      props.teasingLabels[Math.min(attempts - 1, teasingTotal - 1)] ??
      props.initialLabel
    );
  }, [
    attempts,
    isUnlocked,
    props.initialLabel,
    props.teasingLabels,
    props.unlockedLabel,
    teasingTotal,
  ]);

  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 12, y: 12 });

  useEffect(() => {
    const arena = arenaRef.current;
    const btn = buttonRef.current;
    if (!arena || !btn) return;
    const a = arena.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    setPos({
      x: Math.max(12, (a.width - b.width) / 2),
      y: Math.max(12, (a.height - b.height) / 2),
    });
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;
    const arena = arenaRef.current;
    const btn = buttonRef.current;
    if (!arena || !btn) return;
    const a = arena.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    setPos({
      x: Math.max(12, (a.width - b.width) / 2),
      y: Math.max(12, (a.height - b.height) / 2),
    });
    if (!unlockedReportedRef.current) {
      unlockedReportedRef.current = true;
      props.onUnlocked?.();
    }
  }, [isUnlocked]);

  const move = () => {
    const arena = arenaRef.current;
    const btn = buttonRef.current;
    if (!arena || !btn) return;

    const a = arena.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    setPos((current) =>
      pickNewPosition({
        arena: a,
        button: b,
        current,
        reducedMotion,
      }),
    );
  };

  const onTryClick = () => {
    if (isUnlocked) {
      props.onUnlockedClick();
      return;
    }
    setAttempts((v) => Math.min(teasingTotal, v + 1));
    move();
  };

  useEffect(() => {
    const arena = arenaRef.current;
    const btn = buttonRef.current;
    if (!arena || !btn) return;
    const a = arena.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    setPos((current) => clampPosition({ arena: a, button: b, current }));
  }, [label]);

  return (
    <div
      ref={arenaRef}
      className={cn(
        'relative overflow-hidden rounded-3xl border',
        'bg-[rgb(var(--surface))]/70 border-[rgb(var(--border))]/60',
        'h-[280px]',
      )}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-16 h-56 w-56 rounded-full bg-[rgb(var(--accent))]/15 blur-2xl" />
        <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-[rgb(var(--accent2))]/14 blur-2xl" />
        <Heart
          className="absolute left-8 top-12 h-24 w-24 rotate-[-18deg] text-[rgb(var(--accent))]/14 blur-[0.5px]"
          fill="currentColor"
          strokeWidth={0}
        />
        <Heart
          className="absolute right-10 top-24 h-16 w-16 rotate-[12deg] text-[rgb(var(--accent2))]/16 blur-[0.5px]"
          fill="currentColor"
          strokeWidth={0}
        />
        <div className="absolute left-5 top-6 rotate-[-10deg] text-[52px] font-semibold italic tracking-tight text-[rgb(var(--text))]/10">
          amor
        </div>
      </div>

      <button
        ref={buttonRef}
        type="button"
        onPointerDown={(e) => {
          e.preventDefault();
          onTryClick();
        }}
        className={cn(
          'absolute left-0 top-0 z-20 max-w-[calc(100%-24px)]',
          'rounded-2xl px-4 py-3 text-sm font-semibold leading-tight',
          'shadow-[0_12px_30px_rgba(0,0,0,0.25)]',
          'transition-transform',
          reducedMotion ? 'duration-0' : 'duration-200',
          isUnlocked
            ? 'bg-[rgb(var(--accent))] text-white active:scale-[0.98]'
            : 'bg-[rgb(var(--surface))] text-[rgb(var(--bg))] border border-[rgb(var(--border))]/50 active:scale-[0.98]',
        )}
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      >
        <span className="block max-w-[240px] break-words text-balance">
          {label}
        </span>
      </button>
    </div>
  );
}
