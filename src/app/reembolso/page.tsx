import type { Metadata } from "next";
import LegalPageLayout from "@/components/store/LegalPageLayout";
import {
  RotateCcw,
  CreditCard,
  AlertTriangle,
  Shield,
  ArrowRight,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Reembolso | Atlas Core",
  description:
    "Política de Reembolso da Atlas Core para produtos digitais. Saiba sobre o direito de resolução, exceções para conteúdo digital e processo de pedido. NIF: 219458090.",
  metadataBase: new URL("https://atlascore.pt"),
  keywords: [
    "política de reembolso",
    "reembolso digital",
    "direito de resolução",
    "devolução produto digital",
    "Atlas Core",
    "NIF 219458090",
    "DL 24/2014",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt/reembolso",
    title: "Política de Reembolso | Atlas Core",
    description:
      "Política de Reembolso para produtos digitais. Direito de resolução e processo de pedido.",
    siteName: "Atlas Core",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Política de Reembolso — Atlas Core",
      },
    ],
  },
  alternates: {
    canonical: "https://atlascore.pt/reembolso",
  },
};

export default function ReembolsoPage() {
  return (
    <LegalPageLayout
      badgeIcon="rotateccw"
      badgeLabel="Reembolsos"
      title="Política de"
      titleHighlight="Reembolso"
      description="Informações claras sobre o direito de reembolso para produtos digitais, condições, processos e prazos. A sua satisfação é a nossa prioridade."
    >
      {/* Produtos Digitais - Exceção */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-neon-purple" />
          1. Produtos Digitais — Direito de Resolução
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Nos termos do <strong className="text-white">artigo 10.º, alínea i), do Decreto-Lei n.º 24/2014</strong>, de
            14 de fevereiro, e da <strong className="text-white">Diretiva Europeia 2011/83/UE</strong>, o direito de
            livre resolução de 14 dias <strong className="text-white">não se aplica</strong> ao fornecimento de conteúdo
            digital que não seja fornecido em suporte material, quando a execução tenha começado com o consentimento prévio
            e expresso do consumidor.
          </p>
          <div className="rounded-xl bg-neon-orange/[0.06] border border-neon-orange/20 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-white">Como funciona na Atlas Core:</strong> Ao adquirir um workflow N8N,
              o ficheiro JSON é entregue imediatamente por email após a confirmação do pagamento. Uma vez que o produto
              digital é entregue e acessível instantaneamente, o direito de resolução de 14 dias não se aplica, conforme a
              legislação europeia e portuguesa.
            </p>
          </div>
          <p>
            No processo de compra, o cliente é explicitamente informado de que o
            fornecimento do conteúdo digital tem início imediatamente após o
            pagamento, devendo confirmar que aceita esta condição antes de
            finalizar a compra.
          </p>
        </div>
      </section>

      {/* Garantia de Funcionamento */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          2. Garantia de Funcionamento
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Embora o direito de resolução não se aplique, a Atlas Core garante que
            os seus produtos digitais funcionam conforme descrito na página do
            produto. Se o workflow apresentar defeitos que impeçam o seu
            funcionamento:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Correção gratuita:</strong> a nossa
                equipa técnica corrigirá qualquer defeito no workflow dentro de 10
                dias úteis.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Substituição:</strong> se a correção
                não for possível, o cliente receberá um workflow substituto de
                valor equivalente ou superior.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Reembolso integral:</strong> se não
                for possível corrigir ou substituir o produto, o cliente receberá
                reembolso integral do valor pago.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Processo de Pedido */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          3. Como Solicitar Reembolso por Defeito
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <div className="space-y-4 mt-2">
            {[
              {
                step: "1",
                title: "Contacte-nos",
                desc: "Envie email para geral@atlascore.pt com o número da compra, o produto e a descrição detalhada do problema.",
              },
              {
                step: "2",
                title: "Avaliação",
                desc: "A nossa equipa analisará o pedido e responderá em até 48 horas úteis com diagnóstico e solução proposta.",
              },
              {
                step: "3",
                title: "Resolução",
                desc: "Será oferecida correção, substituição ou reembolso integral, consoante o caso.",
              },
            ].map((item, index) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 border border-neon-purple/30 flex items-center justify-center text-xs font-mono text-neon-purple flex-shrink-0">
                    {item.step}
                  </div>
                  {index < 2 && (
                    <div className="w-px flex-1 bg-white/[0.06] mt-2" />
                  )}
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

      {/* Métodos de Reembolso */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-neon-cyan" />
          4. Métodos de Reembolso
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>O reembolso é efetuado pelo mesmo método de pagamento utilizado:</p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Cartão de crédito/débito:</strong>{" "}
                crédito na conta associada (até 5 dias úteis adicionais).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">MB WAY:</strong> devolução à conta
                MB WAY associada.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">PayPal:</strong> crédito na conta
                PayPal do comprador.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Exceções */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-neon-orange" />
          5. Casos Não Elegíveis para Reembolso
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>O reembolso não é aplicável quando:</p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                O cliente já descarregou e/ou importou o ficheiro JSON no seu N8N
                (consentimento de execução confirmado).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                O problema resulta de incompatibilidade do N8N do cliente com a
                versão requerida.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                O workflow foi modificado de forma significativa pelo cliente e o
                defeito resulta dessa modificação.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                As credenciais dos serviços integrados (APIs, tokens) não estão
                configuradas corretamente no N8N do cliente.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contacto CTA */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8 text-center">
        <h2 className="text-lg font-semibold text-white mb-2">
          Precisa de ajuda?
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          Contacte a nossa equipa e responderemos o mais brevemente possível.
        </p>
        <a
          href="/contacto"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-medium hover:from-neon-purple/90 hover:to-neon-cyan/90 transition-all"
        >
          <Mail className="w-4 h-4" />
          Contactar Suporte
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>
    </LegalPageLayout>
  );
}
