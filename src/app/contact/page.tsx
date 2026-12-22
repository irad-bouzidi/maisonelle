import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/content/ContactForm";
import { ContentPage } from "@/components/content/ContentPage";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Contact | Maisonelle",
  description:
    "Contact Maisonelle on WhatsApp, by phone, email or Instagram for orders, beauty advice and custom personalized creations.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const rows = [
    contact.phone && {
      icon: Phone,
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
    },
    contact.email && {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    contact.instagram && {
      icon: InstagramIcon,
      label: "Instagram",
      value: `@${contact.instagram.replace(/\/+$/, "").split("/").pop()}`,
      href: contact.instagram,
    },
    contact.address && { icon: MapPin, label: "Address", value: contact.address },
    contact.hours && { icon: Clock, label: "Hours", value: contact.hours },
  ].filter(Boolean) as {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    value: string;
    href?: string;
  }[];

  return (
    <ContentPage
      title="Contact us"
      intro="The quickest way to reach us is WhatsApp: for orders, beauty advice or a custom creation, a real person will answer."
      path="/contact"
    >
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-control bg-[#1f7a4d] px-6 text-sm font-medium text-white hover:bg-[#19653f]"
          >
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
          </a>
          <dl className="mt-8 space-y-4 text-sm">
            {rows.map((row) => (
              <div key={row.label} className="flex items-start gap-3">
                <row.icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-text-muted">{row.label}</dt>
                  <dd>
                    {row.href ? (
                      <a
                        href={row.href}
                        className="underline-offset-4 hover:underline"
                        {...(row.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-card border border-border bg-surface p-6">
          <h2 className="mb-4 text-h3">Send us a message</h2>
          <ContactForm />
        </div>
      </div>
    </ContentPage>
  );
}
