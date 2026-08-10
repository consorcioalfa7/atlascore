import type { Metadata } from "next";
import LegalPageLayout from "@/components/store/LegalPageLayout";
import {
  Shield,
  Clock,
  CheckCircle2,
  Wrench,
  RefreshCw,
  Mail,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Garantia — Produtos Digitais | Atlas Core",
  description:
    "Garantia de funcionamento em todos os produtos digitais Atlas Core. Correção gratuita, substituição ou reembolso integral em caso de defeito. NIF: 219458090.",
  metadataBase: new URL("https://atlascore.pt"),
  keywords: [
    "garantia digital",
    "garantia workflow N8N",
    "garantia produto digital",
    "Atlas Core",
    "Sergio Monteiro",
    "NIF 219458090",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt/garantia",
    title: "Garantia — Produtos Digitais | Atlas Core",
    description:
      "Garantia de funcionamento em todos os produtos digitais Atlas Core.",
    siteName: "Atlas Core",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Garantia — Atlas Core",
      },
    ],
  },
  alternates: {
    canonical: "https://atlascore.pt/garantia",
  },
};

const benefits = [
  {
    icon: Clock,
    title: "Suporte Vitalício",
    description: "Suporte técnico contínuo para garantir que o workflow funciona corretamente.",
    color: "text-neon-purple",
    bg: "bg-neon-purple/10",
  },
  {
    icon: Wrench,
    title: "Correção Gratuita",
    description: "Correções de bugs e incompatibilidades sem custos adicionais.",
    color: "text-neon-cyan",
    bg: "bg-neon-cyan/10",
  },
  {
    icon: RefreshCw,
    title: "Atualizações Incluídas",
    description: "Atualizações menores (bug fixes, compatibilidade) incluídas na compra.",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
  },
  {
    icon: Shield,
    title: "Reembolso Garantido",
    description: "Se não conseguirmos corrigir, oferecemos reembolso integral.",
    color: "text-neon-orange",
    bg: "bg-neon-orange/10",
  },
];

export default function GarantiaPage() {
  return (
    <LegalPageLayout
      badgeIcon="shield"
      badgeLabel="Confiança"
      title="Garantia de"
      titleHighlight="Funcionamento"
      description="A Atlas Core garante que todos os workflows N8N funcionam conforme descrito. Oferecemos correção gratuita, substituição ou reembolso integral em caso de defeito."
    >
      {/* Benefits Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="glass rounded-2xl p-5">
            <div className={`w-10 h-10 rounded-xl ${benefit.bg} flex items-center justify-center mb-3`}>
              <benefit.icon className={`w-5 h-5 ${benefit.color}`} />
            </div>
            <h3 className="text-sm font-semibold text-white mb-1.5">{benefit.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{benefit.description}</p>
          </div>
        ))}
      </section>

      {/* Âmbito */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">1. Âmbito da Garantia</h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A garantia cobre defeitos técnicos que impeçam o funcionamento do workflow
            conforme descrito na página do produto:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Erros de configuração nos nodes</strong>{" "}
                que impeçam a execução correta do workflow.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Incompatibilidade</strong> com versões
                recentes do N8N declaradas como suportadas.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Integrações quebradas</strong> com os
                serviços listados no pack SaaS do produto.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Ficheiro JSON corrompido</strong> ou
                incompleto.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Como Exercer */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">2. Como Exercer a Garantia</h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <div className="space-y-4 mt-2">
            {[
              {
                step: "1",
                title: "Contacte-nos",
                desc: "Email para geral@atlascore.pt com número da compra, descrição do problema e prints/erro do N8N.",
              },
              {
                step: "2",
                title: "Diagnóstico",
                desc: "A nossa equipa analisará o problema e responderá em até 48 horas úteis.",
              },
              {
                step: "3",
                title: "Resolução",
                desc: "Ofereceremos correção, substituição do workflow ou reembolso integral.",
              },
            ].map((item, index) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 border border-neon-purple/30 flex items-center justify-center text-xs font-mono text-neon-purple flex-shrink-0">
                    {item.step}
                  </div>
                  {index < 2 && <div className="w-px flex-1 bg-white/[0.06] mt-2" />}
                </div>
                <div className="pb-4">
                  <h3 className="text-sm font-semibold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusões */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">3. Exclusões</h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>A garantia não cobre:</p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                Modificações feitas pelo cliente que alterem significativamente o
                workflow.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                Problemas resultantes de credenciais de API inválidas ou mal
                configuradas pelo cliente.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                Incompatibilidade com versões do N8N anteriores às declaradas como
                suportadas.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                Problemas de conectividade ou limitações do N8N Cloud/Self-hosted do
                cliente.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contacto */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8 text-center">
        <h2 className="text-lg font-semibold text-white mb-2">
          Problemas com um workflow?
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          A nossa equipa técnica está pronta para ajudar.
        </p>
        <a
          href="/contacto"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-medium hover:from-neon-purple/90 hover:to-neon-cyan/90 transition-all"
        >
          <Mail className="w-4 h-4" />
          Contactar Suporte Técnico
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>
    </LegalPageLayout>
  );
}
