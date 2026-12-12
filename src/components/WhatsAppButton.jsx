import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl, isWhatsAppConfigured } from '../config/contact'

function WhatsAppButton() {
  if (!isWhatsAppConfigured) return null

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-[#1a7a4c] text-white shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:size-13"
      aria-label="Contactar a PYP Software por WhatsApp"
    >
      <MessageCircle size={22} strokeWidth={1.8} aria-hidden="true" />
    </a>
  )
}

export default WhatsAppButton
