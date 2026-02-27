import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import { ArrowLeft, ExternalLink, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhoneContainer } from '@/components/PhoneContainer';
import { ProjectCard, type Project } from '@/components/ProjectCard';
import { sdxlImageUrl } from '@/utils/images';

function makeCover(prompt: string) {
  return sdxlImageUrl(prompt, 'portrait_4_3');
}

export default function Portfolio() {
  const theme = useMemo(
    () =>
      ({
        '--bg': '239 230 223',
        '--surface': '255 255 255',
        '--text': '120 12 26',
        '--muted': '135 67 76',
        '--border': '120 12 26',
        '--accent': '122 12 26',
        '--accent2': '44 44 48',
        '--chip': '246 238 238',
        '--label': '44 44 48',
      }) as CSSProperties,
    [],
  );

  const projects: Project[] = useMemo(
    () => [
      {
        title: 'Post carrossel — conceito + composição',
        subtitle:
          'Estilo editorial com recortes, textura e tipografia forte para prender atenção no feed.',
        tags: ['Social', 'Design', 'Direção de arte'],
        coverUrl: makeCover(
          'poster design for instagram carousel cover, deep wine red and warm beige palette, bold sans serif typography, one word in italic script, halftone dot texture, paper grain, collage elements, modern editorial layout, high contrast, clean margins, studio lighting, no logos, no watermark',
        ),
        details: [
          {
            label: 'Objetivo',
            value:
              'Aumentar retenção no carrossel com leitura rápida e impacto visual.',
          },
          {
            label: 'Entrega',
            value: 'Capas + variações de composição e hierarquia de texto.',
          },
          {
            label: 'Diferencial',
            value:
              'Mistura de labels recortados e textura para um look autoral.',
          },
        ],
      },
      {
        title: 'Identidade visual — paleta + grid',
        subtitle:
          'Sistema simples que funciona em post, story, mockup e apresentação de proposta.',
        tags: ['Branding', 'Sistema', 'Consistência'],
        coverUrl: makeCover(
          'branding identity board, deep wine red and warm beige palette, minimal grid layout, rounded labels, dashed frame accents, halftone texture, paper collage aesthetic, stylish typography, clean modern editorial design, no text, no logos, no watermark',
        ),
        details: [
          {
            label: 'Objetivo',
            value: 'Padronizar comunicação sem perder personalidade.',
          },
          {
            label: 'Entrega',
            value: 'Paleta, tipografia, componentes e exemplos de aplicação.',
          },
          {
            label: 'Uso',
            value: 'Templates para posts e apresentação de serviços.',
          },
        ],
      },
      {
        title: 'Artes autorais — ilustração monocromática',
        subtitle:
          'Uma estética marcante e coerente, fácil de reconhecer mesmo no scroll rápido.',
        tags: ['Ilustração', 'Estética', 'Autorais'],
        coverUrl: makeCover(
          'monochrome illustration poster, wine red ink on beige paper, manga inspired figure, thin frame border, bold title blocks, editorial layout, subtle grain, high quality print look, no watermark',
        ),
        details: [
          {
            label: 'Objetivo',
            value: 'Criar peças que tenham assinatura visual imediata.',
          },
          {
            label: 'Entrega',
            value: 'Série de posters digitais em variações de composição.',
          },
          { label: 'Tom', value: 'Forte, direto e com personalidade.' },
        ],
      },
    ],
    [],
  );

  return (
    <div
      style={theme}
      className="min-h-dvh bg-[rgb(var(--bg))] text-[rgb(var(--text))]"
    >
      <PhoneContainer>
        <header className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-[rgb(var(--border))]/30 bg-white/60 px-4 py-3 text-sm font-semibold text-[rgb(var(--text))] active:scale-[0.99]"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <div className="text-xs font-semibold tracking-[0.25em] text-[rgb(var(--muted))]">
            @sat.artes
          </div>
        </header>

        <main className="mt-8">
          <section className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border))]/25 bg-white/70 px-5 py-6">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[rgb(var(--accent))]/12 blur-2xl" />
              <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[rgb(var(--accent2))]/10 blur-2xl" />
              <div className="absolute -right-6 top-10 rotate-[14deg] text-[90px] font-semibold italic tracking-tight text-[rgb(var(--text))]/10">
                sincera
              </div>
            </div>

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))]/20 bg-white/60 px-3 py-1 text-xs text-[rgb(var(--muted))]">
                <Sparkles className="h-4 w-4 text-[rgb(var(--accent))]" />
                <span>exemplo de portfólio</span>
              </div>
              <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">
                Portfólio
                <span className="block text-[rgb(var(--muted))]">
                  Sabrina da Mata
                </span>
              </h1>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[rgb(var(--muted))]">
                Um layout inspirado na sua identidade visual: vinho, bege,
                textura e tipografia com atitude.
              </p>

              <div className="mt-4 grid gap-3">
                <a
                  href="https://instagram.com/sat.artes"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between rounded-2xl bg-[rgb(var(--accent))] px-4 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(122,12,26,0.25)] active:scale-[0.99]"
                >
                  <span>Ver no Instagram</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  className="inline-flex items-center justify-between rounded-2xl border border-dashed border-[rgb(var(--border))]/50 bg-white/70 px-4 py-4 text-sm font-semibold text-[rgb(var(--text))] active:scale-[0.99]"
                >
                  <span>Contato (mock)</span>
                  <Mail className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-4">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </section>

          <section className="mt-6 rounded-3xl border border-[rgb(var(--border))]/25 bg-white/70 p-5">
            <h2 className="text-lg font-semibold text-[rgb(var(--text))]">
              Quer deixar isso 100% real?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted))]">
              Aqui eu deixei como exemplo. Dá pra conectar seus projetos de
              verdade, adicionar links e ajustar o texto do jeitinho que você
              gosta.
            </p>
          </section>
        </main>
      </PhoneContainer>
    </div>
  );
}
