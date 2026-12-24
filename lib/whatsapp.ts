export function whatsappLink(message: string) {
  return `https://wa.me/254725684352?text=${encodeURIComponent(message)}`
}
