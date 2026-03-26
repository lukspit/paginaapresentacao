"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  CalendarCheck,
  UserCheck,
  Plug,
  Settings,
  BellRing,
  Clock,
  Check,
  Smartphone,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5549999670836?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20do%20Nexus%20e%20gostaria%20de%20agendar%20uma%20demonstra%C3%A7%C3%A3o.";

// ─── Hook de animação no scroll ─────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── Componente de seção animada ────────────────────────────────
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Mockup WhatsApp ────────────────────────────────────────────
function WhatsAppMockup() {
  const { ref, visible } = useInView(0.2);

  type MessagePart = string | { bold: string };
  type Message = {
    from: "patient" | "ai";
    parts: MessagePart[];
    time: string;
  };

  const messages: Message[] = [
    {
      from: "patient",
      parts: ["oi, boa noite"],
      time: "21:32",
    },
    {
      from: "ai",
      parts: ["Boa noite! Tudo bem? Aqui é a Ana, da Clínica Dra. Marina. Como posso te ajudar? 👋🏻"],
      time: "21:32",
    },
    {
      from: "patient",
      parts: ["tô com uma dor nas costas já faz uns dias e queria ver se a dra atende isso"],
      time: "21:33",
    },
    {
      from: "ai",
      parts: ["Entendi, que chato isso. Dor nas costas prolongada realmente precisa de atenção."],
      time: "21:33",
    },
    {
      from: "ai",
      parts: ["A Dra. Marina é ortopedista e atende sim esse tipo de caso. A consulta particular custa R$ 350."],
      time: "21:33",
    },
    {
      from: "patient",
      parts: ["tá bom, quero marcar. tem pra essa semana?"],
      time: "21:34",
    },
    {
      from: "ai",
      parts: ["Deixa eu ver aqui pra você..."],
      time: "21:34",
    },
    {
      from: "ai",
      parts: ["Tem quinta-feira às 14h ou sexta às 9h30. Qual fica melhor pra você?"],
      time: "21:34",
    },
    {
      from: "patient",
      parts: ["quinta 14h"],
      time: "21:35",
    },
    {
      from: "ai",
      parts: ["Perfeito! Pra confirmar, preciso de algumas informações rápidas:\n\nQual o seu ", { bold: "nome completo" }, "?"],
      time: "21:35",
    },
    {
      from: "patient",
      parts: ["Ricardo Almeida"],
      time: "21:35",
    },
    {
      from: "ai",
      parts: ["Pronto, Ricardo! Sua consulta tá confirmada ✅\n\n", { bold: "Dra. Marina Oliveira" }, "\nQuinta, 27/03 às 14h\nRua das Flores, 240 - sala 12\n\nVocê vai receber um lembrete amanhã e 2h antes da consulta. Qualquer coisa é só chamar aqui 💙"],
      time: "21:35",
    },
  ];

  return (
    <div ref={ref} className="w-full max-w-[360px] mx-auto lg:max-w-[380px]">
      <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
        {/* Header WhatsApp */}
        <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
            <Image
              src="/logos/nexus_logo_symbol.png"
              alt="Nexus"
              width={20}
              height={20}
              className="rounded-full"
            />
          </div>
          <div>
            <p className="text-sm font-semibold !text-white">
              Clínica Dra. Marina
            </p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <p className="text-xs !text-green-200">online</p>
            </div>
          </div>
        </div>

        {/* Chat com scroll */}
        <div className="bg-[#ECE5DD] px-3 py-3 h-[320px] overflow-y-auto space-y-1.5 scroll-smooth">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.from === "patient" ? "justify-end" : "justify-start"}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(8px)",
                transition: `opacity 0.4s ease-out ${0.2 + i * 0.25}s, transform 0.4s ease-out ${0.2 + i * 0.25}s`,
              }}
            >
              <div
                className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[13px] leading-relaxed ${
                  msg.from === "patient"
                    ? "bg-[#DCF8C6]"
                    : "bg-white"
                }`}
              >
                <p className="!text-gray-900 whitespace-pre-line">
                  {msg.parts.map((part, j) =>
                    typeof part === "string" ? (
                      <span key={j}>{part}</span>
                    ) : (
                      <strong key={j} className="font-bold">{part.bold}</strong>
                    )
                  )}
                </p>
                <p className="text-[10px] !text-gray-500 text-right mt-0.5">
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PÁGINA PRINCIPAL ───────────────────────────────────────────
export default function Home() {
  return (
    <>
      {/* ── NAVBAR ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <Image
            src="/logos/nexus_logo_equalized.png"
            alt="Nexus Clínicas"
            width={110}
            height={32}
            className="h-7 w-auto"
            priority
          />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111827] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1f2937] transition-colors"
          >
            Solicitar demo
          </a>
        </div>
      </nav>

      <main>
        {/* ── HERO ───────────────────────────────────────────── */}
        <section className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 px-5">
          <div className="absolute inset-0 dot-grid opacity-40" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />

          <div className="relative max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:grid lg:grid-cols-[1fr_420px] lg:gap-12 xl:gap-20 lg:items-center">
              {/* Copy */}
              <div className="mb-10 lg:mb-0">
                <h1
                  className="text-[1.75rem] sm:text-3xl lg:text-[2.5rem] xl:text-[2.75rem] font-extrabold leading-[1.15] tracking-tight mb-5"
                  style={{
                    animation: "fade-in-up 0.6s ease-out forwards",
                  }}
                >
                  Quantas consultas a sua clínica{" "}
                  <span className="text-[#4A90E2]">perdeu esta semana</span>{" "}
                  porque ninguém respondeu a tempo?
                </h1>

                <p
                  className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl"
                  style={{
                    animation: "fade-in-up 0.6s ease-out 0.15s forwards",
                    opacity: 0,
                  }}
                >
                  A maioria das clínicas perde pacientes no WhatsApp por um
                  motivo simples: demora. O Nexus resolve isso com atendimento
                  automático e inteligente. 24 horas por dia, sem depender de
                  secretária.
                </p>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#4A90E2] text-white px-6 py-3.5 rounded-xl font-semibold text-base hover:bg-[#3a80d2] transition-colors shadow-lg shadow-[#4A90E2]/20"
                  style={{
                    animation: "fade-in-up 0.6s ease-out 0.3s forwards",
                    opacity: 0,
                  }}
                >
                  Quero ver funcionando
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Mockup */}
              <div
                style={{
                  animation: "fade-in-up 0.6s ease-out 0.45s forwards",
                  opacity: 0,
                }}
              >
                <WhatsAppMockup />
              </div>
            </div>
          </div>
        </section>

        {/* ── O QUE É ────────────────────────────────────────── */}
        <section className="py-16 lg:py-24 px-5">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
                Sobre o Nexus
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-6">
                Uma recepcionista que{" "}
                <span className="text-[#4A90E2]">nunca dorme</span>, nunca
                esquece e nunca perde a paciência.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
                O Nexus é uma inteligência artificial que atende os pacientes da
                sua clínica pelo WhatsApp. Ela responde dúvidas, apresenta seus
                serviços, agenda consultas direto no Google Calendar, confirma
                presença e faz follow-up com quem não respondeu.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10">
                Não é uma agência. Não é um chatbot genérico. É um sistema feito
                para clínicas, que funciona no piloto automático e que você
                configura em minutos.
              </p>
            </AnimatedSection>

            {/* 3 pilares */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  icon: MessageCircle,
                  title: "Responde",
                  desc: "Atendimento instantâneo 24h no WhatsApp",
                },
                {
                  icon: CalendarCheck,
                  title: "Agenda",
                  desc: "Consultas marcadas direto no Google Calendar",
                },
                {
                  icon: UserCheck,
                  title: "Recupera",
                  desc: "Follow-up automático de quem não respondeu",
                },
              ].map((item, i) => (
                <AnimatedSection key={item.title} delay={0.15 + i * 0.1}>
                  <div className="border border-border rounded-xl p-5">
                    <item.icon className="w-5 h-5 text-[#4A90E2] mb-3" />
                    <p className="font-semibold text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ── COMO FUNCIONA ──────────────────────────────────── */}
        <section className="py-16 lg:py-24 px-5 bg-muted">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-10">
                Três passos. Vinte minutos.
                <br />
                <span className="text-[#4A90E2]">Funcionando.</span>
              </h2>
            </AnimatedSection>

            <div className="space-y-8">
              {[
                {
                  step: 1,
                  icon: Plug,
                  title: "Conecte seu WhatsApp e sua agenda",
                  desc: "Integre o WhatsApp da clínica e seu Google Calendar. O processo leva menos de 20 minutos e não precisa de nenhum conhecimento técnico.",
                },
                {
                  step: 2,
                  icon: Settings,
                  title: "Configure o perfil da sua clínica",
                  desc: "Informe seus serviços, horários, valores e regras de agendamento. A IA aprende o contexto da sua clínica para atender de forma personalizada.",
                },
                {
                  step: 3,
                  icon: Smartphone,
                  title: "A IA começa a atender",
                  desc: "Pacientes que mandarem mensagem no WhatsApp recebem atendimento imediato. Consultas são agendadas automaticamente. Você acompanha tudo pelo painel.",
                },
              ].map((item, i) => (
                <AnimatedSection key={item.step} delay={i * 0.12}>
                  <div className="flex gap-5">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-[#4A90E2] text-white flex items-center justify-center font-bold text-sm">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <item.icon className="w-4 h-4 text-muted-foreground" />
                        <h3 className="font-semibold text-base">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFÍCIOS ─────────────────────────────────────── */}
        <section className="py-16 lg:py-24 px-5">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-10">
                O que muda na{" "}
                <span className="text-[#4A90E2]">sua clínica</span>
              </h2>
            </AnimatedSection>

            {/* Bento grid — mobile stack, desktop grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card destaque */}
              <AnimatedSection className="md:col-span-2" delay={0.05}>
                <div className="bg-muted rounded-2xl p-6 sm:p-8 border border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-[#4A90E2]" />
                    <h3 className="font-bold text-lg">
                      Atendimento em segundos, não em horas
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Seu paciente manda mensagem às 22h de uma terça-feira. Em
                    vez de esperar até amanhã, ele recebe resposta na hora, tira
                    dúvidas e agenda a consulta. Quando sua secretária chega de
                    manhã, a agenda já está preenchida.
                  </p>
                </div>
              </AnimatedSection>

              {/* Confirmações + lembretes */}
              <AnimatedSection delay={0.15}>
                <div className="bg-white rounded-2xl p-6 border border-border h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <BellRing className="w-5 h-5 text-[#4A90E2]" />
                    <h3 className="font-bold">
                      Menos faltas, mais previsibilidade
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    O Nexus envia confirmação automática 24 horas e 2 horas
                    antes de cada consulta. O paciente confirma ou reagenda
                    direto pelo WhatsApp. Menos buracos na agenda, menos
                    faturamento perdido.
                  </p>
                </div>
              </AnimatedSection>

              {/* Agenda sem buracos */}
              <AnimatedSection delay={0.2}>
                <div className="bg-white rounded-2xl p-6 border border-border h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <CalendarCheck className="w-5 h-5 text-[#4A90E2]" />
                    <h3 className="font-bold">Agenda sem buracos</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    A IA faz follow-up automático com pacientes que não
                    confirmaram ou que mostraram interesse mas não marcaram.
                    Menos horários vazios, mais previsibilidade de faturamento.
                  </p>
                </div>
              </AnimatedSection>

              {/* Sem agência */}
              <AnimatedSection delay={0.25}>
                <div className="bg-white rounded-2xl p-6 border border-border h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <Check className="w-5 h-5 text-[#6DA08D]" />
                    <h3 className="font-bold">
                      Sem depender de agência ou terceiros
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    O Nexus é um produto. Você configura, funciona. Sem contrato
                    com agência, sem depender de freelancer, sem mensalidade de
                    gestão. O controle é seu.
                  </p>
                </div>
              </AnimatedSection>

              {/* Integração simples */}
              <AnimatedSection delay={0.3}>
                <div className="bg-white rounded-2xl p-6 border border-border h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <Plug className="w-5 h-5 text-[#6DA08D]" />
                    <h3 className="font-bold">
                      Funciona com o que você já usa
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    WhatsApp Business + Google Calendar. Sem trocar de sistema,
                    sem instalar nada no computador.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ── PREÇO ──────────────────────────────────────────── */}
        <section className="py-16 lg:py-24 px-5 bg-muted">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-2">
                Investimento{" "}
                <span className="text-[#4A90E2]">transparente</span>
              </h2>
              <p className="text-muted-foreground mb-10">
                Sem surpresas, sem taxa de adesão. Cancele quando quiser.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* Plano Base */}
              <AnimatedSection delay={0.1}>
                <div className="bg-white rounded-2xl p-6 border border-border h-full flex flex-col">
                  <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-1">
                    Plano Base
                  </p>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold">R$ 497</span>
                    <span className="text-muted-foreground text-sm">/mês</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-5">
                    Ideal para consultórios com 1 profissional
                  </p>
                  <ul className="space-y-2.5 text-sm flex-1">
                    {[
                      "Atendimento IA 24h no WhatsApp",
                      "1 agenda (Google Calendar)",
                      "Até 200 atendimentos/mês",
                      "Suporte por e-mail",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#6DA08D] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>

              {/* Plano Pro */}
              <AnimatedSection delay={0.15}>
                <div className="bg-white rounded-2xl p-6 border-2 border-[#4A90E2] h-full flex flex-col relative">
                  <span className="absolute -top-3 left-5 bg-[#4A90E2] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Mais escolhido
                  </span>
                  <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-1">
                    Plano Pro
                  </p>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold">R$ 697</span>
                    <span className="text-muted-foreground text-sm">/mês</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-5">
                    Ideal para clínicas com 2-3 profissionais
                  </p>
                  <ul className="space-y-2.5 text-sm flex-1">
                    {[
                      "Tudo do Plano Base",
                      "Até 3 agendas",
                      "Até 1.500 atendimentos/mês",
                      "Confirmação automática de consultas",
                      "Follow-up automático de pacientes",
                      "Lembretes de consulta (24h e 2h antes)",
                      "Painel analítico",
                      "Suporte prioritário via WhatsApp",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#4A90E2] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            </div>

            {/* Enterprise */}
            <AnimatedSection delay={0.2}>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Para clínicas maiores ou redes:{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4A90E2] font-medium hover:underline"
                >
                  fale conosco sobre o plano Enterprise
                </a>
                . Agendas ilimitadas, alto volume e suporte dedicado.
              </p>
            </AnimatedSection>

            {/* Garantia */}
            <AnimatedSection delay={0.25}>
              <div className="text-center border-t border-border pt-6">
                <p className="text-sm text-muted-foreground">
                  Todos os planos incluem{" "}
                  <span className="font-semibold text-foreground">
                    7 dias de garantia
                  </span>
                  . Se não fizer sentido para a sua clínica, devolvemos o valor
                  integral.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── CTA FINAL ──────────────────────────────────────── */}
        <section className="py-20 lg:py-28 px-5 bg-[#0A0F1E] noise-bg relative">
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-bold !text-white leading-tight mb-4">
                Quer ver o Nexus{" "}
                <span className="text-[#4A90E2]">funcionando na prática</span>?
              </h2>
              <p className="!text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto">
                Agende uma demonstração sem compromisso. Em 15 minutos,
                mostramos como o Nexus funciona com o WhatsApp e a agenda da sua
                clínica.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#4A90E2] text-white px-7 py-4 rounded-xl font-semibold text-base hover:bg-[#3a80d2] transition-colors shadow-lg shadow-[#4A90E2]/25"
              >
                Agendar demonstração
                <ArrowRight className="w-4 h-4" />
              </a>

              <p className="!text-gray-500 text-sm mt-5">
                Ou mande uma mensagem no tempo que for melhor para você.
              </p>
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="py-8 px-5 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Image
            src="/logos/nexus_logo_equalized.png"
            alt="Nexus"
            width={90}
            height={26}
            className="h-6 w-auto opacity-60"
          />
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Powered by lucaspit.ai</span>
            <span className="hidden sm:inline">·</span>
            <span>2026</span>
          </div>
        </div>
      </footer>
    </>
  );
}
