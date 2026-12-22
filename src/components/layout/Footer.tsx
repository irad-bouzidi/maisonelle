import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-surface text-text mt-auto border-t">
      <Container size="wide" className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="text-text-muted mt-5 text-sm leading-relaxed">
              One house, two worlds: curated beauty and handmade, personalized gifts for life&apos;s
              special moments.
            </p>
            <ul className="text-text-muted mt-6 space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="size-4" aria-hidden="true" /> Order & chat on WhatsApp
                </a>
              </li>
              {contact.phone && (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="hover:text-text inline-flex items-center gap-2"
                  >
                    <Phone className="size-4" aria-hidden="true" /> {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-text inline-flex items-center gap-2"
                  >
                    <Mail className="size-4" aria-hidden="true" /> {contact.email}
                  </a>
                </li>
              )}
              {contact.address && (
                <li className="inline-flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden="true" /> {contact.address}
                </li>
              )}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-eyebrow text-text">{group.title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-text-muted hover:text-text">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {group.title === "Maisonelle" && (
                    <>
                      {contact.instagram && (
                        <li>
                          <a
                            href={contact.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-text inline-flex items-center gap-1.5"
                          >
                            <InstagramIcon className="size-4" aria-hidden="true" /> Instagram
                          </a>
                        </li>
                      )}
                      <li>
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-muted hover:text-text inline-flex items-center gap-1.5"
                        >
                          <WhatsAppIcon className="size-4" aria-hidden="true" /> WhatsApp
                        </a>
                      </li>
                    </>
                  )}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="border-border text-text-muted mt-14 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Beauty · Gifts · Special Moments</p>
        </div>
      </Container>
    </footer>
  );
}
