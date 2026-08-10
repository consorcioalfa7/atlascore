"use client";

import React from "react";

const messages = [
  "⚡ Workflows N8N prontos a deploy",
  "🚀 Automação inteligente para o teu negócio",
  "🛡️ Compra 100% segura — Pagamento encriptado",
  "💬 Suporte 24/7 via AI Chat",
  "🔄 Atualizações e melhorias contínuas",
];

function HighlightWords({ text }: { text: string }) {
  const parts = text.split(" — ");
  return (
    <>
      {parts.map((part, i) => {
        if (i === 0) return <span key={i}>{part}</span>;
        return (
          <span key={i}>
            {" — "}
            <span className="text-zinc-200">{part}</span>
          </span>
        );
      })}
    </>
  );
}

export default function PromoBanner() {
  const content = [...messages, ...messages, ...messages];

  return (
    <div className="fixed inset-x-0 top-16 z-40 h-8 flex items-center overflow-hidden bg-black/40 backdrop-blur-md border-b border-white/[0.04]">
      {/* Gradient accent overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-pink-900/10 pointer-events-none" />

      {/* Scrolling content */}
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {content.map((msg, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-4 text-xs text-zinc-400 select-none"
          >
            <HighlightWords text={msg} />
            <span className="text-zinc-700">•</span>
          </span>
        ))}
      </div>

      {/* Bottom separator gradient line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* Edge fade masks */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/60 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/60 to-transparent pointer-events-none z-10" />
    </div>
  );
}
