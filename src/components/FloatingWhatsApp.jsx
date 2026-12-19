import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { gerarLinkWhatsApp } from '../utils/format';

export default function FloatingWhatsApp({ loja }) {
  const url = gerarLinkWhatsApp(
    loja.whatsapp,
    `Olá, ${loja.nome}! Gostaria de atendimento sobre as peças do catálogo.`
  );

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp da ${loja.nome}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-6 z-30 group inline-flex items-center gap-2.5 bg-white hover:bg-brand text-ink hover:text-white border border-gold/70 hover:border-brand px-4 py-3 rounded-full shadow-[0_14px_34px_-12px_rgba(28,25,23,0.28)] transition-colors duration-300"
    >
      <MessageCircle className="w-5 h-5 text-brand group-hover:text-white transition-colors" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] font-semibold">
        WhatsApp
      </span>
    </motion.a>
  );
}
