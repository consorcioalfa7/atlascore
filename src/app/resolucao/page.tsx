import type { Metadata } from "next";
import LegalPageLayout from "@/components/store/LegalPageLayout";
import {
  Scale,
  AlertTriangle,
  FileText,
  Mail,
  ExternalLink,
  Shield,
  Clock,
  Ban,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Resolução Alternativa de Litígios (RAL) | Atlas Core",
  description:
    "Informação sobre Resolução Alternativa de Litígios ao abrigo da Lei n.º 144/2015 e do Regulamento (UE) 524/2013. Entidades de resolução, Livro de Reclamações e contacto. NIF: 219458090.",
  metadataBase: new URL("https://atlascore.pt"),
  keywords: [
    "resolução alternativa de litígios",
    "RAL",
    "Centro de Arbitragem",
    "Livro de Reclamações",
    "direitos do consumidor",
    "Atlas Core",
    "NIF 219458090",
    "UE 524/2013",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt/resolucao",
    title: "Resolução Alternativa de Litígios (RAL) | Atlas Core",
    description:
      "Informação sobre entidades de resolução alternativa de litígios e Livro de Reclamações.",
    siteName: "Atlas Core",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Resolução Alternativa de Litígios — Atlas Core",
      },
    ],
  },
  alternates: {
    canonical: "https://atlascore.pt/resolucao",
  },
};

export default function ResolucaoPage() {
  return (
    <LegalPageLayout
      badgeIcon="scale"
      badgeLabel="Direitos do Consumidor"
      title="Resolução Alternativa de"
      titleHighlight="Litígios"
      description="Informação sobre o direito de resolução alternativa de litígios, entidades competentes e o Livro de Reclamações Digital, ao abrigo da Lei n.º 144/2015 e do Regulamento (UE) 524/2013."
    >
      {/* Informação Pré-contratual */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-neon-purple" />
          1. Informação Pré-contratual
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A <strong className="text-white">Atlas Core</strong>, representada por{" "}
            <strong className="text-white">Sergio Monteiro</strong>, NIF{" "}
            <strong className="text-white">219458090</strong>, IVA Intracomunitário{" "}
            <strong className="text-white">PT219458090</strong>, informa o consumidor,
            nos termos da <strong className="text-white">Lei n.º 144/2015</strong>, de
            8 de setembro, e do <strong className="text-white">Regulamento (UE) 524/2013</strong>,
            do seguinte:
          </p>
          <p>
            Em caso de litígio relativo a um contrato celebrado online, o consumidor
            pode recorrer a uma entidade de resolução alternativa de litígios (RAL),
            conforme indicado nesta página.
          </p>
        </div>
      </section>

      {/* Entidades de RAL */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-neon-cyan" />
          2. Entidades de Resolução Alternativa de Litígios
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A Atlas Core reconhece as seguintes entidades para resolução alternativa
            de litígios de consumo:
          </p>
          <div className="space-y-4">
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <h3 className="text-sm font-semibold text-white mb-2">
                Centro de Arbitragem de Conflitos de Consumo de Lisboa (CACCL)
              </h3>
              <ul className="space-y-1 text-xs text-zinc-400">
                <li>
                  Website:{" "}
                  <a
                    href="https://www.conflitosconsumo.pt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-purple hover:text-neon-purple/80 transition-colors"
                  >
                    www.conflitosconsumo.pt
                  </a>
                </li>
                <li>Email: caccl@caccl.pt</li>
                <li>Telefone: +351 21 887 9200</li>
                <li>Morada: Rua D. Pedro V, 59, 3.º, 1250-096 Lisboa</li>
              </ul>
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <h3 className="text-sm font-semibold text-white mb-2">
                Centro de Arbitragem de Conflitos de Consumo do Distrito de Coimbra
              </h3>
              <ul className="space-y-1 text-xs text-zinc-400">
                <li>
                  Website:{" "}
                  <a
                    href="https://www.cac.coimbra.pt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-purple hover:text-neon-purple/80 transition-colors"
                  >
                    www.cac.coimbra.pt
                  </a>
                </li>
                <li>Email: cacdc@netcabo.pt</li>
              </ul>
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <h3 className="text-sm font-semibold text-white mb-2">
                Julgado de Paz
              </h3>
              <ul className="space-y-1 text-xs text-zinc-400">
                <li>
                  Website:{" "}
                  <a
                    href="https://www.julgadosdepaz.pt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-purple hover:text-neon-purple/80 transition-colors"
                  >
                    www.julgadosdepaz.pt
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Livro de Reclamações */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          3. Livro de Reclamações
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Ao abrigo da Lei n.º 78/2021, de 24 de novembro, a Atlas Core dispõe
            de Livro de Reclamações Digital para apresentação de reclamações pelos
            consumidores:
          </p>
          <a
            href="https://www.livroreclamacoes.pt/Inicio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] hover:border-neon-purple/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center flex-shrink-0">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-neon-purple"
              >
                <path
                  d="M4 4.5C4 3.672 4.672 3 5.5 3H12V19H5.5C4.672 19 4 18.328 4 17.5V4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 3L20 5V19L12 17V3Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="14.5"
                  y1="8"
                  x2="18"
                  y2="8.75"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.5"
                />
                <line
                  x1="14.5"
                  y1="11"
                  x2="18"
                  y2="11.75"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.5"
                />
                <line
                  x1="14.5"
                  y1="14"
                  x2="17"
                  y2="14.5"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Livro de Reclamações Digital</p>
              <p className="text-xs text-zinc-500">www.livroreclamacoes.pt</p>
            </div>
            <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-neon-purple transition-colors" />
          </a>

          <div className="rounded-xl bg-neon-green/[0.06] border border-neon-green/20 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-white">Obrigatoriedade:</strong> A Atlas Core
              cumpre a obrigação legal de disponibilizar o Livro de Reclamações
              Digital para todos os consumidores que efetuem compras através do
              website, conforme determina a lei portuguesa.
            </p>
          </div>
        </div>
      </section>

      {/* Plataforma ODR */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <ExternalLink className="w-5 h-5 text-neon-magenta" />
          4. Plataforma Europeia de Resolução de Litígios em Linha (ODR)
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Nos termos do <strong className="text-white">Regulamento (UE) 524/2013</strong>,
            a Comissão Europeia disponibiliza uma plataforma de resolução de litígios
            em linha para consumidores e profissionais:
          </p>
          <a
            href="https://ec.europa.eu/consumers/odr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-neon-purple hover:bg-white/[0.06] transition-all group"
          >
            <ExternalLink className="w-4 h-4" />
            <span>ec.europa.eu/consumers/odr</span>
          </a>
          <p className="text-xs text-zinc-500">
            Esta plataforma permite a resolução extrajudicial de litígios
            relacionados com contratos de compra online celebrados entre
            consumidores e profissionais estabelecidos na União Europeia.
          </p>
        </div>
      </section>

      {/* Direito de Resolução 14 Dias */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-neon-green" />
          5. Direito de Resolução — Produtos Digitais
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <div className="rounded-xl bg-neon-purple/[0.06] border border-neon-purple/20 p-5 text-center">
            <p className="text-4xl font-bold text-gradient-atlas mb-2">14 DIAS</p>
            <p className="text-sm text-zinc-400">
              Prazo legal para resolução (exceto conteúdo digital com consentimento prévio)
            </p>
          </div>
          <p>
            Nos termos do <strong className="text-white">DL 24/2014</strong>, o consumidor
            tem 14 dias para resolver o contrato de compra à distância. No entanto, para
            conteúdo digital fornecido imediatamente com consentimento prévio do consumidor
            (artigo 10.º, alínea i)), este direito não se aplica.
          </p>
          <p>
            Para mais detalhes sobre a aplicação do direito de resolução aos nossos
            produtos digitais, consulte a{" "}
            <a
              href="/reembolso"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors underline underline-offset-2"
            >
              Política de Reembolso
            </a>
            .
          </p>
        </div>
      </section>

      {/* Exceções */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Ban className="w-5 h-5 text-red-400" />
          6. Exceções ao Direito de Resolução
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Nos termos do artigo 10.º do DL 24/2014, o direito de resolução não se
            aplica a:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Alínea i):</strong> Fornecimento de conteúdo
                digital que não seja fornecido em suporte material, quando a execução
                tenha começado com o consentimento prévio do consumidor.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Alínea c):</strong> Bens confeccionados de
                acordo com especificações do consumidor ou claramente personalizados.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contacto */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8 text-center">
        <h2 className="text-lg font-semibold text-white mb-2">
          Tem uma reclamação?
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          Contacte-nos primeiro e tentaremos resolver a situação no mais curto
          prazo. Se não for possível, utilize o Livro de Reclamações Digital.
        </p>
        <a
          href="/contacto"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-medium hover:from-neon-purple/90 hover:to-neon-cyan/90 transition-all"
        >
          <Mail className="w-4 h-4" />
          Contactar Atlas Core
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>

      {/* Informação Legal */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-neon-orange mt-0.5 flex-shrink-0" />
          <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
            <p className="text-white font-semibold">Informação Legal</p>
            <p>
              Esta informação é fornecida por Sergio Monteiro, NIF 219458090, IVA
              Intracomunitário PT219458090, email: geral@atlascore.pt. Os litígios
              são regulados pela lei portuguesa e pela legislação da União Europeia
              aplicável. A presente informação não afeta os direitos legais do
              consumidor, que se mantêm integros.
            </p>
          </div>
        </div>
      </section>
    </LegalPageLayout>
  );
}
