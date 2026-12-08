// Emmy's Paris resource directory, shown on /recommendations.
//
// To add a recommendation, copy an item and change it. To retire one, delete it.
// Item fields:
//   name     the place or person
//   text     one or two sentences in Emmy's voice
//   href     booking / website link (leave out if there isn't one yet)
//   button   button label (defaults to "Visit")
//   image    optional small photo in /public/videos (a soft monogram shows until there is one)
//   offer    optional discount line, e.g. "10% off"
//   code     optional code to show next to the offer
//   qr       optional QR code image, shown when "Show QR code" is tapped
//   fave     true to mark the pick as one of Emmy's favorites
// Codes listed in DISCOUNT_CODES below appear in the "My Discount Codes" table.

export const SECTIONS = [
  {
    id: 'where-to-stay',
    photo: '/videos/site-greendoor.webp',
    photoAlt: 'Emmy in front of a green Paris door',
    short: 'Stay',
    tagline: 'Where I’d stay if I were visiting',
    title: 'Where to Stay',
    groups: [
      {
        title: 'My favorite neighborhoods',
        intro: [
          'Where you stay shapes your whole trip, so pick a neighborhood where you can grab a croissant downstairs and walk home from dinner. These are the ones I send my friends from home to:',
        ],
        outro: 'Personally, I wouldn’t prioritize the 8th or 16th arrondissements if you’re looking for a neighborhood feel and a more authentic Parisian experience. They’re grand and beautiful, but mostly offices, luxury shops and quiet residential streets that can feel empty in the evening.',
        neighborhoods: [
          {
            name: 'Pigalle / South Pigalle',
            area: '9th',
            text: 'My pick for food lovers. Rue des Martyrs is one long line of bakeries, cheese shops and cafés, and the side streets are full of cocktail bars and cute boutique hotels. Stay south of the boulevard for the buzz without the grit.',
          },
          {
            name: 'Le Marais',
            area: '3rd & 4th',
            text: 'Cobblestone lanes, hidden courtyards and Place des Vosges, plus the best boutique shopping and falafel in the city. Central, very walkable, and one of the few areas where shops are open on Sundays. Expect weekend crowds.',
          },
          {
            name: 'Lower Montmartre',
            area: '18th',
            text: 'The village side of Paris, and the one that looks like the movies: the Abbesses square, little cafés and wine bars, and the walk up to Sacré-Cœur. The lower slopes give you the charm without the tourist crush at the top (bring comfy shoes for the hills!).',
          },
          {
            name: 'Saint-Germain-des-Prés',
            area: '6th',
            text: 'The Left Bank Paris you’ve pictured: Café de Flore, bookshops, pastry shops and the Luxembourg Gardens, with the Seine and the Musée d’Orsay a short walk away. Elegant, a little quieter at night, and on the pricier side. Perfect for a first trip.',
          },
        ],
      },
      {
        title: 'My favorite hotels',
        feature: {
          text: 'My curated collection of the Paris hotels I recommend, all in one place.',
          button: 'Explore my favorite Paris hotels',
          href: 'https://www.expedia.com/shop/emmy-rener/paris-hotel-recommendations',
        },
      },
      {
        title: 'Alternative accommodation',
        items: [
          {
            name: 'Kindred',
            short: 'Swap into a real Parisian apartment',
            image: 'https://kindred.imgix.net/static/landing/hero-v2.jpg?auto=format%2Ccompress&w=480&fit=max',
            imageAlt: 'A light-filled apartment living room',
            text: 'A home-swapping platform, and a great way to live in a real Parisian apartment at a more affordable price.',
            href: 'https://livekindred.com/',
            button: 'Explore Kindred',
            offer: '5 nights of travel',
            code: 'EMM.REN4',
          },
          {
            name: 'Blueground',
            short: 'Furnished apartments for longer stays',
            image: 'https://cdn.theblueground.com/website/static/img/feel-at-home-lg.f1b3ebc19f9e23c73ba6.jpg',
            imageAlt: 'A furnished Blueground apartment',
            text: 'Furnished apartments for anyone planning a longer stay in Paris.',
            href: 'https://www.theblueground.com/',
            button: 'See apartments',
          },
          {
            name: 'Clinton & Reed',
            short: 'Help finding a long-term apartment',
            image: 'https://images.unsplash.com/photo-1756476871898-b0040294197a?auto=format&fit=crop&w=480&q=80',
            imageAlt: 'A window looking onto Montmartre buildings',
            text: 'For anyone relocating to Paris or looking for a longer-term apartment. They’re a wonderful team to work with, and you can mention my name when you contact them!',
            href: 'https://www.clintonreed.com/',
            button: 'Contact Clinton & Reed',
          },
        ],
      },
    ],
  },
  {
    id: 'tours-experiences',
    photo: '/videos/site-seine.webp',
    photoAlt: 'The banks of the Seine under the trees',
    short: 'Tours',
    tagline: 'Tours, cooking classes and wine',
    title: 'Tours & Experiences',
    groups: [
      {
        title: 'Guided tours',
        items: [
          {
            name: 'Private tours with Sophie',
            image: '/videos/rec-sophie.webp',
            imageAlt: 'Sophie guiding guests at a Paris market',
            fave: true,
            text: 'My recommendation for a more personalized, private tour experience. She offers museum tours and neighborhood tours, but I especially love her Marché d’Aligre tour in the 12th arrondissement. It’s perfect for someone who’s already visited Paris several times and wants to discover something different.',
            href: 'https://www.leparisdesophie.com/',
            button: 'Book with Sophie',
          },
          {
            name: 'Walking & Talking Tours',
            short: 'Affordable neighborhood tours',
            image: 'https://walkingandtalkingtours.com/wp-content/uploads/Our_Tours/Marais_Tour_Vosges.webp',
            imageAlt: 'A food tour in Le Marais',
            text: 'A more affordable guided tour option, with tours of Le Marais, the Latin Quarter and Montmartre. Tours are approximately €33 per person.',
            href: 'https://walkingandtalkingtours.com/en/homepage/',
            button: 'See tours',
            offer: '€3 off when you use my name at checkout',
            code: 'EMMY',
          },
          {
            name: '2CV Tours',
            short: 'See Paris from a classic French car',
            image: '/videos/rec-2cv.webp',
            imageAlt: 'A classic Citroën 2CV under the Eiffel Tower',
            text: 'A fun way to discover Paris in a classic French car.',
            href: 'https://affiliate.klook.com/redirect?aid=136490&aff_adid=1607436&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F15067-two-hour-citroen-2cv-tours-paris%2F',
            button: 'Book a 2CV tour',
          },
        ],
      },
      {
        title: 'Food, wine & other experiences',
        items: [
          {
            name: 'On Rue Tatin',
            short: 'Cook with Susan Herrmann Loomis at her home',
            image: 'https://onruetatin.com/wp-content/uploads/2026/04/susan-throwing-flour.jpg',
            imageAlt: 'Susan Herrmann Loomis cooking',
            text: 'An authentic French cooking class with cookbook author Susan Herrmann Loomis, in her Parisian home.',
            href: 'https://onruetatin.com/classes/',
            button: 'Explore classes',
            offer: '$50 off a booking',
            code: 'EMMY50',
          },
          {
            name: 'Croissant-making class',
            short: 'A hands-on class with a French chef',
            image: '/videos/rec-croissant.webp',
            imageAlt: 'Rolling croissant dough at a pastry class',
            text: 'A hands-on French pastry class in Paris with a French chef.',
            href: 'https://affiliate.klook.com/redirect?aid=136490&aff_adid=1607440&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F177055-french-pastry-baking-class-in-paris-with-french-chef%2F',
            button: 'Book the class',
          },
          {
            name: 'Secret Wine Door',
            image: 'https://www.secretwinedoor.com/cdn/shop/files/250709-Puree_Maison-_Secret_Wine_Door-134.png?v=1755197280&width=480',
            imageAlt: 'A wine tasting at Secret Wine Door',
            fave: true,
            text: 'A French wine and cheese tasting with my friend Erwan. One of my absolute favorite experiences in Paris.',
            href: 'https://fareharbor.com/embeds/book/secretwinedoor/items/716092/?asn=emmyrener-eur&flow=1597248&full-items=yes',
            button: 'Book a tasting',
          },
          {
            name: 'Perfume experience with Madeline Bobo',
            short: 'Find your signature scent in Le Marais',
            image: 'https://a0.muscache.com/im/pictures/Mt/MtTemplate-4385902/original/6929a1d3-cc49-49f3-92f2-b7fd68b8fffa.jpeg?im_w=480',
            imageAlt: 'Perfume tasting in Le Marais',
            text: 'A personalized perfume-shopping experience where you can discover different fragrances and find your signature scent.',
            href: 'https://www.airbnb.com/experiences/4385902',
            button: 'Book the experience',
          },
        ],
      },
    ],
  },
  {
    id: 'shopping',
    photo: '/videos/site-teacups.webp',
    photoAlt: 'Rows of vintage porcelain teacups',
    short: 'Shop',
    tagline: 'What to bring home in your suitcase',
    title: 'Shopping',
    groups: [
      {
        items: [
          {
            name: 'Le Butter Shop',
            short: 'French butter, sealed to fly home',
            image: '/videos/rec-butter.webp',
            imageAlt: 'French butter spread on fresh bread',
            fave: true,
            text: 'A must for French butter lovers. Have your butter vacuum-sealed to take home, or pick up one of their ready-to-picnic kits (my favorite in summer).',
            href: 'https://www.instagram.com/lebuttershopparis/',
            button: 'Visit Le Butter Shop',
            offer: '10% off',
            code: 'EMMY',
          },
          {
            name: 'Pharmacie Monge',
            short: 'My French pharmacy for skincare',
            image: 'https://images.unsplash.com/photo-1763142165324-0d4014c89d97?auto=format&fit=crop&w=480&q=80',
            imageAlt: 'A pharmacy on a Paris street corner',
            text: 'My French pharmacy for skincare, beauty, and pharmacy essentials. Show the QR code for my discount, and grab my free shopping guide before you go.',
            href: 'https://www.canva.com/design/DAHFDy9gRbc/jE_bz5FsxDNpHDOXo9XwGA/view',
            button: 'Free shopping guide',
            offer: 'Discount with my QR code',
            qr: '/videos/qrcode-pharmacy.png',
          },
        ],
      },
    ],
  },
  {
    id: 'beauty-wellness',
    photo: '/videos/site-tea.webp',
    photoAlt: 'Emmy sipping tea at a Paris salon',
    short: 'Beauty',
    tagline: 'A little Parisian pampering',
    title: 'Beauty & Wellness',
    groups: [
      {
        items: [
          {
            name: 'Better Than Cream',
            short: 'My HydraFacial after the long flight',
            image: 'https://www.betterthancream.co/cdn/shop/files/BTC-018-Modifier_1000x.jpg?v=1683042973',
            imageAlt: 'Inside Better Than Cream',
            fave: true,
            text: 'My favorite place for a HydraFacial after the long flight to Paris.',
            href: 'https://betterthancream.co',
            button: 'Book a facial',
            offer: '€50 off your first appointment', // TODO(Emmy): confirm currency
            code: 'EMMY',
          },
          {
            name: 'Dani Garka',
            short: 'My go-to for hair and makeup',
            image: '/videos/rec-dani.webp',
            imageAlt: 'Hair and makeup by Dani Garka by the Seine',
            text: 'My go-to for professional hair and makeup in Paris. Tell her I sent you!',
            // TODO(Emmy): booking or Instagram link
          },
        ],
      },
    ],
  },
  {
    id: 'travel-resources',
    photo: '/videos/site-redcar.webp',
    photoAlt: 'Emmy beside a red Fiat',
    short: 'Travel',
    tagline: 'The practical things, from someone who’s done it',
    title: 'Travel Resources',
    groups: [
      {
        items: [
          {
            name: 'Bounce',
            short: 'Luggage storage all over Paris',
            image: 'https://images.unsplash.com/photo-1554168603-11104d546b86?auto=format&fit=crop&w=480&q=80',
            imageAlt: 'Gare du Nord, Paris',
            text: 'Easy luggage storage all over Paris, especially handy if you arrive before check-in.',
            href: 'https://usebounce.com/city/paris',
            button: 'Find storage',
            offer: '10% off',
            code: 'EMMY',
          },
          {
            name: 'Custom itineraries with Kylee',
            short: 'Custom itineraries and trip support',
            image: 'https://kyleeinfrance.com/wp-content/uploads/2026/04/IMG_1772-768x1024.jpg',
            imageAlt: 'Kylee in Paris',
            text: 'For a personalized Paris itinerary or extra support during your trip, from restaurant reservations to help while you’re in France.',
            href: 'https://kyleeinfrance.com/services/',
            button: 'See services',
          },
        ],
      },
    ],
  },
];

// The "My Discount Codes" table. Keep in step with the items above.
export const DISCOUNT_CODES = [
  { brand: 'Le Butter Shop', what: 'French goodies', offer: '10% off', code: 'EMMY', href: 'https://www.instagram.com/lebuttershopparis/' },
  { brand: 'Bounce', what: 'Luggage storage', offer: '10% off', code: 'EMMY', href: 'https://usebounce.com/city/paris' },
  { brand: 'Better Than Cream', what: 'Facials', offer: '€50 off first appointment', code: 'EMMY', href: 'https://betterthancream.co' },
  { brand: 'Walking & Talking Tours', what: 'Guided tours', offer: '€3 off', code: 'EMMY', href: 'https://walkingandtalkingtours.com/en/homepage/' },
  { brand: 'On Rue Tatin', what: 'Cooking class', offer: '$50 off', code: 'EMMY50', href: 'https://onruetatin.com/classes/' },
  { brand: 'Klook', what: 'Experience booking', offer: '10% off', code: 'SOPHISTICATEDSPREADS', href: 'https://www.klook.com/' },
  { brand: 'Kindred', what: 'Apartment swapping', offer: '5 nights of travel', code: 'EMM.REN4', href: 'https://livekindred.com/' },
  { brand: 'Pharmacie Monge', what: 'French pharmacy', offer: 'Discount in store', code: 'QR code', href: '#shopping' },
  // TODO(Emmy): Blueground offer and code
];
