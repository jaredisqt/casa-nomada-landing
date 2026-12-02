"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import { m, type Variants } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
} from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { useVariableProximity } from "@/components/motion/useVariableProximity";

const HERO_LINES: { word: string; accent?: boolean }[][] = [
  [{ word: "Hagamos" }, { word: "ruido" }],
  [{ word: "con" }, { word: "propósito.", accent: true }],
];

const SERVICE_OPTIONS = [
  { id: "estrategia", label: "Estrategia Digital" },
  { id: "branding", label: "Branding & Identidad" },
  { id: "contenido", label: "Creación de Contenido" },
  { id: "ads", label: "Campañas de Ads" },
  { id: "desarrollo", label: "Desarrollo Web UI/UX" },
] as const;

const FAQ_ITEMS = [
  {
    q: "¿Trabajan por proyecto único o mediante iguala mensual?",
    a: "Ambas modalidades. Proyectos fundacionales como Branding o Desarrollo Web suelen trabajarse por alcance cerrado (4 a 8 semanas), mientras que Creación de Contenido, Estrategia continua y Campañas de Ads operan como célula mensual integrada a tu marca.",
  },
  {
    q: "¿Atienden marcas fuera de Villahermosa y Monterrey?",
    a: "Sí. Operamos presencialmente en Villahermosa y Monterrey para rodajes y sesiones de inmersión, y colaboramos de forma híbrida o remota con marcas en toda la República Mexicana y Estados Unidos.",
  },
  {
    q: "¿Qué ocurre después de enviar este formulario?",
    a: "Revisamos tu mensaje personalmente en menos de 24 horas hábiles y agendamos una llamada breve de diagnóstico (25 minutos) para entender tus objetivos comerciales antes de presentarte una propuesta a medida.",
  },
  {
    q: "¿En cuánto tiempo podemos arrancar un proyecto nuevo?",
    a: "Normalmente iniciamos fase de descubrimiento dentro de los 5 a 10 días hábiles posteriores a la aprobación de propuesta, cuidando dedicar atención real a un número selecto de marcas simultáneamente.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.016, delayChildren: 0.08 } },
};

const charVariants: Variants = {
  hidden: { y: "115%", rotate: 3, opacity: 0 },
  visible: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

function linkErrorAria(el: HTMLElement, shown: boolean) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length > 0) {
    el.setAttribute("aria-describedby", ids.join(" "));
  } else {
    el.removeAttribute("aria-describedby");
  }
}

export default function Contacto() {
  const heroRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [defaultMessage, setDefaultMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success">("idle");

  usePointerParallax(heroRef);
  useVariableProximity(heroRef);

  // Pre-selección contextual desde /servicios?servicio=... o /clientes?proyecto=...
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const srv = params.get("servicio");
    const proy = params.get("proyecto");

    const updates: (() => void)[] = [];
    if (srv && SERVICE_OPTIONS.some((o) => o.id === srv)) {
      updates.push(() =>
        setSelectedServices((prev) => (prev.includes(srv) ? prev : [...prev, srv])),
      );
    }
    if (proy) {
      updates.push(() =>
        setDefaultMessage(
          (prev) => prev || `Hola, vimos el caso "${proy}" y nos gustaría explorar un proyecto similar.`,
        ),
      );
    }
    if (updates.length > 0) {
      const id = requestAnimationFrame(() => updates.forEach((fn) => fn()));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  // Sincronización de validación diferida (:user-invalid + fallback WeakMap + ARIA live)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports?.("selector(:user-invalid)");
    const dirtyMap = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const announceFieldError = (
      control: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    ) => {
      const errorId = control.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const labelText = control.labels?.[0]?.textContent?.replace(/\*/g, "").trim() ?? "";
      const msg = errorNode.textContent?.trim() ?? "";
      clearTimeout(announceTimer);
      announcerRef.current.textContent = "";
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText ? `${labelText}: ${msg}` : msg;
        }
      }, 500);
    };

    const syncField = (
      target: EventTarget | null,
      announce = false,
      forceDirty = false,
    ) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement
        )
      ) {
        return;
      }

      let isUserInvalid = false;
      if (supportsUserInvalid) {
        isUserInvalid = target.matches(":user-invalid");
      } else {
        const state = dirtyMap.get(target) ?? { interacted: false, blurred: false };
        if (forceDirty) {
          state.interacted = true;
          state.blurred = true;
          dirtyMap.set(target, state);
        }
        isUserInvalid = state.interacted && state.blurred && !target.validity.valid;
        target.classList.toggle("user-invalid-fallback", isUserInvalid);
      }

      target.setAttribute("aria-invalid", isUserInvalid ? "true" : "false");
      linkErrorAria(target, isUserInvalid);

      if (isUserInvalid && announce) {
        announceFieldError(target);
      }
    };

    const controls = form.querySelectorAll("input, textarea, select");
    controls.forEach((el) => el.setAttribute("aria-invalid", "false"));

    const onInput = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        const prev = dirtyMap.get(e.target) ?? { interacted: false, blurred: false };
        prev.interacted = true;
        dirtyMap.set(e.target, prev);
      }
      syncField(e.target, false);
    };

    const onBlur = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        const prev = dirtyMap.get(e.target) ?? { interacted: false, blurred: false };
        prev.blurred = true;
        dirtyMap.set(e.target, prev);
      }
      syncField(e.target, true);
    };

    const onInvalid = (e: Event) => {
      syncField(e.target, false, true);
    };

    form.addEventListener("input", onInput);
    form.addEventListener("blur", onBlur, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("input", onInput);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("info@casanomada.com.mx");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignora si el navegador bloquea clipboard sin permisos
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    // Honeypot anti-spam
    const formData = new FormData(form);
    if (formData.get("company_website")) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setSubmitState("submitting");
    setTimeout(() => {
      setSubmitState("success");
    }, 550);
  };

  return (
    <div className="w-full">
      {/* Región aria-live única para anunciar errores de campo tras interacción */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {/* ─── 1. HERO DE CONTACTO (SIN MARQUEE) ─── */}
      <section
        ref={heroRef}
        id="contacto-hero"
        className="relative w-full pt-6 sm:pt-10 lg:pt-12 pb-14 lg:pb-20 border-b border-[var(--border)] overflow-x-clip"
      >
        <div className="hero-cursor-glow" aria-hidden="true" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 lg:mb-14 border-b border-[var(--border)] text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2.5 text-[var(--text-primary)] font-medium">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              Contacto &amp; Nuevos Proyectos
            </span>
            <span>(01) — Hablemos de tu marca</span>
          </div>

          <m.h1
            aria-label="Hagamos ruido con propósito."
            variants={headingVariants}
            initial="hidden"
            animate="visible"
            className="font-bricolage font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] tracking-tight leading-[0.94] text-[var(--text-primary)] select-none max-w-5xl"
          >
            {HERO_LINES.map((line, l) => (
              <span key={l} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                {line.map(({ word, accent }, w) => {
                  const base = accent ? 300 : 800;
                  return (
                    <Fragment key={word}>
                      <span
                        className={`inline-block whitespace-nowrap ${
                          accent ? "italic font-light text-[var(--accent)]" : ""
                        }`}
                        style={{ "--base-w": base } as CSSProperties}
                      >
                        {Array.from(word).map((char, c) => (
                          <m.span
                            key={c}
                            variants={charVariants}
                            data-hero-char
                            data-base-w={base}
                            className="inline-block"
                          >
                            {char}
                          </m.span>
                        ))}
                      </span>
                      {w < line.length - 1 ? " " : null}
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </m.h1>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Ya sea que busques lanzar una marca desde cero, elevar tu dirección visual o escalar
              ventas digitales — somos todo oídos.
            </p>

            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)] shadow-xs">
              <Clock className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              Respuesta en menos de 24 h hábiles
            </span>
          </div>
        </div>
      </section>

      {/* ─── 2. CORREO DIRECTO + FORMULARIO DE PROYECTO ─── */}
      <section aria-labelledby="project-builder-heading" className="py-16 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Columna izquierda: Correo directo y Redes (sin bloques de ciudades debajo) */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28 motion-reduce:lg:static">
              <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] p-7 sm:p-8 shadow-sm">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--text-muted)] block mb-3">
                  Contacto directo
                </span>
                <a
                  href="mailto:info@casanomada.com.mx"
                  data-cursor="Escribir"
                  className="font-bricolage font-bold text-xl sm:text-2xl text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors break-all inline-flex items-center gap-2.5"
                >
                  <Mail className="w-5 h-5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                  info@casanomada.com.mx
                </a>

                <div className="mt-5 pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[var(--text-secondary)]">
                    ¿Prefieres escribir desde tu cliente de correo?
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar correo</span>
                      </>
                    )}
                  </button>
                </div>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? "Correo copiado al portapapeles" : ""}
                </span>
              </div>

              {/* Redes sociales */}
              <div className="flex flex-wrap items-center gap-3">
                {[
                  {
                    label: "Instagram",
                    href: "https://www.instagram.com/casanomadamx",
                  },
                  {
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/company/casa-nomada-mx/",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor={social.label}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] border border-[var(--border)] bg-white text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Columna derecha: Formulario Project Builder */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl lg:rounded-[2.5rem] bg-[var(--bg-card)] border border-[var(--border)] p-6 sm:p-10 lg:p-14 shadow-xl shadow-black/[0.03] relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-60"
                  aria-hidden="true"
                />

                <div className="mb-8">
                  <h2
                    id="project-builder-heading"
                    className="font-bricolage font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[var(--text-primary)] mb-2"
                  >
                    Cuéntanos sobre tu proyecto
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    Los campos marcados con <span aria-hidden="true">*</span> son obligatorios. Toma
                    menos de un minuto.
                  </p>
                </div>

                {submitState === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-3xl bg-[var(--accent-light)] border border-[var(--accent)]/25 p-8 sm:p-10 text-center flex flex-col items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shadow-md">
                      <Check className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <h3 className="font-bricolage font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
                      ¡Mensaje recibido!
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
                      Gracias por escribirnos. Nuestro equipo revisará los detalles de tu marca y te
                      contactará en menos de 24 horas hábiles.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitState("idle");
                        formRef.current?.reset();
                        setSelectedServices([]);
                      }}
                      className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] border border-[var(--border)] bg-white text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    method="POST"
                    action="/contacto"
                    noValidate={false}
                    aria-labelledby="project-builder-heading"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-7"
                  >
                    {/* Honeypot oculto a tecnologías asistivas y teclado */}
                    <div className="visually-hidden" aria-hidden="true">
                      <label htmlFor="company-website">Sitio web interno</label>
                      <input
                        type="text"
                        id="company-website"
                        name="company_website"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* 1. Nombre completo */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
                      >
                        Nombre completo <span aria-hidden="true" className="text-[var(--accent)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        enterKeyHint="next"
                        placeholder="Ej. Sofía Garza"
                        data-error="contact-name-error"
                        className="form-control-editorial w-full rounded-2xl border border-[#B8B1A6] bg-[var(--bg-primary)]/70 px-4 py-3.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] transition-colors"
                      />
                      <div
                        id="contact-name-error"
                        className="field-error-msg items-center gap-1.5 text-xs font-medium text-[#B42318] mt-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" role="img" aria-label="Error" />
                        <span>Por favor ingresa tu nombre completo (mínimo 2 caracteres).</span>
                      </div>
                    </div>

                    {/* 2. Correo electrónico */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
                      >
                        Correo electrónico <span aria-hidden="true" className="text-[var(--accent)]">*</span>
                      </label>
                      <span id="contact-email-hint" className="text-xs text-[var(--text-muted)]">
                        Formato: nombre@tuempresa.com
                      </span>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        aria-describedby="contact-email-hint"
                        data-error="contact-email-error"
                        placeholder="nombre@tuempresa.com"
                        className="form-control-editorial w-full rounded-2xl border border-[#B8B1A6] bg-[var(--bg-primary)]/70 px-4 py-3.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] transition-colors"
                      />
                      <div
                        id="contact-email-error"
                        className="field-error-msg items-center gap-1.5 text-xs font-medium text-[#B42318] mt-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" role="img" aria-label="Error" />
                        <span>Ingresa un correo electrónico válido en el formato nombre@dominio.com.</span>
                      </div>
                    </div>

                    {/* 3. Teléfono / WhatsApp (opcional) */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
                      >
                        Teléfono o WhatsApp{" "}
                        <span className="font-normal normal-case tracking-normal text-[var(--text-muted)]">
                          (opcional)
                        </span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        enterKeyHint="next"
                        placeholder="+52 81 1234 5678"
                        className="form-control-editorial w-full rounded-2xl border border-[#B8B1A6] bg-[var(--bg-primary)]/70 px-4 py-3.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] transition-colors"
                      />
                    </div>

                    {/* 4. Etiquetas de disciplinas con contorno amplio, lectura clara y checkbox alineado */}
                    <fieldset className="border-0 p-0 m-0">
                      <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] mb-3.5">
                        ¿Qué disciplinas te interesan?{" "}
                        <span className="font-normal normal-case tracking-normal text-[var(--text-muted)]">
                          (puedes elegir varias)
                        </span>
                      </legend>
                      <div className="flex flex-wrap gap-3 sm:gap-3.5">
                        {SERVICE_OPTIONS.map((opt) => {
                          const checked = selectedServices.includes(opt.id);
                          const inputId = `srv-pill-${opt.id}`;
                          return (
                            <label
                              key={opt.id}
                              htmlFor={inputId}
                              className={`inline-flex items-center gap-3.5 min-h-[52px] px-5 sm:px-6 py-3.5 rounded-full border-2 text-sm sm:text-[15px] leading-none cursor-pointer select-none transition-all duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#475C4D] ${
                                checked
                                  ? "bg-[#EDF2EE] border-[#475C4D] text-[#1A1A1A] font-semibold shadow-xs"
                                  : "bg-white border-[#B8B1A6] text-[#1A1A1A] font-medium hover:border-[#475C4D] hover:bg-[#FAF8F5]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                id={inputId}
                                name="services"
                                value={opt.id}
                                checked={checked}
                                onChange={() => toggleService(opt.id)}
                                className="w-4 h-4 m-0 shrink-0 rounded accent-[#475C4D] cursor-pointer"
                              />
                              <span>{opt.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* 5. Mensaje */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-message"
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
                      >
                        Sobre tu marca y objetivos{" "}
                        <span aria-hidden="true" className="text-[var(--accent)]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        minLength={10}
                        defaultValue={defaultMessage}
                        data-error="contact-message-error"
                        placeholder="Cuéntanos qué construyes, tus metas para los próximos meses y fechas ideales..."
                        className="form-control-editorial w-full rounded-2xl border border-[#B8B1A6] bg-[var(--bg-primary)]/70 px-4 py-3.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] transition-colors resize-y"
                      />
                      <div
                        id="contact-message-error"
                        className="field-error-msg items-center gap-1.5 text-xs font-medium text-[#B42318] mt-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" role="img" aria-label="Error" />
                        <span>Cuéntanos brevemente sobre tu proyecto (al menos 10 caracteres).</span>
                      </div>
                    </div>

                    {/* Botón primario de envío con etiqueta única + nota de privacidad */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <Magnetic className="inline-flex">
                        <button
                          type="submit"
                          disabled={submitState === "submitting"}
                          data-cursor="Enviar"
                          className="inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-white px-9 py-4 rounded-full text-sm sm:text-base font-semibold hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/25 active:scale-[0.97] disabled:opacity-70 transition-all duration-200 cursor-pointer group"
                        >
                          <span>
                            {submitState === "submitting"
                              ? "Enviando propuesta..."
                              : "Agendar conversación"}
                          </span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </button>
                      </Magnetic>

                      <p className="text-xs text-[var(--text-muted)] max-w-xs">
                        Tus datos son confidenciales; jamás enviamos spam ni compartimos tu
                        información.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. PREGUNTAS FRECUENTES CON AMPLIO ESPACIO INFERIOR ─── */}
      <section
        aria-labelledby="contacto-faq-heading"
        className="pt-20 pb-36 sm:pb-44 lg:pt-28 lg:pb-52 border-t border-[var(--border)] bg-[var(--bg-secondary)]/35"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-3">
              <span className="w-6 h-px bg-[var(--accent)]" />
              (02) · Preguntas Frecuentes
            </span>
            <h2
              id="contacto-faq-heading"
              className="font-bricolage font-extrabold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]"
            >
              Antes de arrancar
            </h2>
          </div>

          <div className="editorial-accordion border-t border-[var(--border)]">
            {FAQ_ITEMS.map((faq) => (
              <details key={faq.q}>
                <summary className="font-bricolage font-bold text-lg sm:text-xl text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors">
                  {faq.q}
                </summary>
                <div className="pb-6 pl-7 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
