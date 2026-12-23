// Additional places and venue-specific credits. Rebuild static pages with node tools/build-guides.cjs and node tools/seo.cjs .
(()=>{
const additions=[
  {
  "id": "uncular-gastronomi-sokagi",
  "area": "uskudar",
  "areaLabel": "Üsküdar",
  "side": "asia",
  "category": "food",
  "name": "Uncular Gastronomi Sokağı · Üsküdar Food Street",
  "description": "Restaurants and cafés along Uncular Caddesi towards Yeni Valide Mosque.",
  "tip": "Arrive by ferry, browse the menus before you pick a table, then head back to the waterfront and walk towards Salacak for a view of Maiden’s Tower.",
  "kicker": "Üsküdar Gastronomy Street",
  "source": "https://www.uskudar.bel.tr/tr/main/pages/uncular-gastronomi-sokagi/691",
  "mapUrl": "https://www.google.com/maps/search/?api=1&query=%C3%9Csk%C3%BCdar%20Gastronomi%20Soka%C4%9F%C4%B1%2C%20Uncular%20Caddesi%2C%20Mimar%20Sinan%2C%20%C3%9Csk%C3%BCdar%2C%20%C4%B0stanbul"
},
  {
    "id": "pandeli",
    "area": "eminonu",
    "areaLabel": "Eminönü",
    "side": "europe",
    "category": "food",
    "name": "Pandeli",
    "description": "Turkish restaurant above the Spice Bazaar with blue-tiled dining rooms.",
    "tip": "Find the stairs by the market entrance and check lunch service before planning a late visit.",
    "source": "https://guide.michelin.com/gb/en/istanbul-province/istanbul/restaurant/pandeli",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pandeli%2C%20Spice%20Bazaar%20Bal%C4%B1k%20Pazar%C4%B1%20Kap%C4%B1s%C4%B1%2C%20Emin%C3%B6n%C3%BC%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "karakoy-lokantasi",
    "area": "karakoy",
    "areaLabel": "Karaköy",
    "side": "europe",
    "category": "food",
    "name": "Karaköy Lokantası",
    "description": "Turkish home-style dishes and meze on Kemankeş Caddesi.",
    "tip": "Read the menu for the service you plan to book. Lunch and dinner differ.",
    "source": "https://www.karakoylokantasi.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Karak%C3%B6y%20Lokantas%C4%B1%2C%20Kemanke%C5%9F%20Cd.%2057%2C%20Karak%C3%B6y%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "sultanahmet-koftesi",
    "area": "sultanahmet",
    "areaLabel": "Sultanahmet",
    "side": "europe",
    "category": "food",
    "name": "Tarihi Sultanahmet Köftecisi",
    "description": "Grilled meatballs and piyaz, a bean salad, in Sultanahmet.",
    "tip": "Several nearby signs look similar. Check for number 12 on Divanyolu Caddesi.",
    "source": "https://sultanahmetkoftesi.com/en/contact-us/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tarihi%20Sultanahmet%20K%C3%B6ftecisi%2C%20Divanyolu%20Cd.%2012%2C%20Sultanahmet%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "hafiz-sirkeci",
    "area": "sirkeci",
    "areaLabel": "Sirkeci",
    "side": "europe",
    "category": "cafes",
    "name": "Hafız Mustafa 1864 · Sirkeci",
    "description": "Patisserie serving milk puddings and baklava in Sirkeci.",
    "tip": "Use the Muradiye Caddesi address when meeting friends. There are several branches.",
    "source": "https://www.hafizmustafa.com/en/sirkeci",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Haf%C4%B1z%20Mustafa%201864%20%C2%B7%20Sirkeci%2C%20Muradiye%20Cd.%2025%2FB%2C%20Sirkeci%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "mikla-pera",
    "area": "beyoglu",
    "areaLabel": "Beyoğlu",
    "side": "europe",
    "category": "food",
    "name": "Mikla",
    "description": "Contemporary Anatolian restaurant above the Pera district.",
    "tip": "Check the current menu and booking conditions before reserving at The Marmara Pera.",
    "source": "https://www.miklarestaurant.com/reservation",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mikla%2C%20The%20Marmara%20Pera%2C%20Beyo%C4%9Flu%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "360-istanbul",
    "area": "beyoglu",
    "areaLabel": "Beyoğlu",
    "side": "europe",
    "category": "nightlife",
    "name": "360 Istanbul",
    "description": "Rooftop restaurant and club on İstiklal Avenue.",
    "tip": "Check the programme and entry rules for your date. A dinner booking and a club night are different experiences.",
    "source": "https://360istanbul.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=360%20Istanbul%2C%20%C4%B0stiklal%20Cd.%20163%2C%20Beyo%C4%9Flu%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "bova-jazz",
    "area": "beyoglu",
    "areaLabel": "Beyoğlu",
    "side": "europe",
    "category": "nightlife",
    "name": "Bova Jazz Club",
    "description": "Live jazz venue on Mis Sokak off İstiklal Avenue.",
    "tip": "Check the evening line-up and whether there is an admission charge before heading over.",
    "source": "https://turkishjazz.org/en/venues/bova",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bova%20Jazz%20Club%2C%20Mis%20Sk.%2017%2C%20Beyo%C4%9Flu%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "kubbeli-pera",
    "area": "beyoglu",
    "areaLabel": "Beyoğlu",
    "side": "europe",
    "category": "cafes",
    "name": "Kubbeli Lounge",
    "description": "Afternoon tea lounge inside the Pera Palace Hotel.",
    "tip": "Ask the hotel about tea service times and reservations. Pair it with a visit to Pera Museum.",
    "source": "https://perapalace.com/en/restaurants/kubbeli-lounge/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kubbeli%20Lounge%2C%20Pera%20Palace%20Hotel%2C%20Beyo%C4%9Flu%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "mandabatmaz",
    "area": "beyoglu",
    "areaLabel": "Beyoğlu",
    "side": "europe",
    "category": "cafes",
    "name": "Mandabatmaz",
    "description": "Turkish coffee shop off İstiklal Avenue.",
    "tip": "Choose the sweetness when ordering. Ask for sade if you prefer no sugar.",
    "source": "https://www.mandabatmaz.com.tr/iletisim",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mandabatmaz%2C%20Olivia%20Ge%C3%A7idi%201%2FA%2C%20Beyo%C4%9Flu%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "zorlu-psm",
    "area": "besiktas",
    "areaLabel": "Beşiktaş",
    "side": "europe",
    "category": "nightlife",
    "name": "Zorlu PSM",
    "description": "Concert and theatre venue in Zorlu Center.",
    "tip": "Confirm the hall on your ticket. Allow time to find the entrance inside the complex.",
    "source": "https://www.zorlupsm.com/en/visit",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Zorlu%20PSM%2C%20Zorlu%20Center%20Levaz%C4%B1m%2C%20Be%C5%9Fikta%C5%9F%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "moc-nisantasi",
    "area": "sisli",
    "areaLabel": "Şişli",
    "side": "europe",
    "category": "cafes",
    "name": "MOC Nişantaşı",
    "description": "Speciality coffee shop on Şakayık Street.",
    "tip": "Look for the Teşvikiye branch when mapping your walk.",
    "source": "https://moc.com.tr/pages/subeler",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=MOC%20Ni%C5%9Fanta%C5%9F%C4%B1%2C%20%C5%9Eakay%C4%B1k%20Sk.%204%2FA%2C%20%C5%9Ei%C5%9Fli%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "baylan-kadikoy",
    "area": "kadikoy",
    "areaLabel": "Kadıköy",
    "side": "asia",
    "category": "cafes",
    "name": "Baylan Kadıköy",
    "description": "Patisserie serving Kup Griye, an ice cream dessert with caramel.",
    "tip": "Allow time to sit down after a wander through the market.",
    "source": "https://baylangida.com/iletisim",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Baylan%20Kad%C4%B1k%C3%B6y%2C%20Muvakk%C4%B1thane%20Cd.%209A%2C%20Kad%C4%B1k%C3%B6y%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "fazil-bey",
    "area": "kadikoy",
    "areaLabel": "Kadıköy",
    "side": "asia",
    "category": "cafes",
    "name": "Fazıl Bey’in Türk Kahvesi",
    "description": "Turkish coffee shop in the Kadıköy market district.",
    "tip": "Let the grounds settle before your first sip and leave the last little bit in the cup.",
    "source": "https://www.fazilbey.com.tr/konum?lang=en",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Faz%C4%B1l%20Bey%E2%80%99in%20T%C3%BCrk%20Kahvesi%2C%20Serasker%20Cd.%201%2FA%2C%20Kad%C4%B1k%C3%B6y%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "basta-kadikoy",
    "area": "kadikoy",
    "areaLabel": "Kadıköy",
    "side": "asia",
    "category": "food",
    "name": "Basta! Street Food Bar",
    "description": "Dürüm wraps near Kadıköy market.",
    "tip": "Use the Sakız Sokak address for the street food branch.",
    "source": "https://www.bastafood.com/iletisim-1",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Basta!%20Street%20Food%20Bar%2C%20Sak%C4%B1z%20Sk.%201%2C%20Kad%C4%B1k%C3%B6y%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "viktor-levi",
    "area": "moda",
    "areaLabel": "Moda",
    "side": "asia",
    "category": "nightlife",
    "name": "Viktor Levi Moda",
    "description": "Restaurant and wine bar on Damacı Sokak.",
    "tip": "Ask about garden seating when booking in warmer months.",
    "source": "https://www.viktorlevimoda.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Viktor%20Levi%20Moda%2C%20Damac%C4%B1%20Sk.%204%2C%20Moda%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "kanaat-uskudar",
    "area": "uskudar",
    "areaLabel": "Üsküdar",
    "side": "asia",
    "category": "food",
    "name": "Kanaat Lokantası",
    "description": "Lokanta serving stews, vegetable dishes and Turkish desserts.",
    "tip": "Look at the daily selection before choosing. Ask what is served with your main dish.",
    "source": "https://www.kanaatlokantasi.com.tr/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kanaat%20Lokantas%C4%B1%2C%20Selmani%20Pak%20Cd.%209%2C%20%C3%9Csk%C3%BCdar%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  },
  {
    "id": "old-java-galata",
    "area": "galata",
    "areaLabel": "Galata",
    "side": "europe",
    "category": "cafes",
    "name": "Old Java Galata",
    "description": "Coffee shop on Tatar Beyi Street near Galata Tower.",
    "tip": "Search for the Galata branch. The Cihangir address takes you to another neighbourhood.",
    "source": "https://www.istanbrew.com/brand/old-java",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Old%20Java%20Galata%2C%20Tatar%20Beyi%20Sk.%208%2C%20Galata%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  }
];
const photos={
  "besiktas-books": {
    "image": "assets/img/guide/besiktas-books.webp",
    "imageAlt": "Entrance to Beşiktaş ferry pier",
    "context": "Pier exterior · bookshop nearby",
    "photoCredit": {
      "label": "Ygmr01 / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Be%C5%9Fikta%C5%9F_%C4%B0skelesi_%C4%B0stanbul_IMG_0613.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped."
    }
  },
  "yeldegirmeni-cafes": {
    "image": "assets/img/guide/yeldegirmeni-cafes.webp",
    "imageAlt": "Corner building on Karakolhane Street in Yeldeğirmeni",
    "context": "Neighbourhood street view",
    "photoCredit": {
      "label": "Vano111ru / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Building_at_Rasimpa%C5%9Fa_Karakolhane_Soka%C4%9F%C4%B1_No._47.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped."
    }
  },
  "sultanahmet-sand-coffee-workshop": {
    "image": "assets/img/guide/sultanahmet-sand-coffee-workshop.webp",
    "imageAlt": "Turkish coffee being poured from a copper pot",
    "context": "Illustration of the technique, not the workshop",
    "photoCredit": {
      "label": "oğulcan bakiler, soner k. / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Cezve_-_kumda_kahve.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized, converted to WebP and displayed cropped."
    }
  },
  "two-continents-food": {
    "image": "assets/img/guide/two-continents-food.webp",
    "imageAlt": "Stack of sesame-covered simit",
    "context": "Example street food · tour menu varies",
    "photoCredit": {
      "label": "Wiki leylek / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:%22Simit,%22_a_Traditional_Turkish_Street_Food_16.11.2026.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "changes": "Resized, converted to WebP and displayed cropped."
    }
  },
  "karakoy-after-rain": {
    "image": "assets/img/routes/karakoy-after-rain.webp",
    "imageAlt": "Stone façades along a Karaköy street",
    "photoCredit": {
      "label": "Metuboy / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Streets_of_Karak%C3%B6y_in_%C4%B0stanbul.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Street view in Karaköy · Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "moda-cafe-streets": {
    "image": "assets/img/routes/moda-cafe-streets.webp",
    "imageAlt": "Tram tracks and shopfronts on Moda Caddesi",
    "photoCredit": {
      "label": "Vano111ru / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Moda_Caddesi.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Moda Caddesi · street view · Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "grand-bazaar-rooftops-tour": {
    "image": "assets/img/routes/grand-bazaar-rooftops-tour.webp",
    "imageAlt": "Painted vaults inside Istanbul’s Grand Bazaar",
    "photoCredit": {
      "label": "Ibrahim Husain Meraj / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Roof_of_Grand_Bazaar_in_Istanbul.JPG",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "changes": "Grand Bazaar interior · location photo · Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "karabatak": {
    "image": "assets/img/venues/karabatak.webp",
    "imageAlt": "Outdoor tables outside Karabatak in Karaköy",
    "photoCredit": {
      "label": "Dor Shabashewitz / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Karabatak_cafe_in_Karak%C3%B6y.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "ismet-baba": {
    "image": "assets/img/venues/ismet-baba.webp",
    "imageAlt": "The waterfront entrance to İsmet Baba in Kuzguncuk",
    "photoCredit": {
      "label": "Oxorca / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:%C4%B0smet_Baba_Bal%C4%B1k_Restaurant_giri%C5%9Fi.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "viktor-levi": {
    "image": "assets/img/venues/viktor-levi.webp",
    "imageAlt": "The two-storey façade of Viktor Levi in Moda",
    "photoCredit": {
      "label": "Chromehoney / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Viktor_Levi_%C5%9Earap_Evi_2026_(2).jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "uncular-gastronomi-sokagi": {
    "image": "assets/img/venues/uncular-gastronomi-sokagi.webp",
    "imageAlt": "Outdoor dining under strings of lights on Uncular Caddesi",
    "photoCredit": {
      "label": "Codas / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Uncular_cd.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "recaizade-street": {
    "image": "assets/img/venues/recaizade-street.webp",
    "imageAlt": "Row houses with projecting windows on Recaizade Street",
    "photoCredit": {
      "label": "Vano111ru / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Recaizade_Sokak_S%C4%B1ra_Evleri.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "baylan-kadikoy": {
    "image": "assets/img/venues/baylan-kadikoy.webp",
    "imageAlt": "Baylan’s Kup Griye served in a tall dessert glass",
    "photoCredit": {
      "label": "Basak / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:20230419_Kup_Griye,_Baylan_Pastanesi.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "kubbeli-pera": {
    "image": "assets/img/venues/kubbeli-pera.webp",
    "imageAlt": "Chandeliers and red armchairs in the Kubbeli Lounge at Pera Palace",
    "photoCredit": {
      "label": "Canerol86 / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Kubbeli_Saloon_2.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "sultanahmet-koftesi": {
    "image": "assets/img/venues/sultanahmet-koftesi.webp",
    "imageAlt": "The sign and entrance to Tarihi Sultanahmet Köftecisi",
    "photoCredit": {
      "label": "Sultanahmetkoftecisi / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Tarihi_Sultanahmet_K%C3%B6ftecisi_-_panoramio.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "hafiz-sirkeci": {
    "image": "assets/img/venues/hafiz-sirkeci.webp",
    "imageAlt": "Trays of Turkish delight from Hafız Mustafa",
    "photoCredit": {
      "label": "Maurice Flesier / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Turkish_delight_from_Hac%C4%B1_%C4%B0smail_Hakk%C4%B1zade_Haf%C4%B1z_Mustafa.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "changes": "Resized, converted to WebP and displayed cropped under the same licence."
    }
  },
  "pierre-loti-hill": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Pierre_Loti_Hill_-_View_of_the_Golden_Horn.jpg/960px-Pierre_Loti_Hill_-_View_of_the_Golden_Horn.jpg",
    "imageAlt": "Golden Horn seen from Pierre Loti Hill",
    "photoCredit": {
      "label": "Alena Belova / Exhibo (https://exhibo.art) / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Pierre_Loti_Hill_-_View_of_the_Golden_Horn.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized and displayed cropped under the same licence"
    }
  },
  "anadolu-hisari": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Anadolu_Hisar%C4%B1_Fortress.jpg/960px-Anadolu_Hisar%C4%B1_Fortress.jpg",
    "imageAlt": "Anadolu Hisarı fortress",
    "photoCredit": {
      "label": "mike / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Anadolu_Hisar%C4%B1_Fortress.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized and displayed cropped under the same licence"
    }
  },
  "dolmabahce-palace": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Istanbul_-_Dolmabah%C3%A7e_Palace.jpg/960px-Istanbul_-_Dolmabah%C3%A7e_Palace.jpg",
    "imageAlt": "Dolmabahçe Palace",
    "photoCredit": {
      "label": "Jorge Franganillo / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Istanbul_-_Dolmabah%C3%A7e_Palace.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "crr-harbiye": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Cemal_Re%C5%9Fit_Rey_Concert_Hall_01.jpg/960px-Cemal_Re%C5%9Fit_Rey_Concert_Hall_01.jpg",
    "imageAlt": "Cemal Reşit Rey Concert Hall",
    "photoCredit": {
      "label": "CeeGee / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Cemal_Re%C5%9Fit_Rey_Concert_Hall_01.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Resized and displayed cropped under the same licence"
    }
  },
  "cengelkoy-cinaralti": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Garden_view_from_Tarihi_%C3%87%C4%B1naralt%C4%B1_Tea_Garden%2C_Istanbul%2C_2026.jpg/960px-Garden_view_from_Tarihi_%C3%87%C4%B1naralt%C4%B1_Tea_Garden%2C_Istanbul%2C_2026.jpg",
    "imageAlt": "View from Tarihi Çınaraltı tea garden",
    "photoCredit": {
      "label": "Kutlusafa / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Garden_view_from_Tarihi_%C3%87%C4%B1naralt%C4%B1_Tea_Garden%2C_Istanbul%2C_2026.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "istanbul-toy-museum": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/MuzeumhracekIstanbul_budova.JPG/960px-MuzeumhracekIstanbul_budova.JPG",
    "imageAlt": "Istanbul Toy Museum building",
    "photoCredit": {
      "label": "Warmice01 / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:MuzeumhracekIstanbul_budova.JPG",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Resized and displayed cropped under the same licence"
    }
  },
  "mandabatmaz": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Mandabatmaz_(14099366479).jpg/960px-Mandabatmaz_(14099366479).jpg",
    "imageAlt": "Turkish coffee at Mandabatmaz",
    "photoCredit": {
      "label": "Ryan Snyder / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Mandabatmaz_(14099366479).jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "zorlu-psm": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Zorlu_Performans_Sanatlar%C4%B1_Merkezi_Be%C5%9Fikta%C5%9F_Istanbul%2C_Zorlu_Performing_Arts_Center%2C_Zorlu_PSM%2C_Hall_2022-05.jpg/960px-Zorlu_Performans_Sanatlar%C4%B1_Merkezi_Be%C5%9Fikta%C5%9F_Istanbul%2C_Zorlu_Performing_Arts_Center%2C_Zorlu_PSM%2C_Hall_2022-05.jpg",
    "imageAlt": "Zorlu Performing Arts Centre hall",
    "photoCredit": {
      "label": "Josef Moser / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Zorlu_Performans_Sanatlar%C4%B1_Merkezi_Be%C5%9Fikta%C5%9F_Istanbul%2C_Zorlu_Performing_Arts_Center%2C_Zorlu_PSM%2C_Hall_2022-05.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized and displayed cropped under the same licence"
    }
  },
  "kanaat-uskudar": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/%C3%9Csk%C3%BCdar_Kanaat_Lokantas%C4%B1_(34243555222).jpg/960px-%C3%9Csk%C3%BCdar_Kanaat_Lokantas%C4%B1_(34243555222).jpg",
    "imageAlt": "Kanaat Lokantası in Üsküdar",
    "photoCredit": {
      "label": "John Lubbock / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:%C3%9Csk%C3%BCdar_Kanaat_Lokantas%C4%B1_(34243555222).jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "changes": "Resized and displayed cropped under the same licence"
    }
  }
,
  "yildiz-palace": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/YILDIZ_PALACE.jpg/960px-YILDIZ_PALACE.jpg",
    "imageAlt": "Staircase at Yıldız Palace",
    "photoCredit": {
      "label": "Ahmety911 / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:YILDIZ_PALACE.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Cropped for display"
    }
  },
  "beylerbeyi-palace": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Beylerbeyi_Palace_a.jpg/960px-Beylerbeyi_Palace_a.jpg",
    "imageAlt": "Beylerbeyi Palace",
    "photoCredit": {
      "label": "Nedim Ardoğa / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Beylerbeyi_Palace_a.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Cropped for display"
    }
  },
  "belgrad-forest": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/BelgradForest_%288%29.jpg/960px-BelgradForest_%288%29.jpg",
    "imageAlt": "Main gate to Belgrad Forest in Bahçeköy",
    "photoCredit": {
      "label": "CeeGee / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:BelgradForest_%288%29.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Cropped for display"
    }
  },
  "moda-pier-library": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Moda_Pier_in_April_2026_01.jpg/960px-Moda_Pier_in_April_2026_01.jpg",
    "imageAlt": "Exterior of Moda Pier, home of the library",
    "photoCredit": {
      "label": "Kadı / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Moda_Pier_in_April_2026_01.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "changes": "Cropped for display"
    }
  },
  "yildiz-park": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Y%C4%B1ld%C4%B1z_park.jpg/960px-Y%C4%B1ld%C4%B1z_park.jpg",
    "imageAlt": "Yıldız Park in Beşiktaş",
    "photoCredit": {
      "label": "Samaramco / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Y%C4%B1ld%C4%B1z_park.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "spice-bazaar": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Spice_Bazaar%2C_Istanbul.jpg/960px-Spice_Bazaar%2C_Istanbul.jpg",
    "imageAlt": "Spice Bazaar in Eminönü",
    "photoCredit": {
      "label": "Dudva / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Spice_Bazaar%2C_Istanbul.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "salt-galata": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Salt_Galata%2C_2024.jpg/960px-Salt_Galata%2C_2024.jpg",
    "imageAlt": "Interior of Salt Galata",
    "photoCredit": {
      "label": "Mtls88 / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Salt_Galata%2C_2024.jpg",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "topkapi-palace": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Topkapi_Gate.JPG/960px-Topkapi_Gate.JPG",
    "imageAlt": "Main gate of Topkapı Palace",
    "photoCredit": {
      "label": "Филип Романски / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Topkapi_Gate.JPG",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "baris-manco": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Bar%C4%B1%C5%9F_Man%C3%A7o_museum01.JPG/960px-Bar%C4%B1%C5%9F_Man%C3%A7o_museum01.JPG",
    "imageAlt": "Barış Manço Museum in Moda",
    "photoCredit": {
      "label": "Szoszv / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Bar%C4%B1%C5%9F_Man%C3%A7o_museum01.JPG",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "museum-of-innocence": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/The_Museum_of_Innocence.jpg/960px-The_Museum_of_Innocence.jpg",
    "imageAlt": "Museum of Innocence in Çukurcuma",
    "photoCredit": {
      "label": "Fuzheado / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:The_Museum_of_Innocence.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Resized and displayed cropped"
    }
  },
  "maidens-tower": {
    "image": "https://images.unsplash.com/photo-1766826236680-dc2f5529bac5?auto=format&fit=crop&w=800&q=82",
    "imageAlt": "Maiden’s Tower in the Bosphorus",
    "photoCredit": {
      "label": "Julien Goettelmann / Unsplash",
      "url": "https://unsplash.com/photos/istanbuls-bosphorus-strait-with-maidens-tower-and-city-skyline-oX244DoPdb4",
      "license": "Unsplash Licence",
      "licenseUrl": "https://unsplash.com/license",
      "changes": "Cropped for display"
    }
  }
};
Object.assign(photos,{
  "basta-kadikoy": {
    "image": "assets/img/venues/basta-kadikoy.webp",
    "imageAlt": "Basta! Street Food Bar"
  },
  "ciya-sofrasi": {
    "image": "assets/img/venues/ciya-sofrasi.webp",
    "imageAlt": "Çiya Sofrası"
  },
  "duatepe-park": {
    "image": "assets/img/venues/duatepe-park.webp",
    "imageAlt": "Duatepe Park"
  },
  "fazil-bey": {
    "image": "assets/img/venues/fazil-bey.webp",
    "imageAlt": "Fazıl Bey’in Türk Kahvesi"
  },
  "old-java-galata": {
    "image": "assets/img/venues/old-java-galata.webp",
    "imageAlt": "Old Java Galata"
  },
  "kandilli-pastanesi": {
    "image": "assets/img/venues/kandilli-pastanesi.webp",
    "imageAlt": "Kandilli Pastanesi"
  },
  "karga-kadikoy": {
    "image": "assets/img/venues/karga-kadikoy.webp",
    "imageAlt": "Karga"
  },
  "moc-nisantasi": {
    "image": "assets/img/venues/moc-nisantasi.webp",
    "imageAlt": "MOC Nişantaşı"
  },
  "bomonti-moda": {
    "image": "assets/img/venues/bomonti-moda.webp",
    "imageAlt": "Bomonti Moda"
  },
  "sukunet-library": {
    "image": "assets/img/venues/sukunet-library.webp",
    "imageAlt": "Sükûnet Library"
  },
  "the-roof": {
    "image": "assets/img/venues/the-roof.webp",
    "imageAlt": "The Roof"
  },
  "visorante": {
    "image": "assets/img/venues/visorante.webp",
    "imageAlt": "Visorante"
  }
});
// Replace inherited neighbourhood credits only for the supplied venue photos.
for (const id of ["duatepe-park","visorante","the-roof","bomonti-moda","kandilli-pastanesi","sukunet-library","ciya-sofrasi","karga-kadikoy","moc-nisantasi","fazil-bey","basta-kadikoy","old-java-galata"]) {
 const photo=photos[id];
 if(photo?.image==='assets/img/venues/'+id+'.webp'){
  photo.photoCredit={label:'TwoConts submission',url:photo.image,license:'Used with permission',changes:''};
 }
}
photos['fener-red-school-walk']={image:'assets/img/places/red-school.png',imageAlt:'Red brick façade of Fener Greek school',photoCredit:{label:'TwoConts submission',url:'assets/img/places/red-school.png',license:'Used with permission',changes:''}};
Object.assign(photos,{
 "pardon-boulangerie": {
  "image": "assets/img/venues/pardon-boulangerie.jpg",
  "imageAlt": "Pardon bakery sign and waterside tables",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/pardon-boulangerie.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "loi-bosphorus": {
  "image": "assets/img/venues/loi-bosphorus.jpg",
  "imageAlt": "Loi dining room overlooking the Bosphorus",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/loi-bosphorus.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "fransiz-gecidi": {
  "image": "assets/img/venues/fransiz-gecidi.jpg",
  "imageAlt": "Ornate green entrance to Fransız Geçidi",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/fransiz-gecidi.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "roastory-coffee": {
  "image": "assets/img/venues/roastory-coffee.jpg",
  "imageAlt": "Roastory storefront and pavement seating",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/roastory-coffee.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "sirkeci-lokantasi": {
  "image": "assets/img/venues/sirkeci-lokantasi.jpg",
  "imageAlt": "Sirkeci Lokantası tables along the façade",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/sirkeci-lokantasi.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "olden-1772": {
  "image": "assets/img/venues/olden-1772.jpg",
  "imageAlt": "Chandelier and fountain at Olden 1772",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/olden-1772.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "karakoy-gulluoglu": {
  "image": "assets/img/venues/karakoy-gulluoglu.webp",
  "imageAlt": "Karaköy Güllüoğlu shop entrance",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/karakoy-gulluoglu.webp",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "nardis-jazz": {
  "image": "assets/img/venues/nardis-jazz.jpg",
  "imageAlt": "Live performance at Nardis Jazz Club",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/nardis-jazz.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "agora-balat": {
  "image": "assets/img/venues/agora-balat.webp",
  "imageAlt": "Stone courtyard at Agora Meyhanesi",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/agora-balat.webp",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "arnavutkoy-balikcisi": {
  "image": "assets/img/venues/arnavutkoy-balikcisi.jpeg",
  "imageAlt": "Dining table overlooking the Bosphorus",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/arnavutkoy-balikcisi.jpeg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "pandeli": {
  "image": "assets/img/venues/pandeli.jpg",
  "imageAlt": "Pandeli dining room with turquoise tiles",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/pandeli.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "karakoy-lokantasi": {
  "image": "assets/img/venues/karakoy-lokantasi.jpg",
  "imageAlt": "Illuminated Karaköy restaurant storefront",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/karakoy-lokantasi.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "mikla-pera": {
  "image": "assets/img/venues/mikla-pera.jpg",
  "imageAlt": "Mikla rooftop tables at night",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/mikla-pera.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "360-istanbul": {
  "image": "assets/img/venues/360-istanbul.jpg",
  "imageAlt": "360 Istanbul terrace in evening light",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/360-istanbul.jpg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 },
 "bova-jazz": {
  "image": "assets/img/venues/bova-jazz.jpeg",
  "imageAlt": "Amber-lit bar at Bova Jazz Club",
  "photoCredit": {
   "label": "TwoConts submission",
   "url": "assets/img/venues/bova-jazz.jpeg",
   "license": "Used with permission",
   "changes": "Cropped for display"
  }
 }
});
window.extraPlaces.push(...additions);
for(const p of window.TwoContsData.places.concat(window.extraPlaces)){
 if(p.id==='sultanahmet-three-landmarks-tour')p.context='Blue Mosque · location photo';
 if(p.id==='fener-balat-walking-tour')p.context='Balat · neighbourhood photo';
 if(Object.hasOwn(photos,p.id))Object.assign(p,photos[p.id],{imageCaption:''});
 if(typeof p.image==='string'&&p.image.startsWith('assets/'))p.image='/'+p.image;
 if(typeof p.photoCredit?.url==='string'&&p.photoCredit.url.startsWith('assets/'))p.photoCredit={...p.photoCredit,url:'/'+p.photoCredit.url};
}
})();
