import type { Metadata } from "next";
import LegalPageLayout from "@/components/store/LegalPageLayout";
import {
  FileText,
  Scale,
  UserCheck,
  ShoppingCart,
  CreditCard,
  AlertTriangle,
  Ban,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Termos e Condições | Atlas Core",
  description:
    "Termos e Condições gerais de utilização e compra de produtos digitais na Atlas Core. Workflows N8N, licenças de software, direitos do consumidor. NIF: 219458090.",
  metadataBase: new URL("https://atlascore.pt"),
  keywords: [
    "termos e condições",
    "condições gerais",
    "contrato de compra",
    "Atlas Core",
    "produtos digitais",
    "workflows N8N",
    "licença software",
    "Sergio Monteiro",
    "NIF 219458090",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt/termos",
    title: "Termos e Condições | Atlas Core",
    description:
      "Termos e Condições gerais de compra de produtos digitais na Atlas Core.",
    siteName: "Atlas Core",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Termos e Condições — Atlas Core",
      },
    ],
  },
  alternates: {
    canonical: "https://atlascore.pt/termos",
  },
};

export default function TermosPage() {
  return (
    <LegalPageLayout
      badgeIcon="filetext"
      badgeLabel="Legal"
      title="Termos e"
      titleHighlight="Condições"
      description="Os presentes Termos e Condições regulam a utilização do website atlascore.pt e a compra de produtos digitais (workflows N8N) comercializados pela Atlas Core."
    >
      {/* Disposições Gerais */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Scale className="w-5 h-5 text-neon-purple" />
          1. Disposições Gerais
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Os presentes Termos e Condições Gerais de Venda regulam a relação
            contratual estabelecida entre:
          </p>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
            <ul className="space-y-1.5 text-sm">
              <li>
                <strong className="text-white">Vendedor:</strong> Sergio Monteiro,
                NIF 219458090, IVA Intracomunitário PT219458090, email:
                geral@atlascore.pt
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
              <li>
                <strong className="text-white">Comprador:</strong> qualquer
                pessoa singular ou coletiva que efetue uma compra no website.
              </li>
            </ul>
          </div>
          <p>
            Ao aceder ao website e/ou efetuar uma compra, o utilizador declara ter
            lido, compreendido e aceito os presentes Termos, que se encontram
            sempre disponíveis em{" "}
            <a
              href="/termos"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors"
            >
              atlascore.pt/termos
            </a>
            .
          </p>
        </div>
      </section>

      {/* Produtos e Serviços */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-neon-cyan" />
          2. Produtos e Serviços
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            A Atlas Core comercializa exclusivamente produtos digitais, nomeadamente
            workflows N8N (ficheiros JSON) para automação empresarial, incluindo:
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Ficheiros JSON de workflows N8N prontos a importar e deploy.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Documentação de configuração e instruções de personalização.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan mt-1.5 text-[8px]">●</span>
              <span>
                Acesso a atualizações futuras do workflow adquirido.
              </span>
            </li>
          </ul>
          <p>
            Todas as descrições e especificações dos produtos apresentadas no
            website são feitas de boa-fé. A Atlas Core reserva-se o direito de
            efetuar alterações sem aviso prévio, desde que não prejudiquem
            substancialmente as funcionalidades anunciadas.
          </p>
        </div>
      </section>

      {/* Processo de Compra */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          3. Processo de Compra
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>O processo de compra segue os seguintes passos:</p>
          <div className="space-y-4 mt-2">
            {[
              {
                step: "1",
                title: "Seleção",
                desc: "O cliente seleciona o(s) produto(s) pretendido(s) e adiciona-os ao carrinho de compras.",
              },
              {
                step: "2",
                title: "Checkout",
                desc: "O cliente preenche os dados de faturação (nome, email, NIF se aplicável) e seleciona o método de pagamento.",
              },
              {
                step: "3",
                title: "Pagamento",
                desc: "O pagamento é processado de forma segura pelo gateway de pagamento certificado. O cliente recebe confirmação imediata.",
              },
              {
                step: "4",
                title: "Entrega",
                desc: "O produto digital é entregue por email e disponibilizado na área de cliente imediatamente após a confirmação do pagamento.",
              },
            ].map((item, index) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 border border-neon-purple/30 flex items-center justify-center text-xs font-mono text-neon-purple flex-shrink-0">
                    {item.step}
                  </div>
                  {index < 3 && (
                    <div className="w-px flex-1 bg-white/[0.06] mt-2" />
                  )}
                </div>
                <div className="pb-4">
                  <h3 className="text-sm font-semibold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p>
            A proposta de compra torna-se vinculativa quando o cliente recebe
            confirmação do pagamento por parte da Atlas Core.
          </p>
        </div>
      </section>

      {/* Preços e Pagamentos */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-neon-magenta" />
          4. Preços e Pagamentos
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Todos os preços incluem IVA à taxa legal em vigor em Portugal (23% para
            produtos digitais) e são apresentados em Euros (EUR).
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Métodos de pagamento aceites:</strong>{" "}
                Cartão de crédito/débito (Visa, Mastercard), MB WAY, PayPal e
                transferência bancária.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Segurança:</strong> Todos os pagamentos
                são processados por gateways certificados PCI DSS. A Atlas Core não
                armazena dados de cartão de crédito.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-magenta mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">Faturação:</strong> A fatura é gerada
                automaticamente e enviada por email após confirmação do pagamento.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Licença */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-neon-green" />
          5. Licença de Utilização
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Os produtos digitais são licenciados sob licença de utilização única
            (single license):
          </p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                Utilizar o workflow em todos os projetos da sua organização.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                Modificar, personalizar e adaptar o workflow às suas necessidades.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-green mt-1.5 text-[8px]">●</span>
              <span>
                Receber atualizações menores (correções de bugs) gratuitamente.
              </span>
            </li>
          </ul>
          <p className="font-semibold text-white text-sm mt-4">Restrições:</p>
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">É proibido:</strong> redistribuir,
                revender, sublicenciar ou partilhar o ficheiro JSON com terceiros.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-1.5 text-[8px]">●</span>
              <span>
                <strong className="text-white">É proibido:</strong> remover ou alterar
                direitos de autor e propriedade intelectual.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Direito de Resolução */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          6. Direito de Resolução (Produtos Digitais)
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Nos termos do artigo 10.º, alínea i), do Decreto-Lei n.º 24/2014, o
            direito de livre resolução não se aplica ao fornecimento de{" "}
            <strong className="text-white">
              conteúdo digital que não seja fornecido em suporte material
            </strong>
            , quando a execução tenha começado com o consentimento prévio e
            expresso do consumidor.
          </p>
          <div className="rounded-xl bg-neon-orange/[0.06] border border-neon-orange/20 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-white">Nota importante:</strong> Ao adquirir
              um produto digital, a execução do contrato tem início imediatamente
              após a confirmação do pagamento. Por este motivo, os produtos digitais
              não estão sujeitos ao direito de resolução de 14 dias, salvo quando
              o cliente não tenha dado consentimento expresso.
            </p>
          </div>
          <p>
            Consulte a{" "}
            <a
              href="/reembolso"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors underline underline-offset-2"
            >
              Política de Reembolso
            </a>{" "}
            e a página de{" "}
            <a
              href="/resolucao"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors underline underline-offset-2"
            >
              Resolução Alternativa de Litígios
            </a>
            .
          </p>
        </div>
      </section>

      {/* Propriedade Intelectual */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          7. Propriedade Intelectual
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Todo o conteúdo do website atlascore.pt é propriedade da Atlas Core e
            está protegido pelas leis de propriedade intelectual. É proibida a
            reprodução, distribuição ou utilização sem autorização prévia.
          </p>
        </div>
      </section>

      {/* Responsabilidade */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Ban className="w-5 h-5 text-red-400" />
          8. Limitação de Responsabilidade
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <ul className="space-y-3 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-zinc-500 mt-1.5 text-[8px]">●</span>
              <span>
                A Atlas Core não garante compatibilidade com todas as
                configurações do N8N.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-500 mt-1.5 text-[8px]">●</span>
              <span>
                Não nos responsabilizamos por danos diretos ou indiretos
                resultantes do uso dos produtos.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-500 mt-1.5 text-[8px]">●</span>
              <span>
                Reservamo-nos o direito de interromper o acesso por manutenção
                ou causas de força maior.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Lei Aplicável */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          9. Lei Aplicável e Foro
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
          <p>
            Os presentes Termos são regidos pela lei portuguesa e pela legislação
            da União Europeia aplicável. Para resolução de litígios, as partes
            podem recorrer ao Centro de Arbitragem de Conflitos de Consumo de
            Lisboa.
          </p>
        </div>
      </section>

      {/* Contacto */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Mail className="w-5 h-5 text-neon-purple" />
          10. Contacto
        </h2>
        <div className="text-sm text-zinc-400 leading-relaxed">
          <p>
            Para questões sobre os presentes Termos, contacte-nos em{" "}
            <a
              href="mailto:geral@atlascore.pt"
              className="text-neon-purple hover:text-neon-purple/80 transition-colors"
            >
              geral@atlascore.pt
            </a>
            .
          </p>
        </div>
      </section>

      {/* Aceitação */}
      <section className="glass rounded-2xl p-5 sm:p-6 md:p-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-neon-orange mt-0.5 flex-shrink-0" />
          <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
            <p className="text-white font-semibold">
              Aceitação dos Termos e Condições
            </p>
            <p>
              A utilização do website e a compra de produtos digitais pressupõem
              a aceitação integral dos presentes Termos e Condições. A Atlas Core
              reserva-se o direito de alterar estes termos a qualquer momento.
            </p>
          </div>
        </div>
      </section>
    </LegalPageLayout>
  );
}
