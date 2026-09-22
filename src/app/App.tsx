import { useState, useEffect, useLayoutEffect, useRef, CSSProperties } from "react"
import { motion } from "motion/react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import {
  LayoutDashboard, Users, Calendar, ImageIcon, MessageSquare, Settings,
  TrendingUp, Clock, CheckCircle2, Package,
  Zap, ArrowRight, Menu, X, FileText, Bell,
  Layers, Filter, BarChart3, Inbox, WalletCards, DollarSign, Search, Plus,
  ChevronDown, HeartHandshake,
} from "lucide-react"
import marklyIcon from "../assets/icon-markly.png"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/ui/accordion"
import AuthPage from "./pages/AuthPage"
import DevDashboard from "./pages/DevDashboard"
import { T } from "./theme"

/** Landing surfaces — same brand family as theme.css, used for DARK/LIGHT/SOFT rhythm. */
const Brand = {
  950: "#0B3D2E",
  800: "#145C46",
  700: "#1E7A5D",
  500: "#2E9D74",
  400: "#61B795",
  200: "#A7D6C0",
  50: "#EAF6F0",
  bg: "#F7FAF8",
  surface: "#FFFFFF",
  surface2: "#F1F7F4",
  border: "#DFE9E4",
  text: "#17211D",
  muted: "#53625B",
  faint: "#87948E",
  onDark: "#FFFFFF",
  onDarkMuted: "rgba(255,255,255,0.88)",
  onDarkFaint: "rgba(255,255,255,0.72)",
  onDarkBorder: "rgba(255,255,255,0.18)",
  onDarkCard: "rgba(255,255,255,0.08)",
  onDarkCardElev: "rgba(255,255,255,0.12)",
} as const

gsap.registerPlugin(SplitText)

function useFadeIn(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, visible }
}

function fs(visible: boolean, delay = 0): CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0px)" : "translateY(16px)",
    transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
  }
}

function BrandMark({ size = 24 }: { size?: number }) {
  return (
    <img
      src={marklyIcon}
      alt=""
      className="inline-flex shrink-0 object-contain"
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  )
}

function LaptopMockup() {
  const navItems = [
    { Icon: LayoutDashboard, label: "Visão geral", active: true, badge: null as string | null },
    { Icon: FileText, label: "Orçamentos", active: false, badge: "12" },
    { Icon: Users, label: "Clientes", active: false, badge: null },
    { Icon: Calendar, label: "Agenda", active: false, badge: "Hoje" },
    { Icon: ImageIcon, label: "Portfólio", active: false, badge: null },
    { Icon: MessageSquare, label: "Mensagens", active: false, badge: "3" },
    { Icon: DollarSign, label: "Financeiro", active: false, badge: null },
    { Icon: HeartHandshake, label: "Anamnese", active: false, badge: null },
  ] as const

  const stats = [
    { label: "Orçamentos abertos", value: "42", hint: "12 sem resposta", Icon: FileText },
    { label: "Atendimentos hoje", value: "3", hint: "Próxima às 10:00", Icon: Calendar },
    { label: "Sinais pendentes", value: "R$ 1.240", hint: "4 aguardando", Icon: WalletCards },
    { label: "Faturamento estimado", value: "R$ 8.450", hint: "mês atual", Icon: TrendingUp },
  ] as const

  const pipeline = [
    { label: "Novo", value: "R$ 2.400", count: "8" },
    { label: "Em análise", value: "R$ 5.800", count: "12" },
    { label: "Sinal pendente", value: "R$ 1.240", count: "4" },
    { label: "Agendado", value: "R$ 8.450", count: "18" },
  ]

  const attention = [
    { name: "Mariana Alves", description: "Orçamento enviado há 2 dias", badge: "Follow-up" },
    { name: "Lucas Rocha", description: "Sinal pendente", badge: "Pagamento" },
    { name: "Júlia Martins", description: "Atendimento hoje às 10:00", badge: "Hoje" },
  ]

  const schedule = [
    { time: "10:00", title: "Corte + barba", client: "Júlia Martins", status: "Sinal pago", alert: false },
    { time: "13:30", title: "Limpeza de pele", client: "Marina Alves", status: "Confirmado", alert: false },
    { time: "16:00", title: "Alongamento em gel", client: "Rafael Nunes", status: "Ficha pendente", alert: true },
  ]

  return (
    <div className="relative w-full max-w-[1320px] mx-auto select-none">
      <div
        className="relative z-10 overflow-hidden border rounded-[14px]"
        style={{
          borderColor: Brand.border,
          background: Brand.surface,
          boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 18px 40px rgba(15,23,42,0.08)",
        }}
      >
        <a
          href="#/painel"
          className="group absolute right-0 z-40 hidden items-center gap-2 md:flex"
          style={{ bottom: "100%", marginBottom: "0.75rem", color: Brand.onDarkMuted, fontSize: 14, fontWeight: 500 }}
        >
          <span className="font-semibold" style={{ color: Brand.onDark }}>Novo</span>
          Veja o painel
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </a>
        <div className="overflow-hidden rounded-[10px]">
          <div
            className="flex items-center gap-3 px-4 py-3 border-b"
            style={{ borderColor: Brand.border, background: Brand.surface }}
          >
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(239,68,68,0.5)" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(234,179,8,0.5)" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(34,197,94,0.5)" }} />
            </div>
            <div
              className="flex-1 max-w-[200px] mx-auto rounded-md px-3 py-1 text-[10px] font-mono text-center"
              style={{ background: Brand.surface2, color: "#87948E" }}
            >
              app.markly.com.br
            </div>
            <Bell size={11} style={{ color: "#DFE9E4" }} />
          </div>

          <div className="flex" style={{ height: "min(52vw, 580px)", minHeight: 400 }}>
            <div
              className="hidden w-[200px] flex-shrink-0 flex-col border-r p-3 sm:flex"
              style={{ background: Brand.surface2, borderColor: T.border }}
            >
              <div className="mb-2 flex items-center gap-2 px-2 py-2 text-[13px] font-semibold" style={{ color: T.text, fontFamily: "'Syne', sans-serif" }}>
                <BrandMark size={22} />
                Markly
              </div>

              <div
                className="mb-3 flex items-center gap-2 rounded-[12px] border px-2 py-2"
                style={{ background: Brand.surface2, borderColor: T.border }}
              >
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-[9px] border text-[11px] font-semibold"
                  style={{ background: Brand[50], borderColor: Brand.border, color: T.accent }}
                >
                  I
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold" style={{ color: T.text }}>Ateliê Norte</span>
                  <span className="block text-[9px]" style={{ color: T.faint }}>Negócio ativo</span>
                </span>
                <ChevronDown size={12} style={{ color: T.faint }} />
              </div>

              <p className="mb-1 px-2 text-[9px] uppercase tracking-[0.16em]" style={{ color: Brand.faint }}>
                Workspace
              </p>
              <div className="flex flex-col gap-0.5">
                {navItems.map(({ Icon, label, active, badge }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-[10px] px-2 py-1.5 text-[11px]"
                    style={{
                      background: active ? "#EAF6F0" : "transparent",
                      color: active ? T.text : "#53625B",
                    }}
                  >
                    <Icon size={13} />
                    <span className="flex-1 truncate">{label}</span>
                    {badge && (
                      <span className="text-[9px]" style={{ color: "#87948E" }}>{badge}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-auto border-t pt-2" style={{ borderColor: T.border }}>
                <div className="flex items-center gap-2 rounded-[10px] px-2 py-1.5 text-[11px]" style={{ color: Brand.faint }}>
                  <Settings size={13} />
                  <span>Configurações</span>
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden" style={{ background: T.bg }}>
              <div
                className="flex h-11 shrink-0 items-center justify-between border-b px-4"
                style={{ background: Brand.surface, borderColor: T.border }}
              >
                <div className="min-w-0">
                  <p className="text-[9px] uppercase tracking-[0.16em]" style={{ color: T.faint }}>Painel interno</p>
                  <p className="truncate text-[12px] font-semibold" style={{ color: T.text }}>Olá, seu nome</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="hidden rounded-full border px-2 py-0.5 text-[9px] md:inline-flex" style={{ borderColor: T.border, color: T.muted }}>Owner</span>
                  <Bell size={12} style={{ color: T.muted }} />
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-hidden p-3 md:p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div
                      className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] font-semibold"
                      style={{ background: Brand[50], borderColor: T.border, color: T.accent }}
                    >
                      <span className="h-1 w-1 rounded-full" style={{ background: T.accent }} />
                      Operação ativa
                    </div>
                    <h2 className="text-[18px] font-semibold leading-tight md:text-[22px]" style={{ color: T.text, fontFamily: "'Syne', sans-serif" }}>
                      Visão geral
                    </h2>
                    <p className="mt-0.5 text-[11px]" style={{ color: T.muted }}>Ateliê Norte · Hoje</p>
                    <p className="mt-0.5 hidden text-[10px] sm:block" style={{ color: T.faint }}>
                      3 atendimentos hoje · 12 orçamentos abertos · R$ 1.240 em sinais pendentes
                    </p>
                  </div>
                  <div className="hidden shrink-0 gap-1.5 sm:flex">
                    <span
                      className="inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-1.5 text-[10px]"
                      style={{ borderColor: T.border, color: T.muted }}
                    >
                      <Search size={11} /> Buscar
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-[10px] px-2.5 py-1.5 text-[10px] font-semibold"
                      style={{ background: T.text, color: T.bg }}
                    >
                      <Plus size={11} /> Novo
                    </span>
                  </div>
                </div>

                <div className="mb-2.5 grid grid-cols-2 gap-2 xl:grid-cols-4">
                  {stats.map(({ label, value, hint, Icon }, index) => (
                    <div
                      key={label}
                      className="rounded-[14px] border p-2.5"
                      style={{ background: T.card, borderColor: T.border }}
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="truncate text-[9px]" style={{ color: T.muted }}>{label}</span>
                        <span
                          className="flex size-6 shrink-0 items-center justify-center rounded-[8px] border"
                          style={{ background: Brand.surface2, borderColor: T.border }}
                        >
                          <Icon size={11} style={{ color: index % 2 === 0 ? T.accent : "#8DCEC0" }} />
                        </span>
                      </div>
                      <div className="text-[15px] font-semibold tracking-tight" style={{ color: T.text }}>{value}</div>
                      <div className="mt-0.5 truncate text-[9px]" style={{ color: T.faint }}>{hint}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-2.5 rounded-[14px] border p-2.5" style={{ background: T.card, borderColor: T.border }}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold" style={{ color: T.text }}>Pipeline de orçamentos</span>
                    <span className="text-[9px]" style={{ color: T.faint }}>Valores estimados</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 xl:grid-cols-4">
                    {pipeline.map((stage) => (
                      <div
                        key={stage.label}
                        className="rounded-[10px] border px-2 py-2"
                        style={{ background: T.bgSec, borderColor: T.border }}
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-1">
                          <span className="truncate text-[9px] font-semibold" style={{ color: T.text }}>{stage.label}</span>
                          <span
                            className="rounded-full border px-1.5 py-0.5 text-[8px]"
                            style={{ borderColor: T.border, color: T.faint }}
                          >
                            {stage.count}
                          </span>
                        </div>
                        <div className="text-[12px] font-semibold" style={{ color: T.text }}>{stage.value}</div>
                        <div className="text-[8px]" style={{ color: T.faint }}>{stage.count} oportunidades</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid min-h-0 gap-2.5 xl:grid-cols-[1.2fr_0.8fr]">
                  <div className="min-w-0 rounded-[14px] border p-2.5" style={{ background: T.card, borderColor: T.border }}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-semibold" style={{ color: T.text }}>Precisa de atenção</span>
                      <span className="text-[9px]" style={{ color: T.faint }}>Prioridade de hoje</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {attention.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-2 rounded-[10px] border px-2 py-1.5"
                          style={{ background: Brand.surface2, borderColor: T.border }}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[10px] font-semibold" style={{ color: T.text }}>{item.name}</p>
                            <p className="truncate text-[9px]" style={{ color: T.faint }}>{item.description}</p>
                          </div>
                          <span
                            className="shrink-0 rounded-full border px-1.5 py-0.5 text-[8px] font-semibold"
                            style={{ borderColor: T.border, color: T.muted }}
                          >
                            {item.badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 rounded-[14px] border p-2.5" style={{ background: T.card, borderColor: T.border }}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-semibold" style={{ color: T.text }}>Agenda de hoje</span>
                      <span className="text-[9px]" style={{ color: T.faint }}>3 atendimentos</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {schedule.map((event) => (
                        <div
                          key={event.time}
                          className="flex items-center gap-2 rounded-[10px] border px-2 py-1.5"
                          style={{ background: T.bgSec, borderColor: T.border }}
                        >
                          <div
                            className="flex h-7 w-10 shrink-0 items-center justify-center rounded-[8px] text-[9px] font-semibold"
                            style={{ background: Brand.surface2, color: T.accent }}
                          >
                            {event.time}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[10px] font-semibold" style={{ color: T.text }}>{event.title}</p>
                            <p className="truncate text-[9px]" style={{ color: T.faint }}>{event.client}</p>
                          </div>
                          <span
                            className="hidden shrink-0 rounded-full border px-1.5 py-0.5 text-[8px] font-semibold md:inline-flex"
                            style={{
                              background: event.alert ? "rgba(216,208,191,0.10)" : "rgba(47,127,104,0.12)",
                              borderColor: event.alert ? "rgba(216,208,191,0.28)" : "rgba(47,127,104,0.30)",
                              color: T.accent,
                            }}
                          >
                            {event.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Boolean único ao cruzar o limiar — sem guardar scrollY.
  useEffect(() => {
    const THRESHOLD = 64
    const onScroll = () => {
      const next = window.scrollY > THRESHOLD
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Fecha o menu ao entrar no breakpoint desktop (mesmo lg da nav).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const onChange = () => {
      if (mq.matches) setOpen(false)
    }
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  const links = [
    { label: "Produto", href: "#produto" },
    { label: "Recursos", href: "#recursos" },
    { label: "Clientes", href: "#clientes" },
    { label: "Preços", href: "#precos" },
    { label: "FAQ", href: "#faq" },
  ]

  return (
    <header
      data-landing-header
      className="landing-nav-shell fixed left-1/2 z-50 w-[calc(100%-24px)] max-w-[1160px] md:w-[calc(100%-32px)]"
    >
      <div className="landing-nav-pill" data-scrolled={scrolled ? "true" : "false"}>
        <a href="#" className="flex shrink-0 items-center gap-2.5 pl-1" style={{ color: Brand[950] }}>
          <BrandMark size={36} />
          <span className="font-display text-[20px] font-bold tracking-[-0.04em]">Markly</span>
        </a>

        <nav className="hidden min-w-0 flex-1 items-center justify-center lg:flex" aria-label="Seções">
          {links.map(({ label, href }) => (
            <a key={label} href={href} className="landing-nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-1 lg:flex">
          <a href="#/login" className="landing-nav-link">Entrar</a>
          <a href="#/cadastro" className="landing-nav-cta">Começar grátis</a>
        </div>

        <button
          type="button"
          className="landing-nav-menu-btn ml-auto lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="landing-nav-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div id="landing-nav-menu" className="landing-nav-menu lg:hidden" role="dialog" aria-label="Menu">
          <nav className="flex flex-col gap-0.5" aria-label="Seções">
            {links.map(({ label, href }) => (
              <a key={label} href={href} className="landing-nav-menu-link" onClick={() => setOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="mt-2 flex flex-col gap-1 border-t pt-2" style={{ borderColor: Brand.border }}>
            <a href="#/login" className="landing-nav-menu-link" onClick={() => setOpen(false)}>Entrar</a>
            <a href="#/cadastro" className="landing-nav-cta landing-nav-cta-block" onClick={() => setOpen(false)}>Começar grátis</a>
          </div>
        </div>
      )}
    </header>
  )
}

function HeroHeadline() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const title = root.querySelector("[data-hero-title]")
    const sub = root.querySelector("[data-hero-sub]")
    const actions = root.querySelector("[data-hero-actions]")
    const trial = root.querySelector("[data-hero-trial]")
    if (!title || !sub) return

    // Conteúdo já visível no HTML — se motion for reduzida ou falhar, nada some.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let splitTitle: SplitText | null = null
    let splitSub: SplitText | null = null
    let tl: gsap.core.Timeline | null = null

    try {
      splitTitle = new SplitText(title, { type: "words,chars" })
      splitSub = new SplitText(sub, { type: "lines" })
      const gradChars = splitTitle.chars.filter((c) => (c as HTMLElement).closest("[data-grad]"))
      gsap.set(gradChars, {
        backgroundImage: `linear-gradient(92deg, ${Brand[200]} 0%, ${Brand.onDark} 55%, ${Brand[400]} 100%)`,
        webkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      })

      tl = gsap.timeline({ delay: 0.15 })
      tl.from(splitTitle.chars, {
        opacity: 0,
        y: 16,
        duration: 0.55,
        ease: "power2.out",
        stagger: { each: 0.012, from: "start" },
      }).from(
        splitSub.lines,
        { opacity: 0, y: 10, duration: 0.45, ease: "power2.out", stagger: 0.06 },
        "-=0.3",
      ).from(
        [actions, trial].filter(Boolean),
        { opacity: 0, y: 8, duration: 0.4, ease: "power2.out", stagger: 0.06 },
        "-=0.2",
      )
    } catch {
      // SplitText/GSAP indisponível — texto permanece visível
    }

    return () => {
      tl?.kill()
      splitTitle?.revert()
      splitSub?.revert()
    }
  }, [])

  return (
    <div ref={rootRef} className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center px-2 text-center">
      <h1
        data-hero-title
        className="text-[40px] font-semibold leading-[1.08] tracking-tight md:text-[56px] lg:text-[64px]"
        style={{ color: Brand.onDark, fontFamily: "Poppins, sans-serif" }}
      >
        Do primeiro contato.{" "}
        <span
          data-grad
          style={{
            background: `linear-gradient(92deg, ${Brand[200]} 0%, ${Brand.onDark} 55%, ${Brand[400]} 100%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Ao atendimento concluído.
        </span>
      </h1>
      <p
        data-hero-sub
        className="mt-6 max-w-[540px] text-base leading-7 md:text-lg"
        style={{ color: Brand.onDarkMuted }}
      >
        Leads, clientes, agenda e atendimentos organizados em um único lugar.
      </p>
      <div data-hero-actions className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="#/cadastro"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold sm:w-auto"
          style={{ background: Brand.onDark, color: Brand[950] }}
        >
          Começar grátis <ArrowRight size={16} />
        </a>
        <a
          href="#produto"
          className="inline-flex w-full items-center justify-center rounded-full border px-7 py-3.5 text-[14px] font-semibold sm:w-auto"
          style={{ borderColor: Brand.onDarkBorder, color: Brand.onDark, background: "transparent" }}
        >
          Ver como funciona
        </a>
      </div>
      <p
        className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium"
        data-hero-trial
        style={{ color: Brand.onDarkMuted }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: Brand[400] }} />
        Teste grátis por 5 dias · sem cartão
      </p>
    </div>
  )
}

function HeroSection() {
  return (
    <section id="hero" className="relative z-[1] flex flex-col overflow-hidden px-5 pb-16 pt-[104px] md:px-8 md:pb-20 md:pt-[128px]" style={{ background: Brand[950] }}>
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col">
        <div className="flex flex-col items-center pb-12 md:pb-16">
          <HeroHeadline />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full"
        >
          <LaptopMockup />
        </motion.div>
      </div>
    </section>
  )
}

function ProblemSection() {
  const { ref, visible } = useFadeIn()
  const accent = Brand[800]
  const problems = [
    { Icon: Inbox, title: "Orçamentos perdidos no WhatsApp", desc: "Pedidos importantes somem entre conversas, áudios e fotos sem organização." },
    { Icon: Users, title: "Clientes sem histórico organizado", desc: "Sem registro de atendimentos anteriores, preferências ou contato centralizado." },
    { Icon: Calendar, title: "Agenda espalhada", desc: "Horários em apps diferentes, confirmações por mensagem e atendimentos marcados na cabeça." },
    { Icon: ImageIcon, title: "Portfólio sem controle comercial", desc: "Fotos e trabalhos em pastas soltas, sem conexão com clientes ou orçamentos." },
  ]
  return (
    <section className="relative overflow-hidden py-28 px-6" style={{ background: Brand.bg }}>
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent 0%, ${Brand.border} 50%, transparent 100%)` }}
      />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div ref={ref} className="mb-12 border-b pb-12 md:mb-14" style={{ borderColor: Brand.border }}>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: accent }}>
            <span className="h-px w-9" style={{ background: accent }} />
            O problema
          </p>
          <h2 className="max-w-[920px] text-4xl font-bold leading-[1.08] md:text-5xl lg:text-[56px]" style={{ ...fs(visible, 60), color: Brand.text }}>
            Seu trabalho é o atendimento.
            <br />
            <span style={{ color: Brand.muted }}>A bagunça da gestão não precisa fazer parte.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-4" style={{ background: Brand.border, borderColor: Brand.border }}>
          {problems.map(({ Icon, title, desc }, i) => (
            <div
              key={title}
              className="group relative flex min-h-[250px] flex-col p-7 transition-colors duration-300 cursor-default"
              style={{ ...fs(visible, 180 + i * 90), background: Brand.surface }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = Brand.surface2 }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = Brand.surface }}
            >
              <span
                className="absolute left-0 top-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
              />
              <div className="mb-12 flex items-start justify-between">
                <span
                  className="text-[38px] font-bold leading-none transition-colors duration-300 group-hover:text-[#145C46]"
                  style={{ fontFamily: "'Syne', sans-serif", color: "rgba(23,33,29,0.10)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105"
                  style={{ background: Brand[50], borderColor: Brand.border }}
                >
                  <Icon size={17} style={{ color: accent }} />
                </div>
              </div>
              <h3 className="mt-auto mb-2.5 text-[15px] font-semibold leading-snug" style={{ color: Brand.text }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: Brand.muted }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductSection() {
  const { ref, visible } = useFadeIn()
  const [active, setActive] = useState(0)
  const featureRefs = useRef<Array<HTMLDivElement | null>>([])
  const features = [
    { Icon: FileText, title: "Orçamentos visuais", desc: "Cada pedido entra com serviço, detalhes, valor e status. Você acompanha do primeiro contato ao depósito pago.", metric: "18 pedidos ativos" },
    { Icon: Users, title: "Clientes organizados", desc: "Histórico, preferências, atendimentos e contatos ficam reunidos em uma ficha simples de consultar.", metric: "127 clientes salvos" },
    { Icon: Calendar, title: "Agenda inteligente", desc: "Atendimentos, retornos, encaixes e horários livres aparecem conectados ao cliente e ao orçamento.", metric: "9 atendimentos na semana" },
    { Icon: ImageIcon, title: "Portfólio comercial", desc: "Fotos, trabalhos e categorias viram um acervo vendável para responder melhor cada pedido.", metric: "42 trabalhos" },
    { Icon: MessageSquare, title: "Mensagens e follow-up", desc: "Veja quem precisa de resposta, quem confirmou o depósito e quem merece um lembrete para fechar.", metric: "6 conversas quentes" },
  ]
  const kanbanCols = [
    { label: "Novo", dot: T.text, cards: ["Corte + barba", "Limpeza de pele"] },
    { label: "Respondido", dot: T.amber, cards: ["Alongamento em gel"] },
    { label: "Ag. depósito", dot: T.muted, cards: ["Pacote mensal"] },
    { label: "Fechado", dot: T.green, cards: ["Manutenção"] },
  ]
  const clientList = [
    { name: "Mariana Alves", sessions: 4, tag: "Barbearia" },
    { name: "Lucas Rocha", sessions: 2, tag: "Estética" },
    { name: "Carla Vieira", sessions: 7, tag: "Unhas" },
  ]
  const portfolioPreviewItems = [
    {
      label: "Barbearia",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=420&q=80",
    },
    {
      label: "Estética",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=420&q=80",
    },
    {
      label: "Unhas",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=420&q=80",
    },
    {
      label: "Tatuagem",
      image: "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=420&q=80",
    },
    {
      label: "Outros",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=420&q=80",
    },
  ]

  // Sincroniza o painel sticky com o item que cruza a faixa central da viewport.
  // Threshold 0 + banda estreita: dispara poucas vezes e os cards têm altura fixa,
  // então não há loop de layout nem custo perceptível no scroll.
  useEffect(() => {
    const items = featureRefs.current.filter(Boolean) as HTMLDivElement[]
    if (items.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.featureIndex)
            if (!Number.isNaN(index)) setActive(index)
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const accent = T.accent

  return (
    <section id="produto" className="relative overflow-x-clip scroll-mt-[112px] px-5 py-28 md:px-8 lg:py-32" style={{ background: Brand.bg }}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent 0%, #DFE9E4 50%, transparent 100%)" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div ref={ref} className="mb-16">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: accent }}>
            <span className="h-px w-9" style={{ background: accent }} />
            Produto
          </p>
          <h2 className="max-w-[920px] text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-[56px]" style={{ ...fs(visible, 80), color: Brand.text }}>
            Um painel para vender melhor <span style={{ color: Brand.muted }}>sem perder o controle do negócio.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(420px,480px)]">
          <div className="flex flex-col gap-3 lg:py-6" style={fs(visible, 180)}>
            {features.map(({ Icon, title, desc, metric }, i) => (
              <div
                key={title}
                ref={(node) => { featureRefs.current[i] = node }}
                data-feature-index={i}
                className="group relative cursor-pointer overflow-hidden rounded-[14px] border p-4 transition-colors duration-300 md:p-5"
                style={{
                  background: active === i ? Brand[50] : Brand.surface,
                  borderColor: active === i ? "#DFE9E4" : "#F1F7F4",
                }}
                onClick={() => setActive(i)}
                onMouseEnter={(e) => {
                  if (active !== i) {
                    const target = e.currentTarget as HTMLElement
                    target.style.background = "#F1F7F4"
                    target.style.borderColor = "#DFE9E4"
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== i) {
                    const target = e.currentTarget as HTMLElement
                    target.style.background = Brand.surface
                    target.style.borderColor = "#F1F7F4"
                  }
                }}
              >
                <span
                  className="absolute left-0 top-0 h-full w-[3px] transition-all duration-300"
                  style={{ background: active === i ? `linear-gradient(180deg, ${accent}, transparent)` : "transparent" }}
                />
                <div className="grid grid-cols-[44px_1fr] gap-4">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-[12px] border transition-all duration-300"
                    style={{
                      background: active === i ? "rgba(20,92,70,0.14)" : "#F1F7F4",
                      borderColor: active === i ? "#87948E" : "#EAF6F0",
                    }}
                  >
                    <Icon size={17} style={{ color: active === i ? accent : T.text }} />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="flex items-baseline gap-2.5 text-[15px] font-semibold leading-snug" style={{ color: T.text }}>
                        <span className="text-[10px] font-bold tracking-wide" style={{ fontFamily: "'Syne', sans-serif", color: active === i ? accent : Brand.faint }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {title}
                      </h3>
                      <span
                        className="rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors duration-300"
                        style={{
                          borderColor: active === i ? "#DFE9E4" : "#DFE9E4",
                          color: active === i ? accent : T.muted,
                          background: active === i ? "rgba(20,92,70,0.12)" : "transparent",
                        }}
                      >
                        {metric}
                      </span>
                    </div>
                    <p
                      className="max-w-[560px] text-sm leading-relaxed transition-opacity duration-300"
                      style={{ color: active === i ? Brand.muted : Brand.faint }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sticky top-28 overflow-hidden rounded-[18px] border" style={{ ...fs(visible, 260), background: Brand.surface, borderColor: Brand.border, boxShadow: `0 1px 2px rgba(15,23,42,0.03), 0 8px 28px rgba(15,23,42,0.06)` }}>
            <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: Brand.border, background: Brand.surface2 }}>
              <div className="flex min-w-0 items-center gap-3">
                <BrandMark size={24} />
                <div className="min-w-0">
                  <span className="block truncate text-[12px] font-semibold" style={{ color: T.text }}>{features[active].title}</span>
                  <span className="block text-[10px]" style={{ color: T.muted }}>Markly workspace</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {features.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{ width: active === i ? 16 : 6, background: active === i ? accent : "#DFE9E4" }}
                    aria-label={`Ver ${features[i].title}`}
                  />
                ))}
              </div>
            </div>

            <div className="border-b px-5 py-4" style={{ borderColor: T.border, background: Brand.surface2 }}>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["Receita", "R$8.450"],
                  ["Resposta", "12 min"],
                  ["Fechados", "68%"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="text-[10px]" style={{ color: T.muted }}>{label}</div>
                    <div className="mt-1 text-sm font-semibold" style={{ color: T.text }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="min-h-[260px] p-5"
            >
              {active === 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {kanbanCols.map(({ label, dot, cards }) => (
                    <div key={label} className="flex min-h-[180px] flex-col gap-2 rounded-[12px] border p-2.5" style={{ background: T.bgSec, borderColor: T.border }}>
                      <div className="mb-1 flex items-center gap-1.5">
                        <div className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />
                        <span className="text-[10px] font-medium" style={{ color: T.muted }}>{label}</span>
                      </div>
                      {cards.map((c) => (
                        <div key={c} className="rounded-[10px] border p-2 text-[10px] leading-4" style={{ background: Brand.surface2, borderColor: T.border, color: Brand.muted }}>
                          {c}
                          <div className="mt-1 text-[9px]" style={{ color: T.muted }}>Briefing completo</div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              {active === 1 && (
                <div className="flex flex-col gap-2">
                  {clientList.map(({ name, sessions, tag }) => (
                    <div key={name} className="flex items-center gap-3 rounded-[12px] border p-3" style={{ background: T.bgSec, borderColor: T.border }}>
                      <div className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold" style={{ background: Brand[800], color: "#FFFFFF" }}>{name[0]}</div>
                      <div className="flex-1">
                        <div className="text-[11px] font-medium" style={{ color: T.text }}>{name}</div>
                        <div className="text-[10px]" style={{ color: T.muted }}>{sessions} atendimentos</div>
                      </div>
                      <span className="rounded-full px-2 py-0.5 text-[9px]" style={{ background: Brand.surface2, color: T.text }}>{tag}</span>
                    </div>
                  ))}
                </div>
              )}
              {active === 2 && (
                <div className="flex flex-col gap-2">
                  {[{ client: "Mariana Alves", time: "10:00", paid: true }, { client: "Lucas Rocha", time: "14:00", paid: false }, { client: "Carla Vieira", time: "17:30", paid: true }].map(({ client, time, paid }) => (
                    <div key={client} className="flex items-center gap-3 rounded-[12px] border p-3"
                      style={{ background: paid ? `${T.green}10` : `${T.teal}08`, borderColor: paid ? `${T.green}20` : `${T.teal}18` }}>
                      <div className="h-10 w-1 rounded-full" style={{ background: paid ? T.green : T.text }} />
                      <div className="flex-1">
                        <div className="text-[11px] font-medium" style={{ color: T.text }}>{client}</div>
                        <div className="text-[10px]" style={{ color: T.muted }}>{time}{paid ? " · Depósito pago ✓" : ""}</div>
                      </div>
                      <span className="text-[10px]" style={{ color: paid ? T.text : T.muted }}>{paid ? "Confirmado" : "Pendente"}</span>
                    </div>
                  ))}
                </div>
              )}
              {active === 3 && (
                <div>
                  <div className="mb-4 grid grid-cols-3 gap-2">
                    {portfolioPreviewItems.map(({ label, image }) => (
                      <div
                        key={label}
                        className="group relative aspect-square overflow-hidden rounded-[12px] border"
                        style={{ background: T.bgSec, borderColor: T.border }}
                      >
                        <img
                          src={image}
                          alt={`Referência de ${label.toLowerCase()} no portfólio`}
                          className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0"
                          style={{ background: "linear-gradient(180deg, transparent 25%, rgba(2,8,6,0.72) 100%)" }}
                        />
                        <span className="absolute bottom-2 left-2 right-2 truncate text-[9px] font-semibold" style={{ color: T.text }}>
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Barbearia", "Estética", "Unhas", "Tatuagem", "Outros"].map((s) => <span key={s} className="rounded-full border px-2 py-0.5 text-[9px]" style={{ borderColor: T.border, color: T.muted }}>{s}</span>)}
                  </div>
                </div>
              )}
              {active === 4 && (
                <div className="flex flex-col gap-2">
                  {[{ from: "Mariana Alves", preview: "Queria agendar um horário esta semana...", time: "10m", unread: true }, { from: "Lucas Rocha", preview: "Quando fica pronto o orçamento?", time: "1h", unread: true }, { from: "Carla Vieira", preview: "Confirmei o depósito!", time: "3h", unread: false }].map(({ from, preview, time, unread }) => (
                    <div key={from} className="flex items-center gap-3 rounded-[12px] border p-3"
                      style={{ background: unread ? `${T.teal}06` : T.bgSec, borderColor: unread ? `${T.teal}20` : T.border }}>
                      <div className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold" style={{ background: unread ? T.text : "#F1F7F4", color: unread ? T.teal : T.text }}>{from[0]}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium" style={{ color: T.text }}>{from}</span>
                          <span className="text-[9px]" style={{ color: T.muted }}>{time}</span>
                        </div>
                        <p className="text-[10px] truncate" style={{ color: T.muted }}>{preview}</p>
                      </div>
                      {unread && <div className="h-2 w-2 flex-shrink-0 rounded-full" style={{ background: accent }} />}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkflowSection() {
  const { ref, visible } = useFadeIn(0.3)
  const accent = Brand[800]
  const steps = [
    { n: "01", Icon: Inbox, title: "Novo", desc: "O lead chega — pedido, interesse ou orçamento solicitado." },
    { n: "02", Icon: MessageSquare, title: "Contato", desc: "Você responde, esclarece o serviço e mantém a conversa registrada." },
    { n: "03", Icon: FileText, title: "Em análise", desc: "Orçamento e detalhes ficam organizados até a decisão." },
    { n: "04", Icon: Calendar, title: "Agendado", desc: "Horário confirmado na agenda, ligado ao cliente e ao pedido." },
    { n: "05", Icon: CheckCircle2, title: "Atendimento", desc: "O serviço acontece — e o histórico fica pronto para o próximo." },
  ]
  // Cascata: cada passo "carrega" depois do anterior; a linha de progresso
  // percorre o trilho no mesmo ritmo para conectar os disparos.
  const stepDelay = (i: number) => 0.3 + i * 0.45

  return (
    <section className="relative overflow-x-clip px-5 py-28 md:px-8 lg:py-32" style={{ background: Brand[50] }}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent 0%, ${Brand.border} 50%, transparent 100%)` }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div ref={ref} className="mb-16 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: accent }}>
              <span className="h-px w-9" style={{ background: accent }} />
              Como funciona
            </p>
            <h2 className="max-w-[640px] text-3xl font-bold leading-tight md:text-5xl" style={{ ...fs(visible, 60), color: Brand.text }}>
              Do primeiro contato <span style={{ color: Brand.muted }}>até o atendimento fechado.</span>
            </h2>
          </div>
          <span
            className="hidden rounded-full border px-3.5 py-1.5 text-[11px] font-medium md:inline-flex"
            style={{ ...fs(visible, 140), borderColor: Brand.border, color: accent, background: Brand.surface }}
          >
            5 passos · sem planilha
          </span>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-[22px] hidden h-px lg:block" style={{ background: Brand.border }} />
          <div
            className="absolute left-0 right-0 top-[22px] hidden h-px lg:block"
            style={{
              background: `linear-gradient(90deg, ${accent}00, ${accent})`,
              transform: visible ? "scaleX(1)" : "scaleX(0)",
              transformOrigin: "left",
              transition: "transform 2.4s cubic-bezier(0.3, 0.6, 0.3, 1) 0.3s",
            }}
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {steps.map(({ n, Icon, title, desc }, i) => {
              const d = stepDelay(i)
              return (
                <div
                  key={n}
                  className="flex flex-col items-center text-center lg:items-start lg:text-left"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "none" : "translateY(22px)",
                    transition: `opacity 0.55s ease ${d}s, transform 0.55s ease ${d}s`,
                  }}
                >
                  <div
                    className="relative z-10 mb-6 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border"
                    style={{
                      background: T.card,
                      borderColor: visible ? Brand[400] : Brand.border,
                      boxShadow: "none",
                      transition: `border-color 0.5s ease ${d + 0.15}s, box-shadow 0.5s ease ${d + 0.15}s`,
                    }}
                  >
                    <Icon size={16} style={{ color: accent }} />
                  </div>
                  <div className="mb-2 flex items-baseline gap-2">
                    <span className="text-[11px] font-bold tracking-[0.08em]" style={{ fontFamily: "'Syne', sans-serif", color: accent }}>{n}</span>
                    <span
                      className="h-[3px] w-7 rounded-full"
                      style={{
                        background: visible ? accent : Brand.border,
                        opacity: 0.5,
                        transition: `background 0.4s ease ${d + 0.25}s`,
                      }}
                    />
                  </div>
                  <h3 className="mb-2 text-sm font-semibold" style={{ color: T.text }}>{title}</h3>
                  <p className="text-[13px] leading-relaxed" style={{ color: T.muted }}>{desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function InterfaceSection() {
  const { ref, visible } = useFadeIn()
  return (
    <section className="py-28 px-6" style={{ background: T.bg }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <p className="text-sm font-medium mb-3" style={{ ...fs(visible), color: T.teal }}>Interface</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-2xl mx-auto" style={{ ...fs(visible, 80), color: T.text }}>
            Uma interface feita para ser rápida, bonita e fácil de usar.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border overflow-hidden" style={{ ...fs(visible, 140), background: T.card, borderColor: T.border }}>
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: T.border, background: T.bgSec }}>
              <span className="text-sm font-semibold" style={{ color: T.text }}>Orçamentos</span>
              <Filter size={13} style={{ color: T.muted }} />
            </div>
            <div className="p-4 flex flex-col gap-2">
              {[{ status: "Novo", client: "Beatriz Almada", style: "Corte + barba", value: "R$120", dot: T.teal }, { status: "Ag. depósito", client: "Pedro Ramos", style: "Limpeza de pele", value: "R$280", dot: T.amber }, { status: "Fechado", client: "Carla Neves", style: "Alongamento", value: "R$180", dot: T.green }].map(({ status, client, style, value, dot }) => (
                <div key={client} className="p-3.5 rounded-xl border" style={{ background: T.bgSec, borderColor: T.border }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full" style={{ background: dot }} /><span className="text-[10px]" style={{ color: T.muted }}>{status}</span></div>
                    <span className="text-[11px] font-semibold" style={{ color: T.teal }}>{value}</span>
                  </div>
                  <div className="text-[12px] font-medium" style={{ color: T.text }}>{client}</div>
                  <div className="text-[10px]" style={{ color: T.muted }}>{style}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border overflow-hidden" style={{ ...fs(visible, 220), background: T.card, borderColor: T.border }}>
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: T.border, background: T.bgSec }}>
              <span className="text-sm font-semibold" style={{ color: T.text }}>Agenda</span>
              <span className="text-[10px]" style={{ color: T.muted }}>Julho 2026</span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-7 gap-1 mb-3">
                {["D","S","T","Q","Q","S","S"].map((d, i) => <div key={i} className="text-center text-[9px]" style={{ color: T.muted }}>{d}</div>)}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <div key={d} className="text-center text-[10px] w-full aspect-square flex items-center justify-center rounded-md"
                    style={{ background: [3,9,14,17,22].includes(d) ? `${T.teal}20` : "transparent", color: [3,9,14,17,22].includes(d) ? T.teal : T.muted, fontWeight: [3,9,14,17,22].includes(d) ? 600 : 400 }}>
                    {d}
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-1.5">
                {[{ client: "Ana Ferreira", time: "10:00", paid: true }, { client: "Carlos Mendes", time: "14:00", paid: false }].map(({ client, time, paid }) => (
                  <div key={client} className="flex items-center gap-2 p-2.5 rounded-lg border" style={{ background: paid ? `${T.green}10` : `${T.teal}08`, borderColor: paid ? `${T.green}20` : `${T.teal}18` }}>
                    <div className="w-1 h-6 rounded-full" style={{ background: paid ? T.green : T.teal }} />
                    <div>
                      <div className="text-[11px] font-medium" style={{ color: T.text }}>{client}</div>
                      <div className="text-[10px]" style={{ color: T.muted }}>{time}{paid ? " · Depósito pago ✓" : ""}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-2xl border overflow-hidden" style={{ ...fs(visible, 300), background: T.card, borderColor: T.border }}>
            <div className="px-5 py-4 border-b" style={{ borderColor: T.border, background: T.bgSec }}>
              <span className="text-sm font-semibold" style={{ color: T.text }}>Cliente</span>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold" style={{ background: `${T.teal}20`, color: T.teal }}>J</div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: T.text }}>Juliana Costa</div>
                  <div className="text-[11px]" style={{ color: T.muted }}>7 atendimentos · Desde 2023</div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {[{ label: "Serviço favorito", value: "Corte + barba" }, { label: "Próximo atendimento", value: "09/07 às 15:00" }, { label: "Valor total", value: "R$4.200" }].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between p-2.5 rounded-lg border" style={{ background: T.bgSec, borderColor: T.border }}>
                    <span className="text-[11px]" style={{ color: T.muted }}>{label}</span>
                    <span className="text-[11px] font-medium" style={{ color: T.text }}>{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <div className="text-[10px] mb-1.5 font-medium" style={{ color: T.muted }}>Anexos</div>
                <div className="flex gap-1.5">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="w-10 h-10 rounded-lg border" style={{ background: `linear-gradient(135deg, ${T.card} 0%, rgba(20,92,70,0.10) 100%)`, borderColor: T.border }} />)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InterfaceShowcaseSection() {
  const { ref, visible } = useFadeIn()

  const navItems = [
    { Icon: LayoutDashboard, label: "Visão geral", active: true, badge: null as string | null },
    { Icon: FileText, label: "Orçamentos", active: false, badge: "12" },
    { Icon: Users, label: "Clientes", active: false, badge: null },
    { Icon: Calendar, label: "Agenda", active: false, badge: "Hoje" },
    { Icon: ImageIcon, label: "Portfólio", active: false, badge: null },
    { Icon: MessageSquare, label: "Mensagens", active: false, badge: "3" },
    { Icon: DollarSign, label: "Financeiro", active: false, badge: null },
  ]

  const stats = [
    { label: "Orçamentos abertos", value: "42", hint: "12 sem resposta", Icon: FileText },
    { label: "Atendimentos hoje", value: "3", hint: "Próxima às 10:00", Icon: Calendar },
    { label: "Sinais pendentes", value: "R$ 1.240", hint: "4 aguardando", Icon: WalletCards },
    { label: "Faturamento estimado", value: "R$ 8.450", hint: "mês atual", Icon: TrendingUp },
  ]

  const pipeline = [
    { label: "Novo", value: "R$ 2.400", count: "8" },
    { label: "Em análise", value: "R$ 5.800", count: "12" },
    { label: "Sinal pendente", value: "R$ 1.240", count: "4" },
    { label: "Agendado", value: "R$ 8.450", count: "18" },
  ]

  const attention = [
    { name: "Mariana Alves", description: "Orçamento enviado há 2 dias", badge: "Follow-up" },
    { name: "Lucas Rocha", description: "Sinal pendente", badge: "Pagamento" },
    { name: "Júlia Martins", description: "Atendimento hoje às 10:00", badge: "Hoje" },
    { name: "Rafael Nunes", description: "Ficha incompleta", badge: "Ficha" },
  ]

  const schedule = [
    { time: "10:00", title: "Corte + barba", client: "Júlia Martins", status: "Sinal pago", alert: false },
    { time: "13:30", title: "Limpeza de pele", client: "Marina Alves", status: "Confirmado", alert: false },
    { time: "16:00", title: "Alongamento em gel", client: "Rafael Nunes", status: "Ficha pendente", alert: true },
  ]

  const pulse = [
    { label: "Ticket médio", value: "R$ 620", Icon: WalletCards },
    { label: "Tempo médio de resposta", value: "6h", Icon: Clock },
    { label: "Taxa de fechamento", value: "68%", Icon: TrendingUp },
  ]

  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-8 lg:py-32" style={{ background: Brand.bg }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${T.text}26, transparent)` }} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div ref={ref} className="mb-14">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: Brand[800] }}>
            <span className="h-px w-9" style={{ background: Brand[800] }} />
            Interface
          </p>
          <h2 className="max-w-[920px] text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-[56px]" style={{ ...fs(visible, 80), color: Brand.text }}>
            Uma tela limpa para decidir rápido e atender melhor.
          </h2>
        </div>

        <div
          className="overflow-hidden rounded-[24px] border"
          style={{
            ...fs(visible, 180),
            background: Brand.surface,
            borderColor: Brand.border,
            boxShadow: "0 16px 48px rgba(15,23,42,0.08), inset 0 1px 0 #F1F7F4",
          }}
        >
          <div className="flex items-center justify-between border-b px-4 py-3 md:px-5" style={{ borderColor: Brand.border, background: Brand.surface }}>
            <div className="flex min-w-0 items-center gap-3">
              <BrandMark size={24} />
              <div className="min-w-0">
                <div className="text-[12px] font-semibold" style={{ color: T.text }}>Ateliê Norte</div>
                <div className="text-[10px]" style={{ color: T.muted }}>Operação ativa · Hoje</div>
              </div>
            </div>
            <div className="hidden items-center gap-2 md:flex">
              <span className="inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-[11px]" style={{ borderColor: T.border, color: T.muted }}>
                <Search size={12} /> Buscar
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[11px] font-semibold" style={{ background: T.text, color: T.bg }}>
                <Plus size={12} /> Novo
              </span>
            </div>
          </div>

          <div className="grid min-h-[620px] grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)_300px]">
            <aside className="hidden border-r p-4 lg:flex lg:flex-col" style={{ borderColor: Brand.border, background: Brand.surface }}>
              <div
                className="mb-4 flex items-center gap-2.5 rounded-[14px] border px-2.5 py-2.5"
                style={{ background: Brand.surface2, borderColor: T.border }}
              >
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border text-[12px] font-semibold"
                  style={{ background: Brand[50], borderColor: Brand.border, color: T.accent }}
                >
                  I
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12px] font-semibold" style={{ color: T.text }}>Ateliê Norte</span>
                  <span className="block text-[10px]" style={{ color: T.faint }}>Negócio ativo</span>
                </span>
                <ChevronDown size={13} style={{ color: T.faint }} />
              </div>

              <div className="mb-2 text-[10px] uppercase tracking-[0.18em]" style={{ color: Brand.faint }}>Workspace</div>
              <div className="flex flex-col gap-1">
                {navItems.map(({ Icon, label, active, badge }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[12px]"
                    style={{ background: active ? "#EAF6F0" : "transparent", color: active ? T.text : "#53625B" }}
                  >
                    <Icon size={14} />
                    <span className="flex-1 truncate">{label}</span>
                    {badge && <span className="text-[10px]" style={{ color: "#87948E" }}>{badge}</span>}
                  </div>
                ))}
              </div>

              <div className="mt-auto rounded-[14px] border p-3" style={{ borderColor: T.border, background: "rgba(20,92,70,0.10)" }}>
                <div className="mb-1 text-[10px]" style={{ color: T.accent }}>Agenda ocupada</div>
                <div className="text-xl font-semibold" style={{ color: T.text }}>92%</div>
                <div className="mt-2 text-[10px]" style={{ color: T.faint }}>semana atual</div>
              </div>
            </aside>

            <div className="border-r p-4 md:p-5" style={{ borderColor: T.border, background: T.bg }}>
              <div className="mb-4">
                <div
                  className="mb-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                  style={{ background: Brand[50], borderColor: T.border, color: T.accent }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: T.accent }} />
                  Operação ativa
                </div>
                <h3 className="text-xl font-semibold" style={{ color: T.text, fontFamily: "'Syne', sans-serif" }}>Visão geral</h3>
                <p className="mt-1 text-[12px]" style={{ color: T.muted }}>Ateliê Norte · Hoje</p>
                <p className="mt-0.5 text-[11px]" style={{ color: T.faint }}>
                  3 atendimentos hoje · 12 orçamentos abertos · R$ 1.240 em sinais pendentes
                </p>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
                {stats.map(({ label, value, hint, Icon }, index) => (
                  <div key={label} className="rounded-[14px] border p-3" style={{ borderColor: T.border, background: T.card }}>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="truncate text-[10px]" style={{ color: T.muted }}>{label}</span>
                      <Icon size={12} style={{ color: index % 2 === 0 ? T.accent : "#8DCEC0" }} />
                    </div>
                    <div className="text-lg font-semibold tracking-tight" style={{ color: T.text }}>{value}</div>
                    <div className="mt-0.5 truncate text-[10px]" style={{ color: T.faint }}>{hint}</div>
                  </div>
                ))}
              </div>

              <div className="mb-4 rounded-[16px] border p-3.5" style={{ borderColor: T.border, background: T.card }}>
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-sm font-semibold" style={{ color: T.text }}>Pipeline de orçamentos</div>
                  <div className="text-[10px]" style={{ color: T.faint }}>Valores estimados</div>
                </div>
                <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
                  {pipeline.map((stage) => (
                    <div key={stage.label} className="rounded-[12px] border px-2.5 py-2.5" style={{ background: T.bgSec, borderColor: T.border }}>
                      <div className="mb-2 flex items-center justify-between gap-1">
                        <span className="truncate text-[11px] font-semibold" style={{ color: T.text }}>{stage.label}</span>
                        <span className="rounded-full border px-1.5 py-0.5 text-[9px]" style={{ borderColor: T.border, color: T.faint }}>{stage.count}</span>
                      </div>
                      <div className="text-[14px] font-semibold" style={{ color: T.text }}>{stage.value}</div>
                      <div className="text-[9px]" style={{ color: T.faint }}>{stage.count} oportunidades</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[16px] border p-3.5" style={{ borderColor: T.border, background: T.card }}>
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-sm font-semibold" style={{ color: T.text }}>Precisa de atenção</div>
                  <div className="text-[10px]" style={{ color: T.faint }}>Prioridade de hoje</div>
                </div>
                <div className="flex flex-col gap-2">
                  {attention.map((item) => (
                    <div key={item.name} className="flex items-center gap-3 rounded-[12px] border px-3 py-2.5" style={{ background: Brand.surface2, borderColor: T.border }}>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[12px] font-semibold" style={{ color: T.text }}>{item.name}</div>
                        <div className="truncate text-[10px]" style={{ color: T.faint }}>{item.description}</div>
                      </div>
                      <span className="shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold" style={{ borderColor: T.border, color: T.muted }}>
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col p-4 md:p-5" style={{ background: T.card }}>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold" style={{ color: T.text }}>Agenda de hoje</div>
                  <div className="text-[10px]" style={{ color: T.muted }}>3 atendimentos</div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {schedule.map((event) => (
                  <div key={event.time} className="flex items-center gap-3 rounded-[12px] border p-3" style={{ background: T.bgSec, borderColor: T.border }}>
                    <div
                      className="flex h-10 w-12 shrink-0 items-center justify-center rounded-[10px] text-[11px] font-semibold"
                      style={{ background: Brand.surface2, color: T.accent }}
                    >
                      {event.time}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-semibold" style={{ color: T.text }}>{event.title}</div>
                      <div className="truncate text-[10px]" style={{ color: T.faint }}>{event.client}</div>
                    </div>
                    <span
                      className="shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold"
                      style={{
                        background: event.alert ? "rgba(216,208,191,0.10)" : "rgba(47,127,104,0.12)",
                        borderColor: event.alert ? "rgba(216,208,191,0.28)" : "rgba(47,127,104,0.30)",
                        color: T.accent,
                      }}
                    >
                      {event.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-px border-t md:grid-cols-3" style={{ borderColor: Brand.onDarkBorder, background: Brand.onDarkBorder }}>
            {pulse.map(({ label, value, Icon }) => (
              <div key={`footer-${label}`} className="flex items-center justify-between p-4" style={{ background: Brand[950] }}>
                <div>
                  <div className="text-[10px]" style={{ color: Brand.onDarkMuted }}>{label}</div>
                  <div className="mt-1 text-base font-semibold" style={{ color: Brand.onDark }}>{value}</div>
                </div>
                <Icon size={17} style={{ color: Brand[200] }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ForWhomSection() {
  const { ref, visible } = useFadeIn()
  const personas = [
    { title: "Profissionais independentes", tag: "Solo", desc: "Pedidos, agenda e clientes sem depender de planilhas, grupos de WhatsApp ou anotações soltas.", fit: "Quem atende sozinho e precisa responder mais rápido.", metric: "Autônomos", Icon: FileText },
    { title: "Barbearias e estúdios", tag: "Serviço", desc: "Fluxo claro de orçamentos, horários e clientes — no mesmo painel do dia a dia.", fit: "Negócios de atendimento com rotina intensa.", metric: "Equipe enxuta", Icon: Users },
    { title: "Beleza e estética", tag: "Clínica", desc: "Histórico do cliente, serviços e agenda organizados para manter o padrão do atendimento.", fit: "Quem quer parecer mais profissional sem sistema pesado.", metric: "Crescimento", Icon: TrendingUp },
  ]
  return (
    <section id="clientes" className="relative overflow-hidden scroll-mt-[112px] px-5 py-28 md:px-8 lg:py-32" style={{ background: Brand[950] }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${Brand.onDarkBorder}, transparent)` }} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div ref={ref} className="mb-14">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: Brand[200] }}>
            <span className="h-px w-9" style={{ background: Brand[200] }} />
            Para quem é
          </p>
          <h2 className="max-w-[920px] text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-[56px]" style={{ ...fs(visible, 70), color: Brand.onDark }}>
            Feito para quem vive do próprio atendimento.
          </h2>
        </div>

        <div className="overflow-hidden rounded-[24px] border" style={{ ...fs(visible, 190), background: Brand.onDarkCard, borderColor: Brand.onDarkBorder }}>
          <div className="grid gap-px lg:grid-cols-3" style={{ background: Brand.onDarkBorder }}>
            {personas.map(({ title, tag, desc, fit, metric, Icon }, i) => (
              <div
                key={title}
                className="group min-h-[360px] p-6 transition-all duration-300 md:p-7"
                style={{ background: i === 1 ? Brand.onDarkCardElev : Brand.onDarkCard }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = Brand.onDarkCardElev }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = i === 1 ? Brand.onDarkCardElev : Brand.onDarkCard }}
              >
                <div className="mb-12 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[14px] border transition-transform duration-300 group-hover:scale-105" style={{ background: i === 1 ? Brand.onDark : Brand.onDarkCard, borderColor: Brand.onDarkBorder }}>
                    <Icon size={17} style={{ color: i === 1 ? Brand[800] : Brand.onDark }} />
                  </div>
                  <span className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ borderColor: Brand.onDarkBorder, color: Brand.onDarkFaint }}>
                    {tag}
                  </span>
                </div>

                <div className="mb-8">
                  <div className="mb-3 text-[11px] font-semibold" style={{ color: Brand.onDarkFaint }}>{metric}</div>
                  <h3 className="mb-3 text-xl font-semibold leading-tight" style={{ color: Brand.onDark }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: Brand.onDarkMuted }}>{desc}</p>
                </div>

                <div className="mt-auto rounded-[16px] border p-4" style={{ background: "rgba(0,0,0,0.18)", borderColor: Brand.onDarkBorder }}>
                  <div className="mb-2 text-[10px] uppercase tracking-[0.16em]" style={{ color: Brand.onDarkFaint }}>Melhor para</div>
                  <p className="text-[13px] leading-relaxed" style={{ color: Brand.onDark }}>{fit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-px border-t md:grid-cols-3" style={{ background: Brand.onDarkBorder, borderColor: Brand.onDarkBorder }}>
            {[
              ["Menos dispersão", "Tudo parte do mesmo painel."],
              ["Mais previsibilidade", "Status claros para cada pedido."],
              ["Mais profissionalismo", "Atendimento com cara de produto premium."],
            ].map(([title, desc]) => (
              <div key={title} className="p-5" style={{ background: "rgba(0,0,0,0.22)" }}>
                <div className="text-sm font-semibold" style={{ color: Brand.onDark }}>{title}</div>
                <div className="mt-1 text-[12px]" style={{ color: Brand.onDarkMuted }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function DifferentialsSection() {
  const { ref, visible } = useFadeIn()
  const accent = Brand[800]
  const diffs = [
    { Icon: Inbox, title: "Leads", desc: "Pedidos e orçamentos com status claros, do primeiro contato ao fechamento." },
    { Icon: Calendar, title: "Agenda", desc: "Atendimentos conectados ao cliente e ao orçamento — sem duplicar informação." },
    { Icon: Users, title: "Clientes", desc: "Histórico, preferências e contatos reunidos em uma ficha fácil de consultar." },
    { Icon: Package, title: "Serviços", desc: "Catálogo organizado para precificar e responder pedidos com mais velocidade." },
    { Icon: Layers, title: "Organização", desc: "Painel limpo: o que importa aparece primeiro, sem menus escondidos." },
    { Icon: TrendingUp, title: "Acompanhamento", desc: "Follow-up e prioridades do dia para não deixar conversa quente esfriar." },
  ]
  return (
    <section id="recursos" className="relative scroll-mt-[112px] overflow-x-clip px-5 py-28 md:px-8 lg:py-32" style={{ background: Brand.bg }}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent 0%, #DFE9E4 50%, transparent 100%)" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div ref={ref} className="mb-14">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: accent }}>
            <span className="h-px w-9" style={{ background: accent }} />
            Funcionalidades
          </p>
          <h2 className="max-w-[920px] text-4xl font-bold leading-[1.08] md:text-5xl lg:text-[56px]" style={{ ...fs(visible, 60), color: Brand.text }}>
            Gestão com estética, <span style={{ color: Brand.muted }}>velocidade e clareza.</span>
          </h2>
        </div>

        <div
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3"
          style={{ ...fs(visible, 140), background: Brand.border, borderColor: Brand.border }}
        >
          {diffs.map(({ Icon, title, desc }, i) => (
            <div
              key={title}
              className="flex flex-col gap-4 p-7"
              style={{ ...fs(visible, 160 + i * 50), background: Brand.surface }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-[12px] border"
                  style={{ background: Brand[50], borderColor: Brand.border }}
                >
                  <Icon size={16} style={{ color: accent }} />
                </div>
                <span className="text-[11px] font-bold tracking-[0.08em]" style={{ fontFamily: "'Syne', sans-serif", color: Brand.faint }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3 className="mb-1.5 text-[15px] font-semibold" style={{ color: Brand.text }}>{title}</h3>
                <p className="text-[13px] leading-relaxed" style={{ color: Brand.muted }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingShowcaseSection() {
  const { ref, visible } = useFadeIn()
  const features = [
    "Orçamentos ilimitados",
    "Cadastro de clientes",
    "Agenda de atendimentos",
    "Portfólio organizado",
    "Painel de visão geral",
    "Suporte inicial",
  ]
  const plans = [
    {
      name: "Mensal",
      eyebrow: "Comece agora",
      price: "R$49",
      period: "/mês",
      note: "Teste grátis por 5 dias. Depois, cobrança mensal — cancele quando quiser.",
      badge: "5 dias grátis",
      highlight: true,
      cta: "Iniciar teste de 5 dias",
    },
    {
      name: "Anual",
      eyebrow: "Melhor valor",
      price: "R$39",
      period: "/mês",
      note: "Cobrado anualmente. Desconto aproximado de 20% sobre o mensal.",
      badge: "Economize 20%",
      highlight: false,
      cta: "Assinar anual",
    },
  ]

  return (
    <section id="precos" className="relative scroll-mt-[112px] overflow-hidden px-5 py-28 md:px-8 lg:py-32" style={{ background: Brand[50] }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${Brand.border}, transparent)` }} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div ref={ref} className="mb-14">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: Brand[800] }}>
            <span className="h-px w-9" style={{ background: Brand[800] }} />
            Planos
          </p>
          <h2 className="max-w-[920px] text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-[56px]" style={{ ...fs(visible, 80), color: Brand.text }}>
            Comece simples. Evolua conforme seu negócio cresce.
          </h2>
        </div>

        <div
          className="mb-6 flex flex-col gap-3 rounded-[20px] border px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          style={{ ...fs(visible, 160), background: Brand.surface, borderColor: Brand.border }}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border text-lg font-bold" style={{ borderColor: Brand.border, color: Brand[800], background: Brand[50] }}>5</span>
            <div>
              <p className="text-sm font-semibold" style={{ color: Brand.text }}>Teste de 5 dias grátis</p>
              <p className="text-[13px]" style={{ color: Brand.muted }}>Acesso completo ao Markly. Sem compromisso no período de teste.</p>
            </div>
          </div>
          <a
            href="#/cadastro"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200"
            style={{ background: Brand[800], color: "#FFFFFF" }}
          >
            Iniciar teste <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-stretch">
          <div className="grid h-full gap-5 md:grid-cols-2 md:items-stretch" style={fs(visible, 190)}>
            {plans.map(({ name, eyebrow, price, period, note, badge, highlight, cta }) => (
              <div
                key={name}
                className="relative flex h-full flex-col justify-center overflow-hidden rounded-[24px] border p-7"
                style={{
                  background: Brand.surface,
                  borderColor: highlight ? Brand[800] : Brand.border,
                  boxShadow: highlight ? "0 8px 28px rgba(15,23,42,0.06)" : "none",
                }}
              >
                <div className="relative">
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-1 text-[12px] font-semibold uppercase tracking-[0.16em]" style={{ color: highlight ? Brand[800] : Brand.muted }}>{eyebrow}</p>
                      <h3 className="text-xl font-semibold" style={{ color: Brand.text }}>Markly {name}</h3>
                    </div>
                    <span className="rounded-full border px-3 py-1 text-[10px] font-semibold" style={{ background: highlight ? Brand[800] : "transparent", borderColor: highlight ? Brand[800] : Brand.border, color: highlight ? "#FFFFFF" : Brand.muted }}>
                      {badge}
                    </span>
                  </div>

                  <div className="mb-5 flex items-end gap-2">
                    <span className="text-5xl font-semibold leading-tight md:text-6xl" style={{ color: Brand.text }}>{price}</span>
                    <span className="pb-1 text-sm" style={{ color: Brand.muted }}>{period}</span>
                  </div>
                  <p className="mb-8 min-h-[48px] text-sm leading-6" style={{ color: Brand.muted }}>{note}</p>

                  <a
                    href="#/cadastro"
                    className="flex w-full items-center justify-center gap-2 rounded-[16px] py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-px"
                    style={{ background: highlight ? Brand[800] : Brand.surface, color: highlight ? "#FFFFFF" : Brand.text, border: highlight ? "none" : `1px solid ${Brand.border}` }}
                  >
                    {cta} <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[24px] border p-6" style={{ ...fs(visible, 260), background: Brand.surface, borderColor: Brand.border }}>
            <div className="mb-5 flex items-center gap-4">
              <BrandMark size={44} />
              <div>
                <div className="text-sm font-semibold" style={{ color: Brand.text }}>Incluído nos dois planos</div>
                <div className="text-[11px]" style={{ color: Brand.muted }}>Base para organizar o negócio</div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={15} style={{ color: Brand[800], flexShrink: 0 }} />
                  <span className="text-sm" style={{ color: Brand.text }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[16px] border p-4" style={{ background: Brand.surface2, borderColor: Brand.border }}>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: Brand.faint }}>Observação</div>
              <p className="mt-2 text-[13px] leading-6" style={{ color: Brand.muted }}>
                O teste de 5 dias é gratuito. Após o período, os planos mensal e anual entram em vigor conforme a escolha.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const { ref, visible } = useFadeIn()
  const faqs = [
    { q: "O Markly é para profissional autônomo?", a: "Sim. Ele foi pensado para profissionais independentes e pequenos negócios de serviço — barbearia, estética, unhas, tatuagem e outros — que querem organizar pedidos, clientes e agenda." },
    { q: "Preciso instalar alguma coisa?", a: "Não. O Markly funciona online, direto pelo navegador, sem necessidade de instalação." },
    { q: "Posso usar para controlar orçamentos do WhatsApp?", a: "Sim. A ideia é trazer os pedidos para um painel organizado, evitando que conversas importantes se percam." },
    { q: "Vai ter controle financeiro?", a: "A versão inicial foca em orçamentos, clientes e agenda. Recursos financeiros podem entrar nas próximas versões." },
    { q: "Posso cadastrar meu portfólio?", a: "Sim. O portfólio faz parte da organização do seu negócio, conectado a serviços, clientes e orçamentos." },
  ]
  return (
    <section id="faq" className="scroll-mt-[112px] px-5 py-28 md:px-8" style={{ background: Brand.bg }}>
      <div className="mx-auto max-w-3xl">
        <div ref={ref} className="mb-12 text-left md:mb-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em]" style={{ ...fs(visible), color: Brand[800] }}>FAQ</p>
          <h2 className="text-3xl font-bold md:text-5xl" style={{ ...fs(visible, 40), color: Brand.text }}>Perguntas frequentes</h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="flex flex-col gap-2"
          style={fs(visible, 100)}
        >
          {faqs.map(({ q, a }, i) => (
            <AccordionItem
              key={q}
              value={`faq-${i}`}
              className="overflow-hidden rounded-md border border-b-0 transition-colors duration-200 data-[state=closed]:border-[#DFE9E4] data-[state=open]:border-[#DFE9E4] data-[state=closed]:bg-white data-[state=open]:bg-[#EAF6F0]"
            >
              <AccordionTrigger
                className="px-6 py-5 hover:no-underline [&>svg]:text-[#87948E]"
                style={{ color: Brand.text }}
              >
                {q}
              </AccordionTrigger>
              <AccordionContent
                keepRendered
                className="px-6 pb-5 text-sm leading-relaxed text-[#53625B]"
              >
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function CTASection() {
  const { ref, visible } = useFadeIn()

  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-8 lg:py-28" style={{ background: Brand[950] }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${Brand.onDarkBorder}, transparent)` }} />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl" style={fs(visible)}>
        <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.22em]" style={{ color: Brand.onDarkFaint }}>Comece agora</p>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 className="max-w-[720px] text-4xl font-semibold leading-tight md:text-5xl lg:text-[56px]" style={{ color: Brand.onDark }}>
              Organize seu negócio com a calma de quem tem tudo no lugar.
            </h2>
            <p className="mt-5 max-w-[520px] text-base leading-7 md:text-lg" style={{ color: Brand.onDarkMuted }}>
              Leads, clientes, agenda e atendimentos em um painel feito para o seu ritmo de trabalho.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="#/cadastro"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-px"
              style={{ background: Brand.onDark, color: Brand[950] }}
            >
              Começar grátis <ArrowRight size={16} />
            </a>
            <a
              href="#/login"
              className="inline-flex items-center justify-center rounded-full border px-7 py-3.5 text-sm font-semibold"
              style={{ borderColor: Brand.onDarkBorder, color: Brand.onDark, background: "transparent" }}
            >
              Entrar
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const [supportOpen, setSupportOpen] = useState(false)
  const [supportMessage, setSupportMessage] = useState("")
  const supportEmail = "suportemarkly@gmail.com.br"
  const supportHref = `mailto:${supportEmail}?subject=${encodeURIComponent("Suporte Markly")}&body=${encodeURIComponent(supportMessage || "Olá, preciso de suporte com o Markly.")}`

  return (
    <>
      <footer id="contato" className="scroll-mt-[112px] border-t px-5 py-12 md:px-8" style={{ background: Brand[950], borderColor: Brand.onDarkBorder }}>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1fr] md:items-start">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span
                className="inline-flex shrink-0 items-center justify-center rounded-full"
                style={{ width: 40, height: 40, background: "#FFFFFF" }}
              >
                <BrandMark size={28} />
              </span>
              <span className="text-xl font-semibold" style={{ color: Brand.onDark }}>Markly</span>
            </div>
            <p className="max-w-[280px] text-sm leading-6" style={{ color: Brand.onDarkMuted }}>Seu painel digital para organizar leads, clientes e agenda.</p>
          </div>

          <div>
            <div className="mb-4 text-[12px] font-semibold" style={{ color: Brand.onDark }}>Navegação</div>
            <nav className="flex flex-wrap gap-x-5 gap-y-3">
              {[
                { label: "Produto", href: "#produto" },
                { label: "Recursos", href: "#recursos" },
                { label: "Preços", href: "#precos" },
                { label: "FAQ", href: "#faq" },
              ].map(({ label, href }) => (
                <a key={label} href={href} className="text-sm transition-colors duration-200" style={{ color: Brand.onDarkMuted }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = Brand.onDark)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = Brand.onDarkMuted)}>{label}</a>
              ))}
            </nav>
          </div>

          <div>
            <div className="mb-4 text-[12px] font-semibold" style={{ color: Brand.onDark }}>Suporte e créditos</div>
            <div className="flex flex-col gap-2 text-sm" style={{ color: Brand.onDarkMuted }}>
              <a href={`mailto:${supportEmail}`} className="transition-colors duration-200 hover:text-[#EAF6F0]">{supportEmail}</a>
              <a href="https://brunosouza.dev.br" target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-[#EAF6F0]">
                Desenvolvido por Bruno Souza
              </a>
              <button
                type="button"
                className="mt-2 inline-flex w-fit items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200"
                style={{ borderColor: Brand.onDarkBorder, color: Brand.onDark, background: Brand.onDarkCard }}
                onClick={() => setSupportOpen(true)}
              >
                Abrir SAC
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t pt-6 text-[12px] md:flex-row md:items-center md:justify-between" style={{ borderColor: Brand.onDarkBorder, color: Brand.onDarkFaint }}>
          <span>© 2026 Markly. Todos os direitos reservados.</span>
          <a href="https://brunosouza.dev.br" target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-[#EAF6F0]">brunosouza.dev.br</a>
        </div>
      </footer>

      {supportOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center px-5" role="dialog" aria-modal="true" aria-label="SAC Markly">
          <button
            type="button"
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.55)" }}
            onClick={() => setSupportOpen(false)}
            aria-label="Fechar SAC"
          />
          <div className="relative w-full max-w-lg rounded-[24px] border p-6" style={{ background: T.card, borderColor: Brand.border, boxShadow: "0 30px 100px rgba(0,0,0,0.65)" }}>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <BrandMark size={22} />
                  <h3 className="text-lg font-semibold" style={{ color: T.text }}>SAC Markly</h3>
                </div>
                <p className="text-sm leading-6" style={{ color: T.muted }}>Descreva sua dúvida ou problema. O botão abre seu email com a mensagem pronta para envio.</p>
              </div>
              <button type="button" className="rounded-full p-2" style={{ color: T.muted }} onClick={() => setSupportOpen(false)} aria-label="Fechar SAC">
                <X size={18} />
              </button>
            </div>
            <textarea
              value={supportMessage}
              onChange={(e) => setSupportMessage(e.target.value)}
              rows={6}
              className="w-full resize-none rounded-[16px] border p-4 text-sm outline-none"
              style={{ background: T.bgSec, borderColor: T.border, color: T.text }}
              placeholder="Escreva sua mensagem para o suporte..."
            />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px]" style={{ color: T.muted }}>{supportEmail}</span>
              <a
                href={supportHref}
                className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                style={{ background: Brand[800], color: "#FFFFFF" }}
                onClick={() => setSupportOpen(false)}
              >
                Enviar email <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const h = () => setHash(window.location.hash)
    window.addEventListener("hashchange", h)
    return () => window.removeEventListener("hashchange", h)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  const authMode = hash.startsWith("#/cadastro") ? "cadastro" : hash.startsWith("#/login") ? "login" : null
  const isDevDashboard = hash.startsWith("#/painel")

  useLayoutEffect(() => {
    if (isDevDashboard || authMode) return
    const root = document.documentElement
    // Landing uses light-first tokens; dark sections paint brand surfaces locally.
    root.dataset.marklyTheme = "light"
    root.classList.remove("dark")
    return () => {
      delete root.dataset.marklyTheme
      root.classList.remove("dark")
    }
  }, [isDevDashboard, authMode])

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", background: Brand.bg, minHeight: "100vh", color: Brand.text }}>
      <style>{`
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(20,92,70,0.35); border-radius: 3px; }

        .landing-nav-shell { top: 12px; transform: translateX(-50%); }
        @media (min-width: 768px) { .landing-nav-shell { top: 16px; } }

        .landing-nav-pill {
          position: relative;
          display: flex;
          align-items: center;
          height: 56px;
          padding: 0 8px 0 14px;
          border-radius: 999px;
          background: #FFFFFF;
          border: 1px solid #DFE9E4;
          box-shadow: 0 8px 28px rgba(11, 61, 46, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
          animation: landing-nav-in 520ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
          transition: height 300ms ease, box-shadow 300ms ease, transform 300ms ease;
        }
        @media (min-width: 1024px) {
          .landing-nav-pill { height: 68px; padding: 0 10px 0 16px; }
        }
        .landing-nav-pill[data-scrolled="true"] {
          height: 52px;
          transform: scale(0.992);
          box-shadow: 0 14px 36px rgba(11, 61, 46, 0.12), 0 2px 8px rgba(15, 23, 42, 0.05);
        }
        @media (min-width: 1024px) {
          .landing-nav-pill[data-scrolled="true"] { height: 60px; }
        }

        @keyframes landing-nav-in {
          from { opacity: 0; transform: translateY(-10px) scale(0.985); }
          to { opacity: 1; transform: none; }
        }

        .landing-nav-link {
          border-radius: 999px;
          padding: 8px 12px;
          font-size: 14px;
          font-weight: 500;
          line-height: 1;
          white-space: nowrap;
          color: #53625B;
          transition: background-color 180ms ease, color 180ms ease;
        }
        .landing-nav-link:hover { background: #EAF6F0; color: #17211D; }
        .landing-nav-link:focus-visible,
        .landing-nav-cta:focus-visible,
        .landing-nav-menu-btn:focus-visible,
        .landing-nav-menu-link:focus-visible {
          outline: 2px solid #145C46;
          outline-offset: 2px;
        }

        .landing-nav-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 999px;
          padding: 9px 16px;
          font-size: 14px;
          font-weight: 600;
          line-height: 1;
          white-space: nowrap;
          background: #145C46;
          color: #FFFFFF;
          transition: background-color 180ms ease;
        }
        .landing-nav-cta:hover { background: #0B3D2E; }
        .landing-nav-cta-block { width: 100%; padding: 12px 16px; }

        .landing-nav-menu-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 999px;
          border: 1px solid #DFE9E4;
          background: #F7FAF8;
          color: #0B3D2E;
        }
        @media (min-width: 1024px) {
          .landing-nav-menu-btn {
            display: none;
          }
          .landing-nav-menu {
            display: none;
          }
        }

        .landing-nav-menu {
          margin-top: 8px;
          padding: 8px;
          border-radius: 22px;
          background: #FFFFFF;
          border: 1px solid #DFE9E4;
          box-shadow: 0 16px 40px rgba(11, 61, 46, 0.10);
        }
        .landing-nav-menu-link {
          display: block;
          border-radius: 14px;
          padding: 12px 14px;
          font-size: 15px;
          font-weight: 500;
          color: #17211D;
        }
        .landing-nav-menu-link:hover { background: #EAF6F0; }
      `}</style>
      {isDevDashboard ? (
        <DevDashboard />
      ) : authMode ? (
        <AuthPage mode={authMode} />
      ) : (
        <>
          <Header />
          <main>
            <HeroSection />
            <ProblemSection />
            <ProductSection />
            <WorkflowSection />
            <InterfaceShowcaseSection />
            <ForWhomSection />
            <DifferentialsSection />
            <PricingShowcaseSection />
            <FAQSection />
            <CTASection />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
