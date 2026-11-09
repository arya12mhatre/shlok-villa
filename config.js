/* ============================================================
   SHLOK VILLA — CENTRAL DATA MODULE
   ------------------------------------------------------------
   All property information lives here. Edit this file only;
   the page layout reads everything from it.

   ACCURACY RULES FOR THIS FILE
   - Shlok Villa has exactly TWO bedrooms.
   - Only details confirmed by the owner, the Google Maps listing,
     the booking-platform listings or the supplied photographs
     are included. Prices, capacity, policies, check-in times and
     further amenities are NOT published, so none are shown.
   - Photos: put files in /images and update the paths below.
     `w` and `h` are the photo's pixel size (keeps layout stable).
   ============================================================ */

const SITE = {

  name: "Shlok Villa",
  place: "Sahan · Alibaug",

  // ---------------------------------------------------------
  // CONTACT
  // ---------------------------------------------------------
  contact: {
    phoneDisplay: "+91 99206 08060",
    phoneDial: "+919920608060",
    whatsapp: "919920608060",          // same number as the Google listing
    addressLines: [
      "Samira Complex, Alibag – Ramraj – Roha Road",
      "Sahan, Maharashtra 402204, India"
    ],
    addressShort: "Samira Complex, Sahan, Alibaug, Maharashtra 402204",
    host: "Nilesh Thale"
  },

  // ---------------------------------------------------------
  // MAP
  // ---------------------------------------------------------
  map: {
    lat: 18.6315338,
    lng: 72.9274242,
    listingUrl: "https://maps.app.goo.gl/Asica2ZAADUD9ZAu8",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=18.6315338,72.9274242",
    embedUrl: "https://maps.google.com/maps?q=18.6315338,72.9274242&z=14&output=embed"
  },

  // ---------------------------------------------------------
  // GOOGLE RATING
  // ---------------------------------------------------------
  rating: { value: "4.9", outOf: "5", count: 16 },

  // ---------------------------------------------------------
  // HERO
  // ---------------------------------------------------------
  hero: {
    image: { src: "images/hero-exterior.jpg", w: 1500, h: 844,
             alt: "Shlok Villa, a red-brick house with yellow railings, seen through the entrance gate among coconut palms" },
    headline: "A quiet stay among the palms of Sahan.",
    intro: "Shlok Villa is a two-bedroom holiday stay in Sahan, Alibaug, with a veranda swing, a covered terrace that looks out to the hills, and home-cooked food."
  },

  // ---------------------------------------------------------
  // ABOUT
  // ---------------------------------------------------------
  about: {
    paragraphs: [
      "Shlok Villa is a two-bedroom holiday accommodation in Sahan, Alibaug, on the Alibag–Ramraj–Roha Road. Red-brick walls, coconut palms and open fields surround the house, with the hills in the distance.",
      "There is a swing on the veranda, a covered terrace for long afternoons, and home-cooked food. Guests rate their stay 4.9 out of 5 on Google."
    ],
    facts: [
      ["Bedrooms", "Two"],
      ["Location", "Sahan, Alibaug"],
      ["Google rating", "4.9 from 16 reviews"]
    ],
    main:  { src: "images/exterior-panorama.jpg", w: 1360, h: 638,
             alt: "The villa behind a low stone wall, with coconut and banana plants in front and hills on the horizon",
             caption: "The villa from the road" },
    inset: { src: "images/exterior-night.jpg", w: 1021, h: 768,
             alt: "The villa lit up at night, with palms and a leafy tree in the courtyard",
             caption: "The courtyard at night" }
  },

  // ---------------------------------------------------------
  // BEDROOMS — exactly two
  // ---------------------------------------------------------
  bedrooms: [
    {
      number: "Bedroom One",
      title: "The room with the balcony",
      intro: "A wooden bed sits beside a sliding glass door that opens to a balcony facing the hills. A wooden staircase rises to a railed mezzanine above the room.",
      specs: [
        "Wooden bed",
        "Sliding glass door to a balcony with hill views",
        "Wooden staircase to a mezzanine level",
        "Wall-mounted television",
        "Ceiling fan",
        "Tiled floor"
      ],
      main: { src: "images/bedroom1-balcony.jpg", w: 840, h: 460,
              alt: "Bedroom One: a wooden bed beside a glass door that opens to a balcony with a view of palms and hills",
              caption: "Bedroom One, with the balcony and hill view" },
      more: [
        { src: "images/bedroom1-glass-door.jpg", w: 720, h: 539,
          alt: "Bedroom One: the wooden bed with a wooden-framed window and a large glass door beside it",
          caption: "The glass door to the balcony" },
        { src: "images/bedroom1-mezzanine.jpg", w: 300, h: 225,
          alt: "Bedroom One: the bed, a small table and a wooden staircase leading up to a railed mezzanine",
          caption: "The staircase to the mezzanine" }
      ]
    },
    {
      number: "Bedroom Two",
      title: "The air-conditioned room",
      intro: "A calm room with a wooden bed, warm wooden doors and curtains at the window, with a wall-mounted air conditioner and television.",
      specs: [
        "Wooden bed",
        "Wall-mounted air conditioner",
        "Wall-mounted television",
        "Ceiling fan",
        "Glass-topped wooden side table",
        "Tiled floor"
      ],
      main: { src: "images/bedroom2-main.jpg", w: 934, h: 768,
              alt: "Bedroom Two: the foot of a bed, a television and a glass-topped wooden table beside two wooden doors",
              caption: "Bedroom Two" },
      more: [
        { src: "images/bedroom2-wide.jpg", w: 720, h: 532,
          alt: "Bedroom Two seen from the doorway: a wooden bed, curtained window, side table, television and air conditioner",
          caption: "The whole room" }
      ]
    }
  ],

  // ---------------------------------------------------------
  // FACILITIES — only what the photographs show
  // ---------------------------------------------------------
  facilities: {
    intro: "Shown as photographed: the veranda, the terrace and the food.",
    swing: {
      title: "The veranda swing",
      text: "A wooden swing hangs on the shaded veranda, looking out toward the hills.",
      image: { src: "images/veranda-swing.jpg", w: 1360, h: 1020,
               alt: "A wooden swing on a red-brick veranda, with a hill visible beyond the palms" }
    },
    terrace: {
      title: "Terrace and outdoor seating",
      text: "A covered terrace with a mosaic floor and open views across the fields to the hills, and a table with four chairs for sitting outdoors.",
      image: { src: "images/terrace.jpg", w: 500, h: 375,
               alt: "A covered terrace with a mosaic floor, yellow railings and a view across dry fields to the hills" },
      inset: { src: "images/terrace-seating.jpg", w: 360, h: 360,
               alt: "A green table with four green chairs on a speckled stone terrace, seen from above" }
    },
    food: {
      title: "Home-cooked food",
      text: "Guests describe the food as homemade and delicious. Seafood dishes and cooking over an open fire appear among the listing's photographs.",
      fire: { src: "images/open-fire.jpg", w: 1360, h: 1020,
              alt: "Pieces of marinated chicken cooking on a roof tile over an open wood fire at night",
              caption: "Cooking over an open fire" },
      dishes: [
        { src: "images/food-fish.jpg", w: 960, h: 768,
          alt: "Fried fish steak on a white plate with onion rings, coriander and lime wedges",
          caption: "Fried fish with onion and lime" },
        { src: "images/food-prawns.jpg", w: 960, h: 768,
          alt: "Spiced prawn fry on a white plate ringed with cucumber and onion slices",
          caption: "Prawn fry with cucumber and onion" }
      ]
    }
  },

  // ---------------------------------------------------------
  // GALLERY — every photograph once, grouped into rows.
  // Each row's images share one height; rows differ for rhythm.
  // ---------------------------------------------------------
  galleryRows: [
    [ { src: "images/hero-exterior.jpg", w: 1500, h: 844, alt: "Shlok Villa seen through the entrance gate, with a car parked in the courtyard", caption: "At the gate" },
      { src: "images/exterior-sunset.jpg", w: 360, h: 360, alt: "The upper floors and terraces of the villa against a golden sunset sky", caption: "Sunset" } ],
    [ { src: "images/exterior-night.jpg", w: 1021, h: 768, alt: "The villa lit up at night, with palms and a leafy tree in the courtyard", caption: "The courtyard at night" },
      { src: "images/exterior-panorama.jpg", w: 1360, h: 638, alt: "The villa behind a low stone wall, with coconut and banana plants in front", caption: "From the road" } ],
    [ { src: "images/bedroom1-balcony.jpg", w: 840, h: 460, alt: "Bedroom One with a wooden bed and a balcony facing the hills", caption: "Bedroom One" },
      { src: "images/bedroom1-glass-door.jpg", w: 720, h: 539, alt: "Bedroom One with a wooden bed, a wooden-framed window and a large glass door", caption: "Bedroom One, glass door" } ],
    [ { src: "images/bedroom1-mezzanine.jpg", w: 300, h: 225, alt: "Bedroom One with a wooden staircase leading to a mezzanine", caption: "The mezzanine staircase" },
      { src: "images/bedroom2-main.jpg", w: 934, h: 768, alt: "Bedroom Two with a bed, a television, a side table and wooden doors", caption: "Bedroom Two" },
      { src: "images/bedroom2-wide.jpg", w: 720, h: 532, alt: "Bedroom Two with a wooden bed, curtained window and air conditioner", caption: "Bedroom Two, from the doorway" } ],
    [ { src: "images/veranda-swing.jpg", w: 1360, h: 1020, alt: "A wooden swing on the red-brick veranda", caption: "The veranda swing" },
      { src: "images/terrace.jpg", w: 500, h: 375, alt: "The covered terrace with a mosaic floor and a view of the hills", caption: "The terrace" },
      { src: "images/terrace-seating.jpg", w: 360, h: 360, alt: "A green table and four chairs on a stone terrace", caption: "Outdoor seating" } ],
    [ { src: "images/food-fish.jpg", w: 960, h: 768, alt: "Fried fish with onion rings and lime", caption: "Fried fish" },
      { src: "images/food-prawns.jpg", w: 960, h: 768, alt: "Prawn fry with cucumber and onion", caption: "Prawn fry" },
      { src: "images/open-fire.jpg", w: 1360, h: 1020, alt: "Chicken cooking over an open wood fire at night", caption: "Open-fire cooking" } ]
  ],

  // ---------------------------------------------------------
  // NEARBY — approximate driving times supplied by the owner
  // `min` / `max` are minutes (equal when a single figure).
  // ---------------------------------------------------------
  nearby: {
    note: "Approximate driving times from the villa. They may vary with traffic and road conditions.",
    scaleMax: 30,
    items: [
      { name: "Raiwadi Beach",  min: 13, max: 13 },
      { name: "Nagaon Beach",   min: 19, max: 19 },
      { name: "Alibaug Beach",  min: 20, max: 20 },
      { name: "Kolaba Fort",    min: 21, max: 21 },
      { name: "Revdanda Beach", min: 25, max: 26 },
      { name: "Varsoli Beach",  min: 27, max: 28 }
    ]
  },

  // ---------------------------------------------------------
  // REVIEWS — only the two guest comments supplied
  // ---------------------------------------------------------
  reviews: {
    quotes: [
      "The food they served was homemade and delicious.",
      "Nice place good service."
    ],
    source: "Guest review on Google"
  },

  // ---------------------------------------------------------
  // BOOKING PLATFORMS — verified destination URLs only.
  // Airbnb: listing "Shlok Villa Alibaug", hosted by Nilesh Thale.
  // ---------------------------------------------------------
  booking: {
    intro: "Reservations are made on the booking platforms below. This website does not take bookings or payments.",
    ratesNote: "Rates depend on your dates and are shown live on each platform. For anything you would like to ask first, call or message the villa.",
    platforms: [
      { name: "Booking.com",   note: "Shlok Villa, Sahan",
        url: "https://www.booking.com/hotel/in/shlok-villa-sahan.en-gb.html" },
      { name: "Google Hotels", note: "Shlok Villa on Google Hotels",
        url: "https://www.google.com/travel/hotels/entity/CgsI1sHx2bOPwJmtARAB" },
      { name: "Airbnb",        note: "Shlok Villa Alibaug",
        url: "https://www.airbnb.co.in/rooms/1506940700251266827" }
    ]
  },

  // ---------------------------------------------------------
  // ENQUIRY (opens WhatsApp with the message pre-filled)
  // ---------------------------------------------------------
  enquiry: {
    greeting: "Hello Shlok Villa, I would like to enquire about a stay."
  }
};
