// Datos oficiales: mismos enlaces en web, Maps y redes
export const MAPS_CID = '4455837891401584152'
const COORDS = '25.7612209,-80.3577321'
const ADDRESS = encodeURIComponent('9980 SW 8th St, Miami, FL 33174')

// Los enlaces para llegar usan la dirección y no la ficha: Google sigue mostrando
// la ubicación anterior (Westar) hasta que se verifique la mudanza.
export const LINKS = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS}`,
  mapsAddress: `https://www.google.com/maps/search/?api=1&query=${ADDRESS}`,
  mapsListing: `https://www.google.com/maps?cid=${MAPS_CID}`,
  mapsEmbed: `https://www.google.com/maps?q=${ADDRESS}&output=embed`,
  appleMaps: `https://maps.apple.com/?q=JMG+Carwash&ll=${COORDS}`,
  waze: `https://waze.com/ul?ll=${COORDS}&navigate=yes`,
  phone: 'tel:+17863372240', // principal: el que más debe resaltar
  facebook: 'https://www.facebook.com/jmgcarwashmiami/',
  instagram: 'https://www.instagram.com/jmgcarwashmiami/',
} as const

// Número secundario: solo WhatsApp
export const WHATSAPP_PHONE = '(305) 992-9248'

export function whatsappUrl(message: string) {
  return `https://wa.me/13059929248?text=${encodeURIComponent(message)}`
}
