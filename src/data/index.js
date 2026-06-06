export const services = [
  {
    id: 1,
    name: 'Royal Hair Treatment',
    category: 'Hair',
    description: 'Indulge in our signature hair restoration ritual using 24K gold-infused serums and rare botanical extracts.',
    price: 280,
    duration: 90,
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    badge: 'Best Seller',
    badgeColor: 'amber',
  },
  {
    id: 2,
    name: 'Diamond Facial',
    category: 'Skincare',
    description: 'Micro-diamond exfoliation paired with peptide-rich serums to reveal luminous, youthful skin.',
    price: 350,
    duration: 75,
    rating: 4.8,
    reviews: 241,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    badge: 'Premium',
    badgeColor: 'purple',
  },
  {
    id: 3,
    name: 'Obsidian Body Ritual',
    category: 'Spa',
    description: 'A transformative full-body treatment featuring volcanic obsidian stones, precious oils and deep tissue massage.',
    price: 420,
    duration: 120,
    rating: 5.0,
    reviews: 187,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    badge: 'Signature',
    badgeColor: 'gold',
  },
  {
    id: 4,
    name: 'Crystal Nail Couture',
    category: 'Nails',
    description: 'Bespoke nail artistry with Swarovski crystal accents and long-lasting gel formulas.',
    price: 160,
    duration: 60,
    rating: 4.7,
    reviews: 408,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    badge: 'Popular',
    badgeColor: 'pink',
  },
  {
    id: 5,
    name: 'Silk Lash Extension',
    category: 'Lashes',
    description: 'Ultra-light Korean silk lashes individually applied for a dramatic, natural-looking finish.',
    price: 220,
    duration: 90,
    rating: 4.9,
    reviews: 295,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80',
    badge: 'New',
    badgeColor: 'teal',
  },
  {
    id: 6,
    name: 'Gold Leaf Makeup',
    category: 'Makeup',
    description: 'Editorial makeup artistry using luxury brands and real 24K gold leaf for unforgettable occasions.',
    price: 310,
    duration: 75,
    rating: 4.8,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80',
    badge: 'Exclusive',
    badgeColor: 'amber',
  },
]

export const categories = ['All', 'Hair', 'Skincare', 'Spa', 'Nails', 'Lashes', 'Makeup']

export const testimonials = [
  {
    id: 1,
    name: 'Sophia Laurent',
    role: 'Fashion Editor, Vogue',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    rating: 5,
    text: 'LuxeBook has completely transformed how I experience self-care. The Diamond Facial left my skin absolutely glowing. This is luxury redefined.',
  },
  {
    id: 2,
    name: 'Isabella Montero',
    role: 'CEO, Luminary Group',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
    rating: 5,
    text: 'As someone who demands excellence, LuxeBook exceeds every expectation. The booking process is seamless and the services are world-class.',
  },
  {
    id: 3,
    name: 'Aria Chen',
    role: 'Celebrity Stylist',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
    rating: 5,
    text: 'The Obsidian Body Ritual was transcendent. I recommend LuxeBook to every one of my A-list clients. Nothing else compares.',
  },
]

export const memberships = [
  {
    id: 'silver',
    name: 'Silver',
    price: 99,
    period: 'month',
    color: 'from-gray-400 to-gray-300',
    features: [
      '2 Premium Services/month',
      '10% off all bookings',
      'Priority scheduling',
      'Member newsletter',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 199,
    period: 'month',
    color: 'from-amber-500 to-yellow-400',
    popular: true,
    features: [
      '5 Premium Services/month',
      '20% off all bookings',
      'Concierge scheduling',
      'Exclusive member events',
      'Complimentary champagne',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 399,
    period: 'month',
    color: 'from-purple-400 to-indigo-300',
    features: [
      'Unlimited Premium Services',
      '35% off all bookings',
      'Personal beauty concierge',
      'Private suite access',
      'Annual luxury gift box',
      'VIP event invitations',
    ],
  },
]

export const kpiData = {
  revenue: { value: '$284,500', change: '+18.4%', trend: 'up' },
  bookings: { value: '1,842', change: '+12.7%', trend: 'up' },
  clients: { value: '3,291', change: '+9.2%', trend: 'up' },
  satisfaction: { value: '98.6%', change: '+0.4%', trend: 'up' },
}

export const revenueData = [
  { month: 'Jan', revenue: 48000, bookings: 210 },
  { month: 'Feb', revenue: 52000, bookings: 235 },
  { month: 'Mar', revenue: 61000, bookings: 278 },
  { month: 'Apr', revenue: 58000, bookings: 261 },
  { month: 'May', revenue: 74000, bookings: 312 },
  { month: 'Jun', revenue: 88000, bookings: 381 },
  { month: 'Jul', revenue: 95000, bookings: 408 },
  { month: 'Aug', revenue: 102000, bookings: 445 },
  { month: 'Sep', revenue: 91000, bookings: 389 },
  { month: 'Oct', revenue: 108000, bookings: 461 },
  { month: 'Nov', revenue: 115000, bookings: 498 },
  { month: 'Dec', revenue: 124000, bookings: 541 },
]

export const topServices = [
  { name: 'Diamond Facial', bookings: 412, revenue: 144200, color: '#c9a84c' },
  { name: 'Royal Hair', bookings: 381, revenue: 106680, color: '#a78bfa' },
  { name: 'Obsidian Body', bookings: 298, revenue: 125160, color: '#34d399' },
  { name: 'Silk Lash', bookings: 276, revenue: 60720, color: '#f472b6' },
  { name: 'Crystal Nail', bookings: 251, revenue: 40160, color: '#60a5fa' },
]

export const portfolioImages = [
  { id: 1, category: 'Hair', title: 'Balayage Masterpiece', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', artist: 'Elena V.' },
  { id: 2, category: 'Skincare', title: 'Luminous Glow', image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80', artist: 'Maya R.' },
  { id: 3, category: 'Nails', title: 'Crystal Art', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', artist: 'Sofia L.' },
  { id: 4, category: 'Makeup', title: 'Editorial Gold', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80', artist: 'Zara M.' },
  { id: 5, category: 'Hair', title: 'Platinum Waves', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600&q=80', artist: 'Elena V.' },
  { id: 6, category: 'Spa', title: 'Stone Ritual', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80', artist: 'Aisha K.' },
  { id: 7, category: 'Lashes', title: 'Silk Drama', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80', artist: 'Nadia P.' },
  { id: 8, category: 'Makeup', title: 'Bridal Radiance', image: 'https://images.unsplash.com/photo-1630395822786-9f43e54a7b7b?w=600&q=80', artist: 'Zara M.' },
  { id: 9, category: 'Hair', title: 'Midnight Silk', image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80', artist: 'Elena V.' },
]

export const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
]

export const artists = [
  { id: 1, name: 'Elena Vasquez', specialty: 'Hair & Color', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80', rating: 4.9 },
  { id: 2, name: 'Maya Rodriguez', specialty: 'Skincare & Facials', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80', rating: 5.0 },
  { id: 3, name: 'Sofia Laurent', specialty: 'Nails & Artistry', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80', rating: 4.8 },
  { id: 4, name: 'Zara Mitchell', specialty: 'Makeup & Bridal', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', rating: 4.9 },
]
