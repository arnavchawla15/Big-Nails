import content from '../data/content.json';

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message && message.trim().length > 0
      ? message
      : content.business.whatsappDefaultMessage
  );
  return `https://wa.me/${content.business.whatsappNumber}?text=${text}`;
}

export function isCurrentPath(currentPath: string, href: string): boolean {
  const normalize = (p: string) => (p === '/' ? '/' : p.replace(/\/+$/, ''));
  return normalize(currentPath) === normalize(href);
}
