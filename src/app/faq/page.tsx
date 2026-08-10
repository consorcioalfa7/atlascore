import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Header from '@/components/store/Header';
import Footer from '@/components/store/Footer';

export const metadata: Metadata = {
  title: 'FAQ | Atlas Core',
  description:
    'Perguntas frequentes sobre workflows N8N, pagamentos, suporte, licenças e privacidade na Atlas Core.',
  metadataBase: new URL('https://atlascore.pt'),
  openGraph: {
    title: 'FAQ | Atlas Core',
    description:
      'Perguntas frequentes sobre workflows N8N, pagamentos, suporte, licenças e privacidade.',
    url: 'https://atlascore.pt/faq',
    siteName: 'Atlas Core',
  },
};

const faqCategories = [
  {
    id: 'workflows',
    title: 'Workflows N8N',
    icon: '⚡',
    items: [
      {
        q: 'Como instalo um workflow N8N comprado na Atlas Core?',
        a: 'Após a compra, receberá um ficheiro JSON do workflow por email e na sua área de cliente. Basta abrir o seu N8N, ir a "Workflows" → "Import from File" e selecionar o ficheiro JSON. Certifique-se de que tem as credenciais dos serviços necessários configuradas no seu N8N antes de ativar o workflow.',
      },
      {
        q: 'O que está incluído em cada workflow?',
        a: 'Cada workflow inclui o ficheiro JSON completo, documentação detalhada de configuração, lista de credenciais necessárias, instruções de personalização e acesso a atualizações futuras do workflow. Alguns pacotes incluem ainda templates de notificação e guias de integração.',
      },
      {
        q: 'Posso personalizar os workflows para as minhas necessidades?',
        a: 'Sim! Todos os nossos workflows são totalmente editáveis. Pode modificar nodes, adicionar novas integrações, alterar lógicas de negócio e adaptar o fluxo às suas necessidades específicas. Recomendamos que faça uma cópia do workflow original antes de fazer alterações. Se precisar de ajuda com personalizações avançadas, contacte o nosso suporte.',
      },
      {
        q: 'Como funcionam as atualizações dos workflows?',
        a: 'Quando lançamos uma atualização de um workflow que comprou, será notificado por email e poderá transferir a nova versão na sua área de cliente. As atualizações menores (bug fixes) são gratuitas. Atualizações major que adicionam funcionalidades significativas podem estar sujeitas a um desconto para clientes existentes.',
      },
      {
        q: 'Os workflows são compatíveis com a versão self-hosted do N8N?',
        a: 'Sim, todos os nossos workflows são testados e compatíveis tanto com o N8N Cloud como com a versão self-hosted (Docker, npm). Recomendamos a utilização da versão mais recente do N8N para garantir compatibilidade total com todas as funcionalidades dos workflows.',
      },
    ],
  },
  {
    id: 'pagamentos',
    title: 'Pagamentos',
    icon: '💳',
    items: [
      {
        q: 'Que métodos de pagamento são aceites?',
        a: 'Aceitamos pagamentos via cartão de crédito/débito (Visa, Mastercard, American Express), MB WAY, transferência bancária e PayPal. Todos os pagamentos são processados de forma segura através de gateways de pagamento certificados PCI DSS.',
      },
      {
        q: 'Os meus dados de pagamento estão seguros?',
        a: 'Absolutamente. Nunca armazenamos os dados do seu cartão de crédito nos nossos servidores. Todos os pagamentos são processados por fornecedores de pagamento certificados PCI DSS Level 1, que utilizam encriptação SSL/TLS de 256 bits. A sua segurança financeira é a nossa prioridade máxima.',
      },
      {
        q: 'Como funciona a faturação?',
        a: 'A fatura é gerada automaticamente após cada compra e enviada para o seu email. Pode também aceder a todas as suas faturas na área de cliente. Para faturas com dados de empresa (NIF, nome da empresa, morada), certifique-se de que preenche esses dados no checkout ou na sua área de perfil.',
      },
      {
        q: 'Posso solicitar uma fatura com dados de empresa?',
        a: 'Sim, pode adicionar ou editar os dados de faturação (NIF, nome da empresa, morada) na sua área de cliente a qualquer momento. As próximas faturas serão geradas com os dados atualizados. Se precisar de uma fatura rectificativa, contacte-nos através do email geral@atlascore.pt.',
      },
    ],
  },
  {
    id: 'suporte',
    title: 'Suporte',
    icon: '🛠️',
    items: [
      {
        q: 'Qual é o horário de suporte?',
        a: 'O nosso suporte está disponível de Segunda a Sexta, das 9h00 às 18h00 (hora de Lisboa). Fora deste horário, pode enviar a sua questão e responderemos no próximo dia útil. Para questões urgentes, utilize o nosso chat que está disponível 24/7 com respostas automáticas.',
      },
      {
        q: 'Qual é o tempo médio de resposta?',
        a: 'O nosso tempo médio de resposta é de 2 a 4 horas durante o horário de funcionamento. Questões mais complexas podem demorar até 24 horas. Clientes com planos de suporte premium têm prioridade com tempo de resposta garantido de 1 hora.',
      },
      {
        q: 'O chat com IA substitui o suporte humano?',
        a: 'O chat com IA é um complemento ao nosso suporte humano, não uma substituição. A IA pode ajudá-lo com perguntas frequentes, guias de instalação e resolução de problemas comuns. Para questões mais complexas ou personalizadas, o chat faz a transferência automática para um membro da nossa equipa.',
      },
      {
        q: 'Posso solicitar personalizações específicas de um workflow?',
        a: 'Sim! Oferecemos serviços de personalização de workflows. Envie-nos a sua descrição detalhada através da página de contacto e receberá um orçamento em até 24 horas. O custo depende da complexidade das alterações solicitadas. Clientes existentes beneficiam de descontos em serviços de personalização.',
      },
    ],
  },
  {
    id: 'licencas',
    title: 'Licenças',
    icon: '📜',
    items: [
      {
        q: 'Que tipo de licença é fornecida com os workflows?',
        a: 'Os nossos workflows são licenciados sob uma licença de utilização única (single license). Isso significa que pode utilizar o workflow em quantos projetos quiser dentro da sua organização, mas não pode redistribuir, revender ou partilhar o ficheiro JSON com terceiros.',
      },
      {
        q: 'Existem limites de utilização nos workflows?',
        a: 'Não impomos limites técnicos de utilização. Pode executar os workflows tantas vezes quanto necessário. No entanto, os limites de execução dependem do seu plano N8N (Cloud ou Self-hosted). Recomendamos que verifique os limites do seu plano N8N para execuções em volume elevado.',
      },
      {
        q: 'Posso usar os workflows para projetos de clientes?',
        a: 'Sim, a licença comercial permite que utilize os workflows em projetos para clientes (agência/freelancer). No entanto, cada instalação do workflow para um cliente diferente requer uma licença separada. Consulte os detalhes na página de cada produto ou contacte-nos para planos de agência.',
      },
      {
        q: 'As atualizações futuras estão incluídas na licença?',
        a: 'Sim, todas as atualizações menores (correções de bugs, otimizações, compatibilidade com novas versões do N8N) são gratuitas e incluídas na licença original. Atualizações major (novas funcionalidades significativas) podem ser oferecidas com desconto especial para clientes existentes.',
      },
      {
        q: 'Posso transferir a minha licença para outra pessoa?',
        a: 'As licenças são pessoais e intransmissíveis por padrão. Em casos excepcionais (como venda de empresa), podemos autorizar a transferência mediante pedido formal. Contacte-nos em geral@atlascore.pt com os detalhes da situação para avaliação.',
      },
    ],
  },
  {
    id: 'dados-privacidade',
    title: 'Dados e Privacidade',
    icon: '🔒',
    items: [
      {
        q: 'A Atlas Core está em conformidade com o RGPD?',
        a: 'Sim, a Atlas Core cumpre integralmente o Regulamento Geral sobre a Proteção de Dados (RGPD). Implementámos medidas técnicas e organizativas para garantir a proteção dos seus dados pessoais. Pode exercer os seus direitos de acesso, retificação, portabilidade e eliminação a qualquer momento.',
      },
      {
        q: 'Onde são armazenados os meus dados?',
        a: 'Os seus dados são armazenados em servidores localizados na União Europeia, em conformidade com as regulamentações RGPD. Utilizamos infraestrutura cloud de fornecedores certificados com centros de dados na Europa (França e Alemanha). Nunca transferimos dados pessoais para fora do Espaço Económico Europeu.',
      },
      {
        q: 'Como posso eliminar a minha conta e dados?',
        a: 'Pode solicitar a eliminação da sua conta e de todos os dados associados através da sua área de cliente (Definições → Eliminar Conta) ou contactando-nos diretamente para geral@atlascore.pt. O processo de eliminação é concluído no prazo máximo de 30 dias, conforme exigido pelo RGPD. Após a eliminação, não é possível recuperar os dados.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505] overflow-x-hidden">
      <Header />

      <div className="h-16" />

      <main className="flex-1">
        <section className="relative py-20 px-4">
          {/* Background gradient orbs */}
          <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px]" />

          <div className="relative mx-auto max-w-4xl">
            {/* Back link */}
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Voltar à loja
            </Link>

            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center size-14 rounded-2xl glass mb-6">
                <HelpCircle className="size-7 text-neon-purple" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                Perguntas{' '}
                <span className="text-gradient-atlas">Frequentes</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Encontre respostas para as questões mais comuns sobre os nossos
                workflows N8N, pagamentos, suporte e muito mais.
              </p>
            </div>

            {/* FAQ Categories */}
            <div className="space-y-10">
              {faqCategories.map((category) => (
                <div
                  key={category.id}
                  className="glass rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl" role="img" aria-label={category.title}>
                      {category.icon}
                    </span>
                    <h2 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h2>
                  </div>

                  <Accordion type="single" collapsible className="w-full">
                    {category.items.map((item, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.id}-${index}`}
                        className="border-white/5"
                      >
                        <AccordionTrigger className="text-left text-sm sm:text-base hover:no-underline hover:text-neon-purple transition-colors">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-16 text-center">
              <div className="glass rounded-2xl p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Ainda tem{' '}
                  <span className="text-gradient-atlas">dúvidas</span>?
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                  A nossa equipa está pronta para ajudar. Entre em contacto
                  connosco e responderemos o mais brevemente possível.
                </p>
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-neon-purple text-white font-semibold text-sm hover:bg-neon-purple/90 transition-all hover:shadow-lg hover:shadow-neon-purple/25"
                >
                  Contactar-nos
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
