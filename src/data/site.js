// Central business data scraped from Google Maps + placeholders for legal info.
// >>> Nahraďte hodnoty označené TODO skutečnými údaji provozovatele. <<<

export const site = {
  name: 'Domácí Talíř',
  tagline: 'Rodinná restaurace & kavárna',
  city: 'Mladá Boleslav',
  address: {
    street: 'B. Němcové 559',
    zip: '293 01',
    city: 'Mladá Boleslav II',
    country: 'Česká republika',
  },
  phone: '+420 732 311 087',
  phoneHref: 'tel:+420732311087',
  email: 'info@domacitalir.cz', // TODO: doplňte skutečný e-mail
  rating: 4.7,
  reviewsCount: 70,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dom%C3%A1c%C3%AD%20Tal%C3%AD%C5%99&query_place_id=ChIJk1OeegBVCUcRWK7mvkUvW8w',
  reservationUrl: 'https://reservation.dish.co/shortlink/342909',
  social: {
    facebook: '#', // TODO: doplňte odkaz na Facebook
    instagram: '#', // TODO: doplňte odkaz na Instagram
  },
  // Otevírací doba (dle Google Maps)
  hours: [
    { day: 'Pondělí', time: '10:00 – 21:00' },
    { day: 'Úterý', time: '10:00 – 21:00' },
    { day: 'Středa', time: '10:00 – 21:00' },
    { day: 'Čtvrtek', time: '10:00 – 21:00' },
    { day: 'Pátek', time: '10:00 – 22:00' },
    { day: 'Sobota', time: '10:00 – 22:00' },
    { day: 'Neděle', time: '10:00 – 21:00' },
  ],
  // Legal / provozovatel — PLACEHOLDERY, doplňte prosím skutečné údaje
  legal: {
    operator: '[Jméno provozovatele / název firmy]',
    ico: '[IČO]',
    dic: '[DIČ]',
    seat: '[Sídlo provozovatele]',
    registryNote:
      '[Zapsáno v obchodním rejstříku / živnostenský rejstřík — doplňte]',
  },
}

export const features = [
  { icon: 'Coffee', label: 'Výběrová káva' },
  { icon: 'Sprout', label: 'Sezónní & bio suroviny' },
  { icon: 'Dog', label: 'Pejsci vítáni' },
  { icon: 'Baby', label: 'Dětské menu & koutek' },
  { icon: 'Leaf', label: 'Vegetariánské volby' },
  { icon: 'Wifi', label: 'Wi-Fi zdarma' },
  { icon: 'CircleParking', label: 'Parkování zdarma' },
  { icon: 'Accessibility', label: 'Bezbariérový přístup' },
]
