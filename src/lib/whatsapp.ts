import { siteConfig } from "@/config/site";

export interface WhatsAppMessageOptions {
  fault?: string;
  brand?: string;
  size?: string;
  area?: string;
}

export function buildWhatsAppUrl(options: WhatsAppMessageOptions = {}): string {
  const { fault, brand, size, area } = options;
  const hasSelection = Boolean(fault || brand || size || area);

  let message: string;

  if (!hasSelection) {
    message = `Hi ${siteConfig.businessName}, my TV needs repair. Can you help?`;
  } else {
    const lines = [`Hi ${siteConfig.businessName}, my TV needs repair.`];
    if (fault) lines.push(`Problem: ${fault}`);
    if (brand) lines.push(`Brand: ${brand}`);
    if (size) lines.push(`Size: ${size}`);
    lines.push(area ? `My area: ${area}` : "My area:");
    message = lines.join("\n");
  }

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
