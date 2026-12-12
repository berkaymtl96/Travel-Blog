(() => {
  const data = window.TwoContsData;
  if (!data) return;

  // Bookable experiences also make their relevant neighbourhood filters available.
  if (!data.sides.europe.areas.some(area => area.id === "beyazit")) {
    data.sides.europe.areas.push({ id: "beyazit", label: "Grand Bazaar & Beyazıt", note: "Market lanes, courtyards and crafts" });
  }
  if (data.editorial) data.editorial.intros.beyazit = "Explore the Grand Bazaar district through its market lanes, historic courtyards and workshops. A guided walk can help you discover corners beyond the main shopping routes.";
  if (!data.places.some(place => place.id === "grand-bazaar-rooftops-tour")) {
    data.places.push({
      id: "grand-bazaar-rooftops-tour", side: "europe", area: "beyazit",
      category: "shopping", secondaryCategories: ["hidden"],
      name: "Grand Bazaar: From Rooftops to the Secret Passages",
      kicker: "Guided market and hidden-passage walk",
      description: "Explore the Grand Bazaar district with a guide, discovering traditional shops, artisan workshops and historic courtyards. The experience includes rooftop access for a different perspective on the market.",
      tip: "Check your chosen option for the meeting point, route and current inclusions. Itineraries may change.",
      affiliateUrl: "https://www.getyourguide.com/istanbul-l56/tour-of-grand-bazaarfrom-rooftops-to-the-secret-passages-t643510/?partner_id=GTFXDFQ&utm_medium=online_publisher"
    });
  }
  if (!data.places.some(place => place.id === "sultanahmet-three-landmarks-tour")) {
    const photo = data.places.find(place => place.id === "blue-mosque");
    data.places.push({
      id: "sultanahmet-three-landmarks-tour", side: "europe", area: "sultanahmet", category: "culture",
      name: "Blue Mosque, Hagia Sophia & Basilica Cistern Tour",
      kicker: "Three Sultanahmet landmarks with a guide",
      description: "Explore three of the old city’s major landmarks on a small-group guided tour. The listing includes pre-reserved Hagia Sophia and Basilica Cistern admission alongside a visit to the Blue Mosque.",
      tip: "Check your selected option for the meeting point, language, admission details and visitor requirements before booking.",
      image: photo && photo.image, imageAlt: "Blue Mosque, one of the landmarks on this tour",
      photoCredit: photo && photo.photoCredit,
      affiliateLabel: "Book this Sultanahmet tour",
      affiliateUrl: "https://www.getyourguide.com/istanbul-l56/istanbul-blue-mosque-hagia-sophia-basilica-cistern-tour-t1051517/?partner_id=GTFXDFQ&utm_medium=online_publisher"
    });
  }
  const dolmabahce = data.places.find(place => place.id === "dolmabahce-palace");
  if (dolmabahce) {
    dolmabahce.affiliateUrl = "https://www.getyourguide.com/istanbul-l56/dolmabahce-palace-harem-skip-the-line-entry-audio-guide-t697865/?partner_id=GTFXDFQ&utm_medium=online_publisher";
    dolmabahce.affiliateLabel = "Book Dolmabahçe Palace & Harem tickets";
    dolmabahce.affiliateDescription = "This ticket option includes palace and Harem admission with an audio guide. Check the booking page for entry instructions and audio-guide collection requirements.";
  }
  if (!data.sides.europe.areas.some(area => area.id === "laleli")) {
    data.sides.europe.areas.push({ id: "laleli", label: "Laleli", note: "Old-city streets and a hammam pause" });
  }
  if (data.editorial) data.editorial.intros.laleli = "Laleli is part of Istanbul’s historic peninsula, west of the Grand Bazaar. Plan a Turkish bath experience here around your old-city sightseeing.";
  const balatPhoto = data.places.find(place => place.id === "balat-colourful-houses");
  const newExperiences = [
    {
      id: "uskudar-bosphorus-zipline", side: "asia", area: "uskudar", category: "bosphorus",
      name: "Zipline Adventure with Bosphorus Views", kicker: "Nakkaştepe Park · Üsküdar",
      description: "Ride a zipline over Nakkaştepe Park with views towards the Bosphorus and Istanbul’s skyline. The experience takes place within the park, with equipment and an orientation provided by the operator.",
      tip: "Check current operating conditions, participant requirements and meeting instructions before booking.",
      affiliateLabel: "Book the Nakkaştepe zipline",
      affiliateUrl: "https://www.getyourguide.com/istanbul-l56/istanbul-zipline-with-bosphorus-view-t438955/?partner_id=GTFXDFQ&utm_medium=online_publisher"
    },
    {
      id: "sultanahmet-sand-coffee-workshop", side: "europe", area: "sultanahmet", category: "cafes", secondaryCategories: ["culture"],
      name: "Sand-Brewed Turkish Coffee Workshop", kicker: "A hands-on coffee experience in Sultanahmet",
      description: "Learn how Turkish coffee is prepared using heated sand, explore its cultural significance and taste the finished coffee. A short workshop to pair with a day in the old city.",
      tip: "The listed meeting point is Villa Sphendone Suites in Sultanahmet. Follow the venue and arrival instructions on your booking confirmation.",
      affiliateLabel: "Book the Turkish coffee workshop",
      affiliateUrl: "https://www.getyourguide.com/istanbul-l56/istanbul-sand-brewed-turkish-coffee-workshop-in-old-town-t980464/?partner_id=GTFXDFQ&utm_medium=online_publisher"
    },
    {
      id: "fener-balat-walking-tour", side: "europe", area: "balat", category: "culture", secondaryCategories: ["hidden"],
      name: "Fener & Balat Guided Walking Tour", kicker: "Historic streets and neighbourhood heritage",
      description: "Walk through Fener and Balat with a guide to explore colourful streets and the neighbourhoods’ Greek, Armenian, Jewish and Bulgarian heritage. Discover religious landmarks and the stories behind the area’s historic buildings.",
      tip: "Check the current meeting point and itinerary on your booking. Wear comfortable shoes for the neighbourhood’s slopes and follow visitor guidance at religious sites.",
      image: balatPhoto && balatPhoto.image, imageAlt: "Colourful houses in Balat", photoCredit: balatPhoto && balatPhoto.photoCredit,
      affiliateLabel: "Book the Fener & Balat walking tour",
      affiliateUrl: "https://www.getyourguide.com/istanbul-l56/istanbul-fener-balat-half-day-guided-walking-tour-t454786/?partner_id=GTFXDFQ&utm_medium=online_publisher"
    },
    {
      id: "laleli-private-turkish-bath", side: "europe", area: "laleli", category: "culture",
      name: "Private Turkish Bath, Massage & Spa in the Old City", kicker: "A hammam experience in Laleli",
      description: "Take a break from sightseeing with a Turkish bath experience featuring a body scrub and foam treatment. Massage options vary by package. Bath and massage rooms are private for your booking; sauna, steam room and waiting areas are shared.",
      tip: "Check your selected package for the exact venue, treatment duration and what is included. Follow the provider’s preparation instructions.",
      affiliateLabel: "Book the Turkish bath & spa experience",
      affiliateUrl: "https://www.getyourguide.com/istanbul-l56/istanbul-private-turkish-bath-massage-and-spa-in-old-city-t593344/?partner_id=GTFXDFQ&utm_medium=online_publisher"
    }
  ];
  newExperiences.forEach(experience => {
    if (!data.places.some(place => place.id === experience.id)) data.places.push(experience);
  });
data.places.find(p=>p.id==='galata-tower').affiliateUrl="https://www.getyourguide.com/istanbul-l56/istanbul-galata-tower-entry-ticket-with-audio-guide-t446343/?partner_id=GTFXDFQ&utm_medium=online_publisher";
data.places.push({id:"two-continents-food",name:"Street food across two continents",category:"food",side:"europe",area:"karakoy",description:"Start in Karaköy and cross to Kadıköy with a guide.",tip:"Budget separately for food, drinks and transport. Check the meeting point before leaving.",affiliateUrl:"https://www.getyourguide.com/istanbul-l56/taste-of-istanbul-food-tour-street-food-culture-t1361409/?partner_id=GTFXDFQ&utm_medium=online_publisher"});
})();