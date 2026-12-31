"use client";

import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

interface WhatsAppLinkProps {
  location: string;
  label: string;
  fault?: string;
  className?: string;
  id?: string;
}

export function WhatsAppLink({
  location,
  label,
  fault,
  className = "",
  id,
}: WhatsAppLinkProps) {
  return (
    <a
      id={id}
      href={buildWhatsAppUrl({ fault })}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location, fault)}
      className={className}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
