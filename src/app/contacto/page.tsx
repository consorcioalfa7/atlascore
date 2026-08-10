"use client";

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, Mail, Clock, FileText, Hash, Instagram, Youtube, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import Header from '@/components/store/Header';
import Footer from '@/components/store/Footer';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'geral@atlascore.pt',
    href: 'mailto:geral@atlascore.pt',
  },
  {
    icon: Hash,
    label: 'NIF',
    value: '219458090',
  },
  {
    icon: FileText,
    label: 'IVA Intracomunitário',
    value: 'PT219458090',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Segunda a Sexta: 9h00 – 18h00',
  },
];

const socialLinks = [
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://instagram.com/atlascore.pt',
    color: 'hover:text-pink-400',
  },
  {
    name: 'Twitter / X',
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: 'https://x.com/atlascore_pt',
    color: 'hover:text-foreground',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    href: 'https://youtube.com/@atlascore',
    color: 'hover:text-red-400',
  },
  {
    name: 'Discord',
    icon: MessageCircle,
    href: 'https://discord.gg/atlascore',
    color: 'hover:text-indigo-400',
  },
];

export default function ContactoPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      toast.error('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Por favor, introduza um email válido.');
      return;
    }

    setIsSubmitting(true);

    // Simulated submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Mensagem enviada com sucesso!', {
      description: 'Responderemos o mais brevemente possível.',
    });

    form.reset();
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] overflow-x-hidden">
      <Header />

      <div className="h-16" />

      <main className="flex-1">
        <section className="relative py-20 px-4">
          {/* Background gradient orbs */}
          <div className="pointer-events-none absolute top-20 right-0 w-96 h-96 bg-neon-magenta/10 rounded-full blur-[120px]" />
          <div className="pointer-events-none absolute bottom-20 left-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px]" />

          <div className="relative mx-auto max-w-5xl">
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
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                Entre em{' '}
                <span className="text-gradient-atlas">Contacto</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Tem alguma questão, sugestão ou precisa de suporte? Envie-nos uma
                mensagem e responderemos o mais brevemente possível.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Left Column - Contact Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Info Cards */}
                <div className="glass rounded-2xl p-6 space-y-6">
                  <h2 className="text-lg font-semibold text-foreground">
                    Informações de Contacto
                  </h2>

                  <div className="space-y-5">
                    {contactInfo.map((info) => {
                      const Icon = info.icon;
                      const content = (
                        <div className="flex items-start gap-4 group">
                          <div className="flex items-center justify-center size-10 rounded-xl bg-white/5 shrink-0 group-hover:bg-neon-purple/10 transition-colors">
                            <Icon className="size-4 text-muted-foreground group-hover:text-neon-purple transition-colors" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-muted-foreground mb-1">
                              {info.label}
                            </p>
                            <p className="text-sm font-medium text-foreground break-all">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      );

                      if (info.href) {
                        return (
                          <a
                            key={info.label}
                            href={info.href}
                            className="block"
                          >
                            {content}
                          </a>
                        );
                      }

                      return <div key={info.label}>{content}</div>;
                    })}
                  </div>
                </div>

                {/* Social Links */}
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">
                    Redes Sociais
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/5 p-3 text-muted-foreground transition-all hover:bg-white/[0.06] hover:border-white/10 ${social.color}`}
                        >
                          <Icon className="size-5" />
                          <span className="text-sm font-medium">{social.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column - Contact Form */}
              <div className="lg:col-span-3">
                <form
                  onSubmit={handleSubmit}
                  className="glass rounded-2xl p-6 sm:p-8 space-y-6"
                >
                  <h2 className="text-lg font-semibold text-foreground">
                    Enviar Mensagem
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Nome <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="O seu nome"
                        required
                        className="bg-white/[0.03] border-white/10 focus:border-neon-purple/50"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="o-seu@email.com"
                        required
                        className="bg-white/[0.03] border-white/10 focus:border-neon-purple/50"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="Assunto da mensagem (opcional)"
                      className="bg-white/[0.03] border-white/10 focus:border-neon-purple/50"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">
                      Mensagem <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Escreva a sua mensagem aqui..."
                      required
                      rows={6}
                      className="bg-white/[0.03] border-white/10 focus:border-neon-purple/50 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 bg-neon-purple hover:bg-neon-purple/90 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-neon-purple/25 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        A enviar...
                      </span>
                    ) : (
                      'Enviar Mensagem'
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
