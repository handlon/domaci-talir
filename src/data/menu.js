// UKÁZKOVÉ MENU — ceny a položky jsou ilustrativní placeholdery.
// >>> Nahraďte skutečnou nabídkou a cenami. <<<
// Čísla u položek = kódy alergenů dle přílohy č. 1 nařízení EU č. 1169/2011.

export const menuCategories = [
  {
    id: 'snidane',
    label: 'Snídaně',
    note: 'Podáváme denně 10:00 – 12:00',
    items: [
      {
        name: 'Domácí vajíčková benedikta',
        desc: 'Sázená vejce, holandská omáčka, čerstvá bylinková bageta',
        price: '169',
        allergens: '1, 3, 7',
        tag: 'Oblíbené',
      },
      {
        name: 'Ovesná kaše s pečeným jablkem',
        desc: 'Skořice, karamelizované ořechy, javorový sirup',
        price: '129',
        allergens: '1, 8',
        tag: 'Vege',
      },
      {
        name: 'Avokádový toast',
        desc: 'Kváskový chléb, avokádo, ředkev, pošírované vejce',
        price: '159',
        allergens: '1, 3',
        tag: 'Vege',
      },
      {
        name: 'Croissant s máslem a domácí marmeládou',
        desc: 'Poctivé máslo, sezónní ovocná marmeláda',
        price: '79',
        allergens: '1, 3, 7',
      },
    ],
  },
  {
    id: 'brunch',
    label: 'Brunch',
    note: 'Víkendový brunch 10:00 – 14:00',
    items: [
      {
        name: 'Talíř Domácí Talíř',
        desc: 'Míchaná vejce, slanina, grilovaná rajčata, avokádo, pečivo',
        price: '229',
        allergens: '1, 3, 7',
        tag: 'Signature',
      },
      {
        name: 'Shakshuka',
        desc: 'Vejce pošírovaná v rajčatové omáčce, feta, koriandr, chléb',
        price: '189',
        allergens: '1, 3, 7',
        tag: 'Vege',
      },
      {
        name: 'Panini s pečenou zeleninou',
        desc: 'Cuketa, lilek, kozí sýr, pesto',
        price: '169',
        allergens: '1, 7',
        tag: 'Vege',
      },
    ],
  },
  {
    id: 'kava',
    label: 'Káva & nápoje',
    note: 'Výběrová zrna, pražená lokálně',
    items: [
      { name: 'Espresso', desc: 'Dvojité, výběrová zrna', price: '55', allergens: '' },
      { name: 'Flat white', desc: 'Sametová mikropěna', price: '75', allergens: '7' },
      { name: 'Cappuccino', desc: 'Klasika s poctivou pěnou', price: '69', allergens: '7' },
      {
        name: 'Domácí limonáda',
        desc: 'Sezónní příchuť — zeptejte se obsluhy',
        price: '79',
        allergens: '',
        tag: 'Sezónní',
      },
      { name: 'Matcha latte', desc: 'Prémiová matcha, ovesné mléko', price: '89', allergens: '' },
      { name: 'Horká čokoláda', desc: 'Belgická čokoláda, šlehačka', price: '89', allergens: '7' },
    ],
  },
  {
    id: 'hlavni',
    label: 'Hlavní jídla',
    note: 'Poctivá domácí kuchyně',
    items: [
      {
        name: 'Svíčková na smetaně',
        desc: 'Hovězí svíčková, houskový knedlík, brusinky',
        price: '229',
        allergens: '1, 3, 7, 9',
        tag: 'Klasika',
      },
      {
        name: 'Kuřecí steak s bylinkovým bramborem',
        desc: 'Grilovaná prsa, máslové brambory, sezónní salát',
        price: '219',
        allergens: '7',
      },
      {
        name: 'Rizoto s dýní a hlívou',
        desc: 'Parmezán, tymián, pražená semínka',
        price: '189',
        allergens: '7, 9',
        tag: 'Vege',
      },
      {
        name: 'Burger Domácí Talíř',
        desc: 'Hovězí, čedar, karamelizovaná cibule, hranolky',
        price: '239',
        allergens: '1, 3, 7',
        tag: 'Oblíbené',
      },
    ],
  },
  {
    id: 'dezerty',
    label: 'Dezerty',
    note: 'Pečeme každý den doma',
    items: [
      {
        name: 'Domácí cheesecake',
        desc: 'Sezónní ovoce, drobenka',
        price: '99',
        allergens: '1, 3, 7',
        tag: 'Oblíbené',
      },
      {
        name: 'Mrkvový dort',
        desc: 'Krém z mascarpone, vlašské ořechy',
        price: '95',
        allergens: '1, 3, 7, 8',
      },
      {
        name: 'Larpský perník s hruškou',
        desc: 'Teplý perník, pošírovaná hruška, zmrzlina',
        price: '109',
        allergens: '1, 3, 7',
      },
    ],
  },
]
