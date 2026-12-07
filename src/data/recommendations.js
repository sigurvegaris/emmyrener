// Emmy's recommendations, shown as one list on /recommendations.
// To add one, copy an entry and change it. To retire one, delete its entry.
// category: a short label shown above the title (Experience, Class, Tasting, Shopping, Pharmacy...)
// perk / code: optional discount line. qr: optional image shown when "Show QR code" is tapped.
const RECOMMENDATIONS = [
  {
    category: 'Trip planning',
    title: 'Need help building your itinerary?',
    text: 'Meet Kiana, a New Yorker based in Paris (9 years!!!) who helps women plan their trips to Paris and hosts local group and solo tours.',
    linkLabel: 'Visit KT Wellness',
    href: 'https://www.kianatiese.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio',
    perk: '10% off at checkout with code',
    code: 'EMMY10',
  },
  {
    category: 'Class',
    title: 'Want an unforgettable French cooking experience?',
    text: 'Take a class with Susan Herrmann Loomis at On Rue Tatin, one of the most authentic culinary experiences in Paris.',
    linkLabel: 'Explore classes',
    href: 'https://onruetatin.com/classes-form/',
    perk: '$50 off at checkout with code',
    code: 'EMMY50',
  },
  {
    category: 'Tasting',
    title: 'Want to learn about French wine and cheese?',
    text: 'Erwan, founder of Secret Wine Door, has the BEST wine tasting experience in Paris. It’s fun, informational, and delicious! I recommend him to any friend who is visiting.',
    linkLabel: 'Book a tasting',
    href: 'https://fareharbor.com/embeds/book/secretwinedoor/items/716092/?asn=emmyrener-eur&flow=1597248&full-items=yes',
  },
  {
    category: 'Class',
    title: 'Want to learn how to make real French croissants?',
    text: 'Book this hands-on croissant class where you actually learn the technique, not just watch.',
    linkLabel: 'Book the croissant class',
    href: 'https://www.viator.com/fr-FR/tours/Paris/Paris-Bakery-Behind-The-Scene/d479-6159P10?pid=P00169719&mcid=42383&medium=link',
  },
  {
    category: 'Class',
    title: 'Want to understand French cheese culture?',
    text: 'Join this cheesemaking workshop with a wine tasting, led by an actual expert.',
    linkLabel: 'Book the cheese workshop',
    href: 'https://www.viator.com/fr-FR/tours/Paris/Cheesemaking-workshop-and-wine-and-cheese-tasting-with-an-expert/d479-6838P5?pid=P00169719&mcid=42383&medium=link',
  },
  {
    category: 'Walk',
    title: 'Want to walk around Paris like a local?',
    text: 'Download the Le Walk app and follow the exact neighborhoods I always return to.',
    linkLabel: 'Download Le Walk',
    href: 'https://apps.apple.com/ua/app/le-walk-audio-guides-tours/id6504635876',
  },
  {
    category: 'Music',
    title: 'Want to hear classical music in a stunning chapel?',
    text: 'See a concert at Sainte-Chapelle, one of the most beautiful Gothic spaces in Paris.',
    linkLabel: 'View performances',
    href: 'https://www.sainte-chapelle.fr/agenda/les-heures-musicales-de-la-sainte-chapelle',
  },
  {
    category: 'Shopping',
    title: 'Looking for vintage finds and flea markets?',
    text: 'Follow Kissa Vintage Paris on Instagram for weekly market updates and the best vintage shopping spots.',
    linkLabel: 'Follow Kissa Vintage',
    href: 'https://www.instagram.com/kissavintageparis',
  },
  {
    category: 'Pharmacy',
    title: 'Want to visit a French pharmacy?',
    text: 'Pharmacie Monge Notre Dame is my go-to stop for skincare staples and easy gifts.',
    linkLabel: 'See it on Instagram',
    href: 'https://www.instagram.com/reel/DUIQYL_DJSU/?igsh=bHptb2hzMTZ0bTBo',
    perk: '10% off when you show the QR code',
    qr: '/videos/qrcode-pharmacy.png',
  },
];

export default RECOMMENDATIONS;
