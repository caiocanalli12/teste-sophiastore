/**
 * Formata valores monetários no padrão brasileiro.
 * Valores zerados são exibidos exatamente como "R$ 00,00" conforme especificação da loja.
 */
export function formatarPreco(valor) {
  const num = Number(valor) || 0;
  if (num === 0) {
    return 'R$ 00,00';
  }
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(num);
}

/**
 * Gera link direto para WhatsApp com mensagem pré-formatada.
 */
export function gerarLinkWhatsApp(numero, mensagem) {
  const cleanNumber = String(numero || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(mensagem);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
