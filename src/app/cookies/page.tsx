import type { Metadata } from "next";
import LegalPageLayout from "@/components/store/LegalPageLayout";
import {
  Cookie,
  Shield,
  BarChart3,
  Target,
  Settings,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Cookies | Atlas Core",
  description:
    "Política de Cookies da Atlas Core. Saiba que tipos de cookies utilizamos, para que servem e como pode gerir as suas preferências. Em conformidade com a legislação europeia.",
  metadataBase: new URL("https://atlascore.pt"),
  keywords: [
    "política de cookies",
    "cookies",
    "RGPD cookies",
    "ePrivacy",
    "gestão cookies",
    "Atlas Core",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt/cookies",
    title: "Política de Cookies | Atlas Core",
    description:
      "Saiba que tipos de cookies utilizamos no website da Atlas Core.",
    siteName: "Atlas Core",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Política de Cookies — Atlas Core",
      },
    ],
  },
  alternates: {
    canonical: "https://atlascore.pt/cookies",
  },
};

const cookieCategories = [
  {
    name: "Cookies Estritamente Necessários",
    description:
      "Essenciais para o funcionamento do website. Não podem ser desativados.",
    required: true,
    cookies: [
      { name: "cookie_consent", description: "Armazena o seu consentimento.", duration: "1 ano" },
      { name: "__nextjs_*", description: "Cookies técnicos do Next.js.", duration: "Sessão" },
    ],
    icon: Shield,
    color: "text-neon-green",
    bgColor: "bg-neon-green/10",
  },
  {
    name: "Cookies de Desempenho e Analytics",
    description:
      "Permitem-nos medir e melhorar o desempenho do website de forma anónima.",
    required: false,
    cookies: [
      { name: "_ga / _ga_*", description: "Google Analytics — métricas de utilização.", duration: "2 anos" },
    ],
    icon: BarChart3,
    color: "text-neon-cyan",
    bgColor: "bg-neon-cyan/10",
  },
  {
    name: "Cookies de Funcionalidade",
    description: "Permitem recordar preferências como tema e carrinho de compras.",
    required: false,
    cookies: [
      { name: "theme_preference", description: "Preferência de tema (escuro).", duration: "1 ano" },
      { name: "cart_session", description: "Itens do carrinho de compras.", duration: "Sessão" },
    ],
    icon: Settings,
    color: "text-neon-purple",
    bgColor: "bg-neon-purple/10",
  },
  {
    name: "Cookies de Marketing",
    description:
      "Utilizados por parceiros de publicidade para mostrar anúncios relevantes.",
    required: false,
    cookies: [
      { name: "_fbp", description: "Meta (Facebook) Pixel.", duration: "3 meses" },
      { name: "_gcl_au", description: "Google Ads — conversões.", duration: "3 meses" },
    ],
    icon: Target,
    color: "text-neon-orange",
    bgColor: "bg-neon-orange/10",
  },
];

export default function CookiesPage() {
  return (
    <LegalPageLayout
      badgeIcon="cookie"
      badgeLabel="Cookies"
      title="Política de"
      titleHighlight="Cookies"
      description="A Atlas Core utiliza cookies para melhorar a navegação, analisar tráfego e personalizar conteúdo. Saiba como geri-los."
    >
      {/* O que são Cookies */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Cookie className="w-5 h-5 text-neon-purple" />
          1. O que são Cookies?
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Cookies são pequenos ficheiros de texto armazenados no seu dispositivo
            quando visita um website. Permitem que o website recorde as suas ações
            e preferências.
          </p>
          <p>
            Podem ser de primeira parte (definidos pelo website) ou de terceira
            parte (definidos por serviços externos como Google Analytics, Meta Pixel).
          </p>
        </div>
      </section>

      {/* Base Legal */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">2. Base Legal</h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A utilização de cookies está em conformidade com:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">RGPD</strong> — Regulamento (UE)
                2016/679.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Diretiva ePrivacy</strong> —
                Diretiva 2002/58/CE, alterada pela 2009/136/CE.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Lei portuguesa</strong> — Lei n.º
                32/2024 sobre cookies e proteção de dados.
              </span>
            </li>
          </ul>
          <p>
            Cookies estritamente necessários não requerem consentimento. Os restantes
            só são ativados com o seu consentimento prévio e expresso.
          </p>
        </div>
      </section>

      {/* Tipos de Cookies */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-6">
          3. Tipos de Cookies Utilizados
        </h2>
        <div className="space-y-6">
          {cookieCategories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <div
                key={category.name}
                className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-4 sm:p-5"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-lg ${category.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <CategoryIcon className={`w-4 h-4 ${category.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-white">{category.name}</h3>
                      {category.required && (
                        <span className="px-2 py-0.5 rounded-full bg-neon-green/10 border border-neon-green/20 text-[10px] font-medium text-neon-green">
                          Obrigatório
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed mt-1.5">{category.description}</p>
                  </div>
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.06]">
                        <th className="text-left text-xs text-zinc-500 font-medium py-2 pr-4">Cookie</th>
                        <th className="text-left text-xs text-zinc-500 font-medium py-2 pr-4">Descrição</th>
                        <th className="text-left text-xs text-zinc-500 font-medium py-2">Duração</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.cookies.map((cookie) => (
                        <tr key={cookie.name} className="border-b border-white/[0.03]">
                          <td className="py-2 pr-4 text-xs font-mono text-neon-purple whitespace-nowrap">{cookie.name}</td>
                          <td className="py-2 pr-4 text-xs text-zinc-400">{cookie.description}</td>
                          <td className="py-2 text-xs text-zinc-500 whitespace-nowrap">{cookie.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gestão de Cookies */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-neon-cyan" />
          4. Como Gerir os Cookies
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Banner de cookies:</strong> apresentado
                na primeira visita para aceitar ou recusar cookies não essenciais.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Configurações do navegador:</strong>{" "}
                configure o seu navegador para bloquear ou eliminar cookies.
              </span>
            </li>
          </ul>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {[
              { name: "Google Chrome", url: "https://support.google.com/chrome/answer/95647" },
              { name: "Mozilla Firefox", url: "https://support.mozilla.org/pt-PT/kb/gerir-preferencias-cookies" },
              { name: "Safari", url: "https://support.apple.com/pt-pt/guide/safari/sfri11471/mac" },
              { name: "Microsoft Edge", url: "https://support.microsoft.com/pt-pt/microsoft-edge/gerir-cookies" },
            ].map((browser) => (
              <a
                key={browser.name}
                href={browser.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-400 hover:text-white hover:border-white/[0.12] transition-all"
              >
                <span>{browser.name}</span>
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            ))}
          </div>
          <div className="rounded-xl bg-neon-orange/[0.06] border border-neon-orange/20 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-white">Atenção:</strong> Se bloquear cookies,
              algumas funcionalidades podem não funcionar corretamente.
            </p>
          </div>
        </div>
      </section>

      {/* Alterações */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-neon-orange mt-0.5 flex-shrink-0" />
          <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
            <p className="text-white font-semibold">Alterações à Política de Cookies</p>
            <p>
              A Atlas Core reserva-se o direito de atualizar esta política a
              qualquer momento. As alterações são publicadas nesta página com a
              data de atualização.
            </p>
          </div>
        </div>
      </section>
    </LegalPageLayout>
  );
}
