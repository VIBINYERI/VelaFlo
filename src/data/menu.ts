export type MenuItem = {
  name: string
  description: string
  price: string
  tag?: string
}

export type MenuCategory = {
  id: string
  label: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: 'ramen',
    label: 'Ramen',
    items: [
      {
        name: 'Tonkotsu Original',
        description: '18-hour pork bone broth, thin noodles, chashu, kikurage, scallion, nori',
        price: '$15.5',
        tag: 'Signature',
      },
      {
        name: 'Spicy Miso',
        description: 'Fermented miso broth, chili oil, ground pork, corn, bean sprouts, egg',
        price: '$16.5',
        tag: 'Spicy',
      },
      {
        name: 'Shoyu Chicken',
        description: 'Clear soy-based chicken broth, char-grilled chicken, bamboo, spinach',
        price: '$15.0',
      },
      {
        name: 'Vegetable Shio',
        description: 'Kombu & mushroom broth, tofu, seasonal vegetables, sesame oil',
        price: '$14.5',
        tag: 'Vegan',
      },
      {
        name: 'Black Garlic Tonkotsu',
        description: 'Roasted black garlic oil, extra rich pork broth, double chashu',
        price: '$17.5',
        tag: "Chef's Pick",
      },
    ],
  },
  {
    id: 'sides',
    label: 'Sides & Starters',
    items: [
      { name: 'Gyoza (6pc)', description: 'Pan-seared pork & cabbage dumplings, ponzu dip', price: '$8.0' },
      { name: 'Karaage', description: 'Japanese fried chicken thigh, yuzu kosho mayo', price: '$9.5' },
      { name: 'Ajitama', description: 'Soft-boiled egg marinated in soy-mirin tare', price: '$3.0' },
      { name: 'Chashu Plate', description: 'Extra braised pork belly slices', price: '$6.5' },
      { name: 'Edamame', description: 'Steamed & salted soybeans', price: '$5.0', tag: 'Vegan' },
    ],
  },
  {
    id: 'rice',
    label: 'Rice Bowls',
    items: [
      { name: 'Chashu Don', description: 'Braised pork belly over steamed rice, soft egg', price: '$12.0' },
      { name: 'Spicy Tuna Don', description: 'Diced tuna, spicy mayo, avocado, scallion, nori', price: '$13.5' },
      { name: 'Karaage Don', description: 'Fried chicken over rice, tare glaze, sesame', price: '$12.5' },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks & Dessert',
    items: [
      { name: 'Ramune (assorted)', description: 'Classic Japanese soda', price: '$3.5' },
      { name: 'Iced Genmaicha', description: 'Roasted brown rice green tea', price: '$4.0' },
      { name: 'Matcha Soft Serve', description: 'Ceremonial-grade matcha ice cream', price: '$5.5' },
      { name: 'Mochi (3pc)', description: 'Assorted daily flavors', price: '$5.0' },
    ],
  },
]
