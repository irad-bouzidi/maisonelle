"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** No backend: the form prepares a WhatsApp message. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 5) {
      setError("Please write your message.");
      return;
    }
    setError(null);
    const text = `Hello Maisonelle,${name.trim() ? ` this is ${name.trim()}.` : ""}\n\n${message.trim()}`;
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div>
        <Label htmlFor="contact-name">Your name</Label>
        <Input
          id="contact-name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <Label htmlFor="contact-message" required>
          Message
        </Label>
        <Textarea
          id="contact-message"
          rows={5}
          value={message}
          required
          aria-required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "contact-error" : undefined}
          onChange={(e) => setMessage(e.target.value)}
        />
        {error && (
          <p id="contact-error" role="alert" className="mt-1.5 text-xs text-danger">
            {error}
          </p>
        )}
      </div>
      <Button type="submit" className="w-fit">
        <WhatsAppIcon className="size-4" /> Send on WhatsApp
      </Button>
    </form>
  );
}
