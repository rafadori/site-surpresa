import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function PhoneContainer(props: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'min-h-dvh w-full',
        'px-4',
        '[padding-top:calc(env(safe-area-inset-top)_+_18px)]',
        '[padding-bottom:calc(env(safe-area-inset-bottom)_+_22px)]',
        '[padding-left:calc(env(safe-area-inset-left)_+_16px)]',
        '[padding-right:calc(env(safe-area-inset-right)_+_16px)]',
        props.className,
      )}
    >
      <div className="mx-auto w-full max-w-[420px]">{props.children}</div>
    </div>
  );
}
