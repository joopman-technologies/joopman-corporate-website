import { WHATSAPP_NUMBER } from '../lib/siteConfig';

interface WhatsAppButtonProps {
  /** Message pre-filled in WhatsApp. */
  message?: string;
  className?: string;
}

/**
 * "Chat on WhatsApp" button for the Contact page.
 * Renders nothing until WHATSAPP_NUMBER is set in src/lib/siteConfig.ts.
 */
export function WhatsAppButton({
  message = 'Hello JOOPMAN, I would like to discuss a project.',
  className = '',
}: WhatsAppButtonProps) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, '');
  if (!digits) return null;

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`jm-btn inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#25D366] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#1EBE5A] ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
