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
  "description": "Walk along Uncular Caddesi towards Yeni Valide Mosque. This stretch of former hardware shops now has cafés and restaurants. For grilled meatballs, look for Altı Üstü Kırk Köfte.",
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
    "description": "Climb above the Spice Bazaar for a Turkish lunch in rooms lined with blue tiles.",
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
    "description": "A sit-down meal on Kemankeş Caddesi, with Turkish home-style dishes at lunch and meze in the evening.",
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
    "description": "Pair grilled meatballs with piyaz, a bean salad, between visits to the historic sights.",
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
    "description": "Take a break from the old city lanes with a Turkish milk pudding or a piece of baklava.",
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
    "description": "Plan a special dinner around contemporary Anatolian cooking high above the Pera district.",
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
    "description": "A rooftop restaurant and club on İstiklal Avenue for an evening with city views.",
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
    "description": "Look for live jazz in a small venue off İstiklal Avenue on Mis Sokak.",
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
    "description": "Pause for afternoon tea beneath the domes of the Pera Palace Hotel.",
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
    "description": "Slip off İstiklal Avenue for a small cup of thick, foamy Turkish coffee.",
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
    "description": "Pick a concert or theatre performance at this multi-stage venue in Zorlu Center.",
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
    "description": "A speciality coffee stop on Şakayık Street while browsing the boutiques of Nişantaşı.",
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
    "description": "Try the patisserie’s signature Kup Griye, an ice cream dessert with caramel crunch.",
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
    "description": "Stop for a traditional Turkish coffee among the market streets of Kadıköy.",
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
    "description": "Choose a dürüm, a filled flatbread wrap, for a quick meal near the Kadıköy market.",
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
    "description": "Finish a Moda walk with dinner and a glass of Turkish wine on Damacı Sokak.",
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
    "description": "A traditional lokanta near the waterfront for stews, vegetable dishes and Turkish desserts.",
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
    "description": "Break up the hillside walk around Galata Tower with a coffee on cobbled Tatar Beyi Street.",
    "tip": "Search for the Galata branch. The Cihangir address takes you to another neighbourhood.",
    "source": "https://www.istanbrew.com/brand/old-java",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Old%20Java%20Galata%2C%20Tatar%20Beyi%20Sk.%208%2C%20Galata%2C%20%C4%B0stanbul%2C%20T%C3%BCrkiye"
  }
];
const photos={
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
window.extraPlaces.push(...additions);
for(const p of window.TwoContsData.places.concat(window.extraPlaces)){
 if(Object.hasOwn(photos,p.id))Object.assign(p,photos[p.id],{imageCaption:''});
}
})();
