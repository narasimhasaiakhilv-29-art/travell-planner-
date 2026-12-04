const DESTINATIONS = {
  "goa": {
    name:"Goa, India", country:"India", image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    summary:"Goa is ideal for beaches, Portuguese heritage, nightlife, seafood and relaxed coastal holidays.",
    places:[
      {name:"Baga Beach",type:"Beach",rating:4.5,price:"Free",image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=70",desc:"Popular beach for water sports, shacks, sunset views and nightlife."},
      {name:"Basilica of Bom Jesus",type:"Heritage",rating:4.7,price:"Free",image:"https://images.unsplash.com/photo-1601897489193-75b1f4d0a1a3?auto=format&fit=crop&w=800&q=70",desc:"UNESCO-listed baroque church in Old Goa with major historical importance."},
      {name:"Dudhsagar Waterfalls",type:"Nature",rating:4.7,price:"Paid tour",image:"https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=70",desc:"A spectacular four-tiered waterfall located on the Goa-Karnataka border."},
      {name:"Fort Aguada",type:"Fort",rating:4.4,price:"Free",image:"https://images.unsplash.com/photo-1590656379135-6b3d38509b31?auto=format&fit=crop&w=800&q=70",desc:"Portuguese-era fort with sea views, lighthouse and sunset photography spots."}
    ],
    restaurants:[
      {name:"Fisherman's Wharf",food:"Seafood, Goan",price:"₹₹₹",rating:4.4,area:"Cavelossim",desc:"Popular Goan seafood restaurant with riverside seating."},
      {name:"Gunpowder",food:"South Indian",price:"₹₹",rating:4.5,area:"Assagao",desc:"Known for coastal South Indian dishes and a relaxed garden setting."},
      {name:"Thalassa",food:"Greek, Mediterranean",price:"₹₹₹₹",rating:4.3,area:"Vagator",desc:"Cliffside Mediterranean dining with sunset views."},
      {name:"Martin's Corner",food:"Goan, Seafood",price:"₹₹",rating:4.2,area:"Betalbatim",desc:"Classic Goan restaurant famous for seafood and local flavours."}
    ],
    cost:{travel:6500,stay:8500,food:5500,activities:3000,local:1500}
  },
  "manali": {
    name:"Manali, Himachal Pradesh", country:"India", image:"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    summary:"Manali offers Himalayan views, adventure sports, snow activities, cafes and scenic mountain drives.",
    places:[
      {name:"Solang Valley",type:"Adventure",rating:4.5,price:"Activity charges",image:"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=70",desc:"Paragliding, skiing, ropeway rides and panoramic Himalayan landscapes."},
      {name:"Hadimba Temple",type:"Heritage",rating:4.5,price:"Free",image:"https://images.unsplash.com/photo-1590767033614-4d5f4d1f0a9d?auto=format&fit=crop&w=800&q=70",desc:"Ancient wooden temple surrounded by cedar forest."},
      {name:"Old Manali",type:"Cafes & Culture",rating:4.4,price:"Free",image:"https://images.unsplash.com/photo-1518623489648-a173ef7824f3?auto=format&fit=crop&w=800&q=70",desc:"Trendy cafes, riverside walks, local markets and mountain views."},
      {name:"Rohtang Pass",type:"Scenic Drive",rating:4.6,price:"Permit/travel",image:"https://images.unsplash.com/photo-1508264165357-cb32d7c1d1e2?auto=format&fit=crop&w=800&q=70",desc:"High mountain pass with snow, dramatic roads and sweeping valley views."}
    ],
    restaurants:[
      {name:"Cafe 1947",food:"Israeli, Continental",price:"₹₹",rating:4.4,area:"Old Manali",desc:"Riverside cafe known for pizzas, pasta and relaxed mountain vibes."},
      {name:"Johnson's Cafe",food:"Continental",price:"₹₹₹",rating:4.4,area:"Manali",desc:"Popular garden restaurant with wood-fired pizza and bakery items."},
      {name:"Drifter's Cafe",food:"Cafe, Continental",price:"₹₹",rating:4.3,area:"Old Manali",desc:"Cozy cafe for breakfast, coffee and mountain views."},
      {name:"Sher-e-Punjab",food:"North Indian",price:"₹₹",rating:4.2,area:"Manali",desc:"Good option for Indian meals, tandoori dishes and vegetarian food."}
    ],
    cost:{travel:8000,stay:7500,food:4500,activities:4000,local:1800}
  },
  "jaipur": {
    name:"Jaipur, Rajasthan", country:"India", image:"https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    summary:"The Pink City combines royal palaces, forts, colourful bazaars, Rajasthani food and heritage stays.",
    places:[
      {name:"Amber Fort",type:"Heritage",rating:4.7,price:"₹200 approx",image:"https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=70",desc:"Majestic hilltop fort with mirror palaces, courtyards and elephant rides."},
      {name:"Hawa Mahal",type:"Landmark",rating:4.6,price:"₹50 approx",image:"https://images.unsplash.com/photo-1590767033614-4d5f4d1f0a9d?auto=format&fit=crop&w=800&q=70",desc:"Iconic pink sandstone palace with hundreds of windows."},
      {name:"City Palace",type:"Museum",rating:4.5,price:"₹300 approx",image:"https://images.unsplash.com/photo-1590767033614-4d5f4d1f0a9d?auto=format&fit=crop&w=800&q=70",desc:"Royal palace complex featuring museums, courtyards and Rajasthani architecture."},
      {name:"Nahargarh Fort",type:"Sunset Point",rating:4.5,price:"₹100 approx",image:"https://images.unsplash.com/photo-1590767033614-4d5f4d1f0a9d?auto=format&fit=crop&w=800&q=70",desc:"Best sunset viewpoint overlooking Jaipur city."}
    ],
    restaurants:[
      {name:"Chokhi Dhani",food:"Rajasthani",price:"₹₹",rating:4.3,area:"Tonk Road",desc:"Village-themed dining experience with Rajasthani thali and folk performances."},
      {name:"Tapri Central",food:"Cafe, Indian",price:"₹₹",rating:4.4,area:"C-Scheme",desc:"Popular rooftop cafe with chai, snacks and city views."},
      {name:"1135 AD",food:"Rajasthani, Royal",price:"₹₹₹₹",rating:4.5,area:"Amber Fort",desc:"Fine-dining restaurant inside Amber Fort with royal Rajasthani cuisine."},
      {name:"Laxmi Misthan Bhandar",food:"Vegetarian, Sweets",price:"₹",rating:4.3,area:"Johari Bazaar",desc:"Legendary vegetarian restaurant known for Rajasthani thali and sweets."}
    ],
    cost:{travel:5500,stay:6500,food:4000,activities:2500,local:1500}
  },
  "paris": {
    name:"Paris, France", country:"France", image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    summary:"Paris is perfect for art, architecture, cafés, fashion, riverside walks and iconic landmarks.",
    places:[
      {name:"Eiffel Tower",type:"Landmark",rating:4.7,price:"Ticketed",image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=70",desc:"The world-famous iron tower and essential Paris viewpoint."},
      {name:"Louvre Museum",type:"Museum",rating:4.8,price:"Ticketed",image:"https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=70",desc:"Home to the Mona Lisa and one of the largest art museums in the world."},
      {name:"Notre-Dame Cathedral",type:"Heritage",rating:4.7,price:"Free exterior",image:"https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=70",desc:"Gothic cathedral on Île de la Cité with remarkable architecture."},
      {name:"Montmartre",type:"Neighbourhood",rating:4.6,price:"Free",image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=70",desc:"Artistic hilltop district with Sacré-Cœur, cafés and city views."}
    ],
    restaurants:[
      {name:"Le Comptoir du Relais",food:"French Bistro",price:"₹₹₹",rating:4.4,area:"Saint-Germain",desc:"Classic Parisian bistro experience with seasonal French dishes."},
      {name:"L'As du Fallafel",food:"Middle Eastern",price:"₹₹",rating:4.4,area:"Le Marais",desc:"Famous casual spot for falafel and Middle Eastern food."},
      {name:"Angelina",food:"Desserts, Café",price:"₹₹₹",rating:4.5,area:"Louvre",desc:"Renowned for hot chocolate, pastries and elegant Parisian desserts."},
      {name:"Bouillon Chartier",food:"French",price:"₹₹",rating:4.2,area:"Grands Boulevards",desc:"Historic budget-friendly French restaurant with traditional dishes."}
    ],
    cost:{travel:65000,stay:55000,food:28000,activities:18000,local:9000}
  },
  "bali": {
    name:"Bali, Indonesia", country:"Indonesia", image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    summary:"Bali combines beaches, rice terraces, temples, waterfalls, wellness retreats and vibrant nightlife.",
    places:[
      {name:"Uluwatu Temple",type:"Temple",rating:4.7,price:"Entry fee",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=70",desc:"Cliffside sea temple known for sunset views and traditional Kecak dance."},
      {name:"Tegallalang Rice Terrace",type:"Nature",rating:4.5,price:"Small entry fee",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=70",desc:"Iconic green rice terraces near Ubud, ideal for photos and walks."},
      {name:"Mount Batur",type:"Adventure",rating:4.7,price:"Tour",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=70",desc:"Popular sunrise volcano trek with panoramic views."},
      {name:"Seminyak Beach",type:"Beach",rating:4.5,price:"Free",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=70",desc:"Trendy beach area with beach clubs, sunset bars and shopping."}
    ],
    restaurants:[
      {name:"Locavore",food:"Modern Indonesian",price:"₹₹₹₹",rating:4.6,area:"Ubud",desc:"Award-oriented fine-dining restaurant focused on local Indonesian ingredients."},
      {name:"Warung Babi Guling Ibu Oka",food:"Balinese",price:"₹",rating:4.2,area:"Ubud",desc:"Traditional Balinese roast pork and local dishes."},
      {name:"Single Fin",food:"International, Bar",price:"₹₹₹",rating:4.4,area:"Uluwatu",desc:"Cliffside sunset bar and restaurant above the ocean."},
      {name:"The Lawn",food:"International, Beach Club",price:"₹₹₹",rating:4.3,area:"Canggu",desc:"Beachfront dining, cocktails and sunset views."}
    ],
    cost:{travel:42000,stay:25000,food:15000,activities:12000,local:6000}
  }
};

const FALLBACK_TIPS = [
  "Book major attractions and transport early to avoid last-minute price increases.",
  "Keep 10–15% of your budget aside for emergencies and unplanned experiences.",
  "Use public transport or shared rides for short local travel to reduce expenses.",
  "Try at least one local specialty, but check reviews and hygiene ratings before choosing restaurants.",
  "Start sightseeing early to avoid crowds and make the most of daylight hours."
];
