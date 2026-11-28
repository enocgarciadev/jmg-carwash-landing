// Datos oficiales (manual de identidad, lámina 10): mismos enlaces en web, Maps y redes
export const MAPS_CID = '4455837891401584152'
const COORDS = '25.704832,-80.3829582'
const WHATSAPP_NUMBER = '13059929248'

export const LINKS = {
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=JMG+Carwash+Corp%2C+6776+SW+117th+Ave%2C+Miami%2C+FL+33183',
  mapsListing: `https://www.google.com/maps?cid=${MAPS_CID}`,
  mapsEmbed: `https://www.google.com/maps?cid=${MAPS_CID}&output=embed`,
  appleMaps: `https://maps.apple.com/?q=JMG+Carwash&ll=${COORDS}`,
  waze: `https://waze.com/ul?ll=${COORDS}&navigate=yes`,
  phone: 'tel:+17863372240',
  facebook: 'https://www.facebook.com/jmgcarwashmiami/',
  instagram: 'https://www.instagram.com/jmgcarwashmiami/',
} as const

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
