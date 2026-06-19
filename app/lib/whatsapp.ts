import type { CartItem } from "../types"

export const WHATSAPP_NUMBERS = {
  nikants: "528143021230",
  blue: "528134417627",
}

export function formatWhatsAppMessage(
  items: CartItem[],
  total: number
): string {
  const lines = items.map(
    (item, i) =>
      `${i + 1}. ${item.product.name} x${item.quantity} = $${(
        item.product.price * item.quantity
      ).toLocaleString()} MXN`
  )

  return [
    "🟢 *Nuevo Pedido - Nikants* 🟢",
    "",
    ...lines,
    "",
    `━━━━━━━━━━━━━━━━━━━`,
    `*Total: $${total.toLocaleString()} MXN*`,
    `━━━━━━━━━━━━━━━━━━━`,
    "",
    "¡Gracias por tu pedido! 🐜",
  ].join("\n")
}
