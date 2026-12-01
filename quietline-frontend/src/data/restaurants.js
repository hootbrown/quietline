/*
 * restaurants.js
 * Information about each restaurant that uses Quietline. Right now there's
 * only one, Placibo's (a placeholder name), but keeping it in a list means
 * more restaurants can be added later without changing the pages.
 *
 * Written with help from Claude (Anthropic). Restaurant details are made up.
 */
export const restaurants = [
  {
    id: 'placibos',
    name: "Placibo's Pasta Shop",
    address: '123 Example St, Eugene, OR',
    phone: '(541) 555-0123',
    rating: 4.8,
    cuisine: 'Italian',
    // Seating times, in minutes after midnight: 16 * 60 + 30 = 4:30 pm
    firstSeating: 16 * 60 + 30,
    lastSeating: 20 * 60 + 45,      // 8:45 pm
    slotMinutes: 15,
    maxGuests: 11,
    photo: '/placibo.png',
    // Put your own photo in the public folder and change this to its file name,
    // for example '/placibos.jpg'. While it's null, the page shows a color banner.
    photo: '/placibo.png',
    menu: [
      { name: 'Cacio e Pepe', price: 22 },
      { name: 'Wild Mushroom Ravioli', price: 26 },
      { name: 'Lasagna Bolognese', price: 28 },
      { name: 'Tiramisu', price: 11 },
    ],
  },
]
