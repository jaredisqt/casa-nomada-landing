import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  label: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const QUICK_LINKS: FooterLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Clientes", href: "/clientes" },
  { label: "Contacto", href: "/contacto" },
];

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/casanomadamx",
    icon: InstagramIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/casa-nomada-mx/",
    icon: LinkedinIcon,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[var(--border)] mt-0 bg-[var(--bg-primary)]">
      {/* Monumental Official Brand Wordmark: CN_Logotipo 8 (1) */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-12 lg:pt-16 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <Link href="/" prefetch={false} aria-label="Casa Nómada — Volver al inicio" className="inline-block">
          <BrandMark
            variant="logotipo"
            alt="Logotipo oficial Casa Nómada"
            className="h-20 sm:h-28 md:h-36 lg:h-44 w-auto"
          />
        </Link>

        <div className="flex items-center gap-3 pb-2">
          <span className="font-awesome-serif italic text-lg sm:text-xl text-[var(--accent)]">
            Célula creativa independiente
          </span>
          <BrandMark variant="isotipo-star" decorative className="w-5 h-5 opacity-80" />
        </div>
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-12 lg:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pt-8 border-t border-[var(--border)]">
          {/* Column 1: Brand summary + C.N. compact mark */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <BrandMark variant="isotipo-compact" decorative className="h-6 w-auto" />
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-[var(--text-secondary)]">
              Una célula creativa basada en Villahermosa y Monterrey, estructurando marcas de
              hospitalidad y comercio premium.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bricolage font-bold text-xs uppercase tracking-[0.2em] mb-5 text-[var(--text-primary)]">
              Navegación
            </h4>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="text-sm transition-colors text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-bricolage font-bold text-xs uppercase tracking-[0.2em] mb-5 text-[var(--text-primary)]">
              Contacto
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:info@casanomada.com.mx"
                  className="text-sm transition-colors text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  info@casanomada.com.mx
                </a>
              </li>
              <li className="text-sm text-[var(--text-secondary)]">Villahermosa, Tabasco</li>
              <li className="text-sm text-[var(--text-secondary)]">Monterrey, Nuevo León</li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="font-bricolage font-bold text-xs uppercase tracking-[0.2em] mb-5 text-[var(--text-primary)]">
              Síguenos
            </h4>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-[var(--border)] bg-white/60 flex items-center justify-center transition-all duration-300 text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] hover:scale-105"
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar with C ——— N connector isotipo */}
        <div className="mt-12 pt-7 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © {currentYear} Casa Nómada. Todos los derechos reservados.
          </p>
          <div className="inline-flex items-center gap-2.5 text-xs text-[var(--text-primary)] font-medium">
            <span>Villahermosa</span>
            <BrandMark variant="isotipo-connector" decorative className="h-3.5 w-auto opacity-75" />
            <span>Monterrey</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
