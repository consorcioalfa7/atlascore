import Link from "next/link";
import {
  ArrowLeft,
  Shield,
  FileText,
  Cookie,
  RotateCcw,
  Scale,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/store/Header";
import Footer from "@/components/store/Footer";

const iconMap: Record<string, LucideIcon> = {
  shield: Shield,
  filetext: FileText,
  cookie: Cookie,
  rotateccw: RotateCcw,
  scale: Scale,
};

interface LegalPageLayoutProps {
  children: React.ReactNode;
  badgeIcon: string;
  badgeLabel: string;
  title: string;
  titleHighlight: string;
  description: string;
}

export default function LegalPageLayout({
  children,
  badgeIcon,
  badgeLabel,
  title,
  titleHighlight,
  description,
}: LegalPageLayoutProps) {
  const BadgeIcon = iconMap[badgeIcon] || Shield;

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] overflow-x-hidden">
      <Header />

      <div className="h-16" />

      <main className="flex-1">
        <section className="relative py-16 sm:py-20 px-4 md:px-6">
          {/* Background gradient orbs */}
          <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/8 rounded-full blur-[120px]" />
          <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/6 rounded-full blur-[120px]" />

          <div className="relative mx-auto max-w-4xl">
            {/* Back link */}
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Voltar à loja
            </Link>

            {/* Page Header */}
            <header className="mb-10 sm:mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center size-10 rounded-xl glass">
                  <BadgeIcon className="size-5 text-neon-purple" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  {badgeLabel}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                {title}{" "}
                <span className="text-gradient-atlas">{titleHighlight}</span>
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                {description}
              </p>
            </header>

            {/* Content */}
            <article className="space-y-6 sm:space-y-8">{children}</article>

            {/* Last Updated */}
            <div className="mt-10 pt-6 border-t border-white/[0.06]">
              <p className="text-xs text-zinc-600">
                Última atualização: Janeiro 2025 · Atlas Core · Sergio Monteiro ·
                NIF: 219458090 · IVA Intracomunitário: PT219458090
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
