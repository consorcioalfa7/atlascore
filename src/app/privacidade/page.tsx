import type { Metadata } from "next";
import LegalPageLayout from "@/components/store/LegalPageLayout";
import {
  Shield,
  Database,
  Lock,
  Eye,
  Server,
  UserCheck,
  Mail,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade (RGPD) | Atlas Core",
  description:
    "Política de Privacidade da Atlas Core em conformidade com o RGPD (Regulamento Geral sobre a Proteção de Dados). Saiba como tratamos e protegemos os seus dados pessoais. NIF: 219458090.",
  metadataBase: new URL("https://atlascore.pt"),
  keywords: [
    "política de privacidade",
    "RGPD",
    "proteção de dados",
    "GDPR",
    "dados pessoais",
    "Atlas Core",
    "Sergio Monteiro",
    "NIF 219458090",
    "direitos do titular",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt/privacidade",
    title: "Política de Privacidade (RGPD) | Atlas Core",
    description:
      "Política de Privacidade da Atlas Core em conformidade com o RGPD. Saiba como tratamos os seus dados.",
    siteName: "Atlas Core",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Política de Privacidade — Atlas Core",
      },
    ],
  },
  alternates: {
    canonical: "https://atlascore.pt/privacidade",
  },
};

export default function PrivacidadePage() {
  return (
    <LegalPageLayout
      badgeIcon="shield"
      badgeLabel="Proteção de Dados"
      title="Política de Privacidade"
      titleHighlight="(RGPD)"
      description="A Atlas Core compromete-se a proteger os seus dados pessoais em conformidade com o Regulamento (UE) 2016/679 (RGPD), a Lei n.º 58/2019 e a legislação portuguesa aplicável."
    >
      {/* Responsável pelo Tratamento */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-neon-purple" />
          1. Responsável pelo Tratamento
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
          <p>O responsável pelo tratamento dos dados pessoais é:</p>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
            <ul className="space-y-1.5 text-sm">
              <li>
                <strong className="text-white">Titular:</strong> Sergio Monteiro
              </li>
              <li>
                <strong className="text-white">NIF:</strong> 219458090
              </li>
              <li>
                <strong className="text-white">IVA Intracomunitário:</strong>{" "}
                PT219458090
              </li>
              <li>
                <strong className="text-white">Email:</strong>{" "}
                <a
                  href="mailto:geral@atlascore.pt"
                  className="text-neon-purple hover:text-neon-purple/80 transition-colors"
                >
                  geral@atlascore.pt
                </a>
              </li>
              <li>
                <strong className="text-white">Website:</strong>{" "}
                <a
                  href="https://atlascore.pt"
                  className="text-neon-purple hover:text-neon-purple/80 transition-colors"
                >
                  atlascore.pt
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Dados Pessoais Recolhidos */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-neon-cyan" />
          2. Dados Pessoais Recolhidos
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A Atlas Core recolhe os seguintes dados pessoais no âmbito da sua
            atividade:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados de identificação:</strong>{" "}
                nome, email, NIF (quando fornecido voluntariamente para
                faturação).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados de transação:</strong>{" "}
                histórico de compras, métodos de pagamento utilizados, faturas
                emitidas.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados técnicos:</strong> endereço
                IP, tipo de navegador, sistema operativo, páginas visitadas,
                duração da visita, dados de cookies.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados de comunicação:</strong>{" "}
                mensagens enviadas através do formulário de contacto ou chat de
                suporte.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Finalidade do Tratamento */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-neon-magenta" />
          3. Finalidade do Tratamento
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>Os dados pessoais são tratados para as seguintes finalidades:</p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Gestão de encomendas:</strong>{" "}
                processamento e entrega de produtos digitais adquiridos.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Faturação:</strong> emissão de
                faturas e documentos fiscais.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Suporte ao cliente:</strong>{" "}
                resposta a pedidos de informação, assistência técnica e
                resolução de problemas.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Comunicação comercial:</strong>{" "}
                envio de newsletters e comunicações de marketing (apenas com
                consentimento prévio, revogável a qualquer momento).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Melhoria do serviço:</strong>{" "}
                análise de dados de utilização para melhorar a experiência do
                utilizador.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Obrigações legais:</strong>{" "}
                cumprimento de obrigações fiscais, contabilísticas e legais
                aplicáveis.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Base Legal */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          4. Base Legal para o Tratamento
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
          <p>
            O tratamento dos dados pessoais é efetuado com base nas seguintes
            bases legais, ao abrigo do RGPD:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">
                  Artigo 6.º, n.º 1, alínea b) — Execução de contrato:
                </strong>{" "}
                tratamento necessário para a execução do contrato de compra de
                produtos digitais.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">
                  Artigo 6.º, n.º 1, alínea c) — Obrigação legal:
                </strong>{" "}
                tratamento necessário para cumprir obrigações legais (faturação,
                contabilidade, tributação).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">
                  Artigo 6.º, n.º 1, alínea a) — Consentimento:
                </strong>{" "}
                tratamento baseado no consentimento do titular para comunicações
                de marketing e cookies não essenciais.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">
                  Artigo 6.º, n.º 1, alínea f) — Interesse legítimo:
                </strong>{" "}
                tratamento necessário para fins de melhoria do serviço e
                segurança do website.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Partilha de Dados */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          5. Partilha e Transferência de Dados
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Os seus dados pessoais podem ser partilhados com as seguintes
            entidades, unicamente para as finalidades indicadas:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-orange mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Gateways de pagamento:</strong>{" "}
                prestadores de serviços de pagamento certificados PCI DSS
                (Stripe, PayPal) para processar transações.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-orange mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Serviços de email:</strong>{" "}
                prestadores de serviços de entrega de email transacional
                (notificações de compra, faturas).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-orange mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Autoridades públicas:</strong>{" "}
                quando exigido por lei, regulamento ou requisição de autoridade
                competente.
              </span>
            </li>
          </ul>
          <div className="rounded-xl bg-neon-purple/[0.06] border border-neon-purple/20 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-white">Localização dos dados:</strong> Todos
              os dados são armazenados em servidores localizados na{" "}
              <strong className="text-white">União Europeia</strong>, em
              conformidade com o RGPD. A Atlas Core não transfere dados pessoais
              para fora do Espaço Económico Europeu sem as devidas garantias.
            </p>
          </div>
        </div>
      </section>

      {/* Conservação dos Dados */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-neon-green" />
          6. Conservação dos Dados
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Os dados pessoais são conservados apenas pelo período necessário para
            as finalidades para as quais foram recolhidos:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados de transação:</strong>{" "}
                conservados durante 10 anos, conforme obrigações legais
                contabilísticas e fiscais.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados de contacto/suporte:</strong>{" "}
                conservados durante 2 anos após o último contacto.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Dados de marketing:</strong>{" "}
                conservados até revogação do consentimento.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Cookies:</strong> conforme a
                política de cookies (ver página dedicada).
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Direitos do Titular */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          7. Direitos do Titular dos Dados
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Nos termos dos artigos 15.º a 22.º do RGPD, o titular dos dados
            tem os seguintes direitos:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Direito de acesso:</strong>{" "}
                solicitar informação sobre os dados pessoais que lhe dizem
                respeito.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Direito de retificação:</strong>{" "}
                solicitar a correção de dados inexatos ou incompletos.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Direito ao apagamento:</strong>{" "}
                solicitar a eliminação dos seus dados pessoais (&quot;direito ao
                esquecimento&quot;).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Direito à portabilidade:</strong>{" "}
                solicitar os seus dados num formato estruturado, de uso corrente
                e de leitura automática.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Direito de oposição:</strong>{" "}
                opor-se ao tratamento dos seus dados pessoais, incluindo
                profiling.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Direito à limitação:</strong>{" "}
                solicitar a limitação do tratamento dos seus dados.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-purple mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">
                  Direito de retirar o consentimento:
                </strong>{" "}
                retirar o consentimento a qualquer momento, sem comprometer a
                licitude do tratamento efetuado anteriormente.
              </span>
            </li>
          </ul>
          <p>
            Para exercer qualquer um destes direitos, contacte-nos através do
            email{" "}
            <a
              href="mailto:geral@atlascore.pt"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors"
            >
              geral@atlascore.pt
            </a>
            . Responderemos no prazo máximo de 30 dias.
          </p>
        </div>
      </section>

      {/* Segurança */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-neon-cyan" />
          8. Segurança dos Dados
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A Atlas Core implementa medidas técnicas e organizativas adequadas
            para proteger os dados pessoais contra acesso não autorizado,
            alteração, divulgação ou destruição:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Encriptação SSL/TLS em todas as comunicações (certificado HTTPS).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Pagamentos processados por gateways certificados PCI DSS Level 1 —
                nunca armazenamos dados de cartão.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Servidores localizados na UE com backups regulares encriptados.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Acesso restrito aos dados pessoais apenas ao pessoal autorizado.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Cookies */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">9. Cookies</h2>
        <div className="text-sm text-zinc-400 leading-relaxed">
          <p>
            Para informações detalhadas sobre a utilização de cookies no nosso
            website, consulte a nossa{" "}
            <a
              href="/cookies"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors underline underline-offset-2"
            >
              Política de Cookies
            </a>
            .
          </p>
        </div>
      </section>

      {/* Autoridade de Controlo */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          10. Autoridade de Controlo
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Se considerar que o tratamento dos seus dados pessoais viola o RGPD,
            tem o direito de apresentar reclamação junto da autoridade de controlo
            competente:
          </p>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-white">
                Comissão Nacional de Proteção de Dados (CNPD)
              </strong>
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              Website:{" "}
              <a
                href="https://www.cnpd.pt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon-purple hover:text-neon-purple/80 transition-colors"
              >
                www.cnpd.pt
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Mail className="w-5 h-5 text-neon-purple" />
          11. Contacto
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed">
          <p>
            Para questões relacionadas com a proteção dos seus dados pessoais,
            contacte-nos através de{" "}
            <a
              href="mailto:geral@atlascore.pt"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors"
            >
              geral@atlascore.pt
            </a>
            . Responderemos no prazo máximo de 30 dias, conforme exigido pelo
            RGPD.
          </p>
        </div>
      </section>

      {/* Aceitação */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-neon-orange mt-0.5 flex-shrink-0" />
          <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
            <p className="text-white font-semibold">
              Aceitação da Política de Privacidade
            </p>
            <p>
              Ao aceder e utilizar o website atlascore.pt, o utilizador confirma
              que leu, compreendeu e aceita a presente Política de Privacidade.
              A Atlas Core reserva-se o direito de atualizar esta política a
              qualquer momento, sendo as alterações publicadas nesta página com a
              data de atualização.
            </p>
          </div>
        </div>
      </section>
    </LegalPageLayout>
  );
}
