import { formatPrice } from '../lib/format'

// Arma el texto del pedido a partir de las líneas reconciliadas del carrito,
// el nombre del cliente (obligatorio) y una aclaración opcional.
export function buildOrderMessage(detailedItems, total, { name, note } = {}) {
  const lines = detailedItems.map(
    (item) => `- ${item.qty}x ${item.name} - ${formatPrice(item.subtotal)}`,
  )

  let message =
    `¡Hola! Soy ${name}.\n` +
    lines.join('\n') +
    `\n\nTotal: ${formatPrice(total)}`

  const cleanNote = note?.trim()
  if (cleanNote) {
    message += `\nAclaración: ${cleanNote}`
  }

  return message
}

// Link de WhatsApp con el mensaje url-encoded (nombre y aclaración incluidos).
export function buildWhatsappUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
