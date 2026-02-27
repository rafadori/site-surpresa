import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { PhoneContainer } from '@/components/PhoneContainer';
import { FleeingButton } from '@/components/FleeingButton';

export default function Home() {
  const navigate = useNavigate();
  const [resetKey, setResetKey] = useState(0);
  const [isTeasingOver, setIsTeasingOver] = useState(false);

  const theme = useMemo(
    () =>
      ({
        '--bg': '122 12 26',
        '--surface': '250 238 238',
        '--text': '252 248 248',
        '--muted': '240 226 226',
        '--border': '255 255 255',
        '--accent': '240 72 98',
        '--accent2': '255 203 87',
      }) as CSSProperties,
    [],
  );

  const teasing = [
    'Mas antes disso…',
    'Quero deixar claro o quanto eu te amo e o quanto você é especial pra mim!',
    'Você sempre será minha prioridade número 1',
    'Veja as ideias que tive pra você!',
  ];

  return (
    <div
      style={theme}
      className="min-h-dvh bg-[rgb(var(--bg))] text-[rgb(var(--text))]"
    >
      <PhoneContainer>
        <header className="flex items-center justify-between">
          <div className="text-xs font-semibold tracking-[0.25em] text-[rgb(var(--muted))]">
            @sat.artes
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))]/30 bg-white/5 px-3 py-1">
            <Heart className="h-4 w-4 text-[rgb(var(--accent))]" />
            <span className="text-xs font-semibold text-[rgb(var(--muted))]">
              feito pra você
            </span>
          </div>
        </header>

        <main className="mt-8">
          <section className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border))]/20 bg-white/5 px-5 py-6">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-[rgb(var(--accent))]/25 blur-2xl" />
              <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-[rgb(var(--accent2))]/14 blur-2xl" />
              <div className="absolute -left-6 top-10 rotate-[-12deg] text-[92px] font-semibold italic tracking-tight text-white/10">
                amor
              </div>
            </div>

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/20 px-3 py-1 text-xs text-[rgb(var(--muted))]">
                <Sparkles className="h-4 w-4 text-[rgb(var(--accent2))]" />
                <span>uma coisinha rápida para Sabrina</span>
              </div>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight">
                Eu te amo.
                <span className="block text-[rgb(var(--muted))]">
                  E eu tenho uma surpresa.
                </span>
              </h1>
              <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[rgb(var(--muted))]">
                Tenta clicar no botão e vai entendendo. Prometo que no final eu
                deixo você ver.
              </p>
            </div>
          </section>

          <section className="mt-6">
            <FleeingButton
              key={resetKey}
              initialLabel="Clique aqui para ver seu site"
              teasingLabels={teasing}
              unlockedLabel="Clique aqui para ver seu site"
              onUnlocked={() => setIsTeasingOver(true)}
              onUnlockedClick={() => navigate('/portfolio')}
            />

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setIsTeasingOver(false);
                  setResetKey((v) => v + 1);
                }}
                className="rounded-2xl border border-[rgb(var(--border))]/25 bg-white/5 px-4 py-3 text-sm font-semibold text-[rgb(var(--muted))] active:scale-[0.99]"
              >
                Reiniciar
              </button>

              {isTeasingOver ? (
                <div className="text-xs text-[rgb(var(--muted))]">
                  depois de 4 tentativas, ele para de fugir 🤪
                </div>
              ) : null}
            </div>
          </section>
        </main>
      </PhoneContainer>
    </div>
  );
}
