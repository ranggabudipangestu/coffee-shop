export const products = [
  { id: 'daybreak', name: 'Daybreak Blend', roast: 'Light roast', notes: 'Citrus · Honey', price: 1600, color: '#e4b45f', paper: '#f4ead5' },
  { id: 'hillside', name: 'Hillside Colombia', roast: 'Medium roast', notes: 'Caramel · Red apple', price: 1800, color: '#a7b78a', paper: '#e6eadc' },
  { id: 'nightfall', name: 'Nightfall Espresso', roast: 'Dark roast', notes: 'Cocoa · Almond', price: 1700, color: '#b29fb9', paper: '#eee6ee' },
  { id: 'orchard', name: 'Orchard Ethiopia', roast: 'Light roast', notes: 'Peach · Jasmine', price: 2100, color: '#e6a48e', paper: '#f5e4db' },
  { id: 'river', name: 'Riverbank Peru', roast: 'Medium roast', notes: 'Hazelnut · Plum', price: 1900, color: '#96b7ba', paper: '#e0eceb' },
  { id: 'moon', name: 'Moonrise Decaf', roast: 'Medium roast', notes: 'Chocolate · Fig', price: 1800, color: '#c1af96', paper: '#ede8df' },
]

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export const money = cents => currency.format(cents / 100)
