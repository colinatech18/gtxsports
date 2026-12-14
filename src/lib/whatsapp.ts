/**
 * Mantém o número do link do WhatsApp e troca apenas a mensagem pré-preenchida.
 */
export function waWithMessage(url: string, message: string): string {
  const base = url.split("?")[0];
  return `${base}?text=${encodeURIComponent(message)}`;
}
