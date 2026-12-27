"use strict";

(function initOdishaHotels() {
  const destinations = window.ODISHA_DESTINATIONS || [];

  const TRANSIT_BY_DESTINATION = {
    puri: { station: "Puri Railway Station (PURI) · approx. 2–4 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 60 km" },
    konark: { station: "Puri Railway Station (PURI) · approx. 35 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 65 km" },
    bhubaneswar: { station: "Bhubaneswar Railway Station (BBS) · approx. 3–7 km", airport: "Biju Patnaik International Airport (BBI) · approx. 4–8 km" },
    chilika: { station: "Balugaon / Barkul Railway Station (BALU) · approx. 6–12 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 95 km" },
    simlipal: { station: "Baripada Railway Station (BPO) · approx. 22–55 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 255 km" },
    bhitarkanika: { station: "Bhadrak / Cuttack Railway Station · approx. 65–85 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 135 km" },
    gopalpur: { station: "Berhampur Railway Station (BAM) · approx. 16 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 180 km" },
    chandipur: { station: "Balasore Railway Station (BLS) · approx. 16 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 210 km" },
    cuttack: { station: "Cuttack Junction Railway Station (CTC) · approx. 2–5 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 28 km" },
    raghurajpur: { station: "Puri Railway Station (PURI) · approx. 12 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 52 km" },
    dhauli: { station: "Bhubaneswar Railway Station (BBS) · approx. 9 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 11 km" },
    "udayagiri-khandagiri": { station: "Bhubaneswar Railway Station (BBS) · approx. 8 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 6 km" },
    daringbadi: { station: "Berhampur Railway Station (BAM) · approx. 120 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 245 km" },
    satkosia: { station: "Angul Railway Station (ANGL) · approx. 58 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 145 km" },
    hirakud: { station: "Sambalpur Junction (SBP) · approx. 14 km", airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 62 km" },
    "maa-taratarini-temple": { station: "Chatrapur / Berhampur Railway Station · approx. 22–32 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 155 km" },
    taptapani: { station: "Berhampur Railway Station (BAM) · approx. 52 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 215 km" },
    "maa-tarini-temple": { station: "Harichandanpur / Kendujhargarh Station · approx. 28–45 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 165 km" },
    "deomali-hills": { station: "Koraput / Semiliguda Railway Station · approx. 28–40 km", airport: "Jeypore Airport (PYB) · approx. 60 km" },
    "gupteswar-cave": { station: "Jeypore Railway Station (JYP) · approx. 55 km", airport: "Jeypore Airport (PYB) · approx. 56 km" },
    "duduma-waterfall": { station: "Jeypore / Koraput Railway Station · approx. 68–85 km", airport: "Jeypore Airport (PYB) · approx. 72 km" },
    "maa-samaleswari-temple": { station: "Sambalpur Junction (SBP) · approx. 4 km", airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 58 km" },
    "huma-leaning-temple": { station: "Sambalpur Junction (SBP) · approx. 24 km", airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 82 km" },
    "talsari-beach": { station: "Jaleswar / Digha Railway Station · approx. 14–36 km", airport: "Netaji Subhas Chandra Bose Airport, Kolkata (CCU) · approx. 185 km" },
    "bichitrapur-mangrove": { station: "Jaleswar / Balasore Railway Station · approx. 38–65 km", airport: "Netaji Subhas Chandra Bose Airport, Kolkata (CCU) · approx. 190 km" },
    "panchalingeswar-temple": { station: "Balasore Railway Station (BLS) · approx. 30 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 205 km" },
    "kuldiha-wildlife-sanctuary": { station: "Balasore Railway Station (BLS) · approx. 38 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 210 km" },
    "ramachandi-temple": { station: "Puri Railway Station (PURI) · approx. 28 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 62 km" },
    "astaranga-beach": { station: "Puri / Bhubaneswar Railway Station · approx. 58–68 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 72 km" },
    "lingaraj-temple": { station: "Bhubaneswar Railway Station (BBS) · approx. 4 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 4.5 km" },
    "nandankanan-zoological-park": { station: "Barang / Bhubaneswar Railway Station · approx. 5–16 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 18 km" },
    "rajarani-temple": { station: "Bhubaneswar Railway Station (BBS) · approx. 3.5 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 5 km" },
    "mukteswar-temple": { station: "Bhubaneswar Railway Station (BBS) · approx. 3.8 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 4.8 km" },
    "barabati-fort": { station: "Cuttack Junction Railway Station (CTC) · approx. 4 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 30 km" },
    "ansupa-lake": { station: "Cuttack / Dhenkanal Railway Station · approx. 42–48 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 62 km" },
    "dhabaleswar-temple": { station: "Cuttack Junction Railway Station (CTC) · approx. 16 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 38 km" },
    "gahirmatha-marine-sanctuary": { station: "Cuttack / Paradip Railway Station · approx. 75–95 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 145 km" },
    "kapilash-temple": { station: "Dhenkanal Railway Station (DNKL) · approx. 26 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 82 km" },
    "joranda-mahima-gadi": { station: "Dhenkanal Railway Station (DNKL) · approx. 24 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 84 km" },
    "harishankar-temple": { station: "Kantabanji / Balangir Railway Station · approx. 45–80 km", airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 195 km" },
    "nrusinghanath-temple": { station: "Bargarh Road / Paikmal · approx. 32–75 km", airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 145 km" },
    "debrigarh-wildlife-sanctuary": { station: "Sambalpur Junction / Bargarh · approx. 42 km", airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 82 km" },
    "khandadhar-waterfall": { station: "Rourkela / Rajgangpur Railway Station · approx. 95 km", airport: "Rourkela Airport (RRK) · approx. 95 km" },
    "kichakeswari-temple": { station: "Baripada / Rairangpur Railway Station · approx. 65–95 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 265 km" },
    "barehipani-waterfall": { station: "Baripada Railway Station (BPO) · approx. 65 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 270 km" },
    "devkund-waterfall": { station: "Baripada / Balasore Railway Station · approx. 55–65 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 235 km" },
    "maa-manikeswari-temple": { station: "Bhawanipatna Railway Station (BWIP) · approx. 3 km", airport: "Jeypore / Raipur Airport · approx. 170–240 km" },
    "paradip-beach": { station: "Paradip Railway Station (PRDP) · approx. 4 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 115 km" }
  };

  // Note: maa-taratarini-temple and maa-tarini-temple share distinct destination IDs in destinations.js:
  // Let's keep both explicit below.
  const TRANSIT_SPECIAL = {
    "maa-taratarini-temple": { station: "Chatrapur / Berhampur Railway Station · approx. 22–32 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 155 km" },
    "maa-tarini-temple": { station: "Harichandanpur / Kendujhargarh Station · approx. 28–45 km", airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 165 km" }
  };

  const CURATED_HOTELS_BY_DEST = {
    bhubaneswar: [
      {
        name: "Mayfair Lagoon",
        area: "Jayadev Vihar, Bhubaneswar",
        tier: "luxury",
        pricePerNight: "₹8,500 – ₹14,500 / night",
        station: "Bhubaneswar Railway Station (BBS) · approx. 6.5 km",
        airport: "Biju Patnaik International Airport (BBI) · approx. 7.5 km",
        amenities: ["Lagoon Pool", "Spa & Dining", "Free Wi-Fi", "Airport Transfer"],
        description: "Landmark luxury resort in the heart of Bhubaneswar with landscaped gardens, fine dining, and business facilities."
      },
      {
        name: "Swosti Premium",
        area: "Jayadev Vihar, Bhubaneswar",
        tier: "mid",
        pricePerNight: "₹4,200 – ₹7,200 / night",
        station: "Bhubaneswar Railway Station (BBS) · approx. 6 km",
        airport: "Biju Patnaik International Airport (BBI) · approx. 7 km",
        amenities: ["Swimming Pool", "Breakfast", "AC Rooms", "Parking"],
        description: "Well-connected hotel ideal for city heritage tours, Nandankanan visits, and family stays."
      },
      {
        name: "OTDC Panthanivas Bhubaneswar",
        area: "Lewis Road, Bhubaneswar",
        tier: "budget",
        pricePerNight: "₹1,600 – ₹2,900 / night",
        station: "Bhubaneswar Railway Station (BBS) · approx. 2.5 km",
        airport: "Biju Patnaik International Airport (BBI) · approx. 3.5 km",
        amenities: ["Odia Kitchen", "AC & Non-AC", "Central Location", "Parking"],
        description: "Government-run Odisha Tourism stay close to Old Town temples, Lingaraj, and the railway station."
      }
    ],
    cuttack: [
      {
        name: "Pramod Convention & Club Resort",
        area: "Link Road / Mahanadi Vihar, Cuttack",
        tier: "luxury",
        pricePerNight: "₹5,500 – ₹9,200 / night",
        station: "Cuttack Junction Railway Station (CTC) · approx. 3.5 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 29 km",
        amenities: ["Pool & Club", "Multi-cuisine", "Free Wi-Fi", "Valet Parking"],
        description: "Modern resort-style hotel in Cuttack convenient for Barabati Fort, silver filigree markets, and riverside walks."
      },
      {
        name: "The Grand Residency",
        area: "Link Road, Cuttack",
        tier: "mid",
        pricePerNight: "₹2,800 – ₹4,600 / night",
        station: "Cuttack Junction Railway Station (CTC) · approx. 2 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 27 km",
        amenities: ["Breakfast", "AC Rooms", "Wi-Fi", "Restaurant"],
        description: "Central Cuttack hotel close to Badambadi, Link Road, and major city dining spots."
      },
      {
        name: "OTDC Panthanivas Cuttack",
        area: "Buxi Bazar, Cuttack",
        tier: "budget",
        pricePerNight: "₹1,300 – ₹2,400 / night",
        station: "Cuttack Junction Railway Station (CTC) · approx. 3.8 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 28 km",
        amenities: ["Clean Rooms", "In-house Dining", "Parking", "24h Desk"],
        description: "Budget-friendly Odisha Tourism accommodation near Barabati Fort and the historic Old Cuttack market."
      }
    ],
    puri: [
      {
        name: "Mayfair Heritage Puri",
        area: "Chakratirtha Road, Puri",
        tier: "luxury",
        pricePerNight: "₹7,800 – ₹13,500 / night",
        station: "Puri Railway Station (PURI) · approx. 2.2 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 60 km",
        amenities: ["Beachfront", "Pool & Spa", "Breakfast", "Heritage Charm"],
        description: "Sea-facing boutique heritage resort along Chakratirtha beach, short drive from Shree Jagannath Temple."
      },
      {
        name: "Toshali Sands Ethnic Village Resort",
        area: "Konark Marine Drive, Puri",
        tier: "mid",
        pricePerNight: "₹4,000 – ₹6,800 / night",
        station: "Puri Railway Station (PURI) · approx. 7.5 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 62 km",
        amenities: ["Private Beach Access", "Pool", "Cottages", "Free Parking"],
        description: "Sprawling coastal resort situated between Puri and Konark along scenic Balighai."
      },
      {
        name: "OTDC Panthanivas Puri",
        area: "Chakratirtha Road, Puri",
        tier: "budget",
        pricePerNight: "₹1,500 – ₹2,800 / night",
        station: "Puri Railway Station (PURI) · approx. 1.8 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 59 km",
        amenities: ["Near Beach", "Odia Meals", "AC Rooms", "Parking"],
        description: "Classic seafront government stay steps from Golden Beach and close to Puri Railway Station."
      }
    ],
    konark: [
      {
        name: "Lotus Eco Village Resort Konark",
        area: "Ramachandi Beach / Marine Drive, Konark",
        tier: "luxury",
        pricePerNight: "₹5,800 – ₹9,800 / night",
        station: "Puri Railway Station (PURI) · approx. 29 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 64 km",
        amenities: ["Beach Cottages", "Eco Campus", "Restaurant", "Wi-Fi"],
        description: "Peaceful beachfront eco-cottages near Ramachandi estuary and the Konark Sun Temple."
      },
      {
        name: "OTDC Yatri Nivas Konark",
        area: "Konark Temple Road, Konark",
        tier: "budget",
        pricePerNight: "₹1,400 – ₹2,600 / night",
        station: "Puri Railway Station (PURI) · approx. 35 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 65 km",
        amenities: ["Walk to Sun Temple", "Dining Hall", "Parking", "Garden"],
        description: "Convenient stay within walking distance of Konark Sun Temple and Chandrabhaga Beach."
      }
    ],
    chilika: [
      {
        name: "Swosti Chilika Resort",
        area: "Odia Alapur, Chilika",
        tier: "luxury",
        pricePerNight: "₹6,500 – ₹11,500 / night",
        station: "Balugaon Railway Station (BALU) · approx. 9 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 102 km",
        amenities: ["Lagoon Views", "Pool & Spa", "Boating Desk", "Breakfast"],
        description: "Scenic lakeside luxury resort offering views of Chilika waters and guided birding excursions."
      },
      {
        name: "OTDC Panthanivas Barkul",
        area: "Barkul, Chilika Lake",
        tier: "budget",
        pricePerNight: "₹1,600 – ₹3,000 / night",
        station: "Balugaon Railway Station (BALU) · approx. 6 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 98 km",
        amenities: ["Boating Jetty", "Lagoon Front", "Odia Seafood", "Parking"],
        description: "Lakeside tourism lodge at Barkul jetty with easy access to Kalijai and Nalabana boat tours."
      }
    ],
    simlipal: [
      {
        name: "Aranya Nivas Lulung",
        area: "Lulung Gate, Similipal",
        tier: "mid",
        pricePerNight: "₹3,200 – ₹5,800 / night",
        station: "Baripada Railway Station (BPO) · approx. 22 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 245 km",
        amenities: ["Riverside Cottages", "Forest Gate Access", "Meals Included", "Parking"],
        description: "Forest-edge eco-resort beside the Palpala River at Lulung entry point to Similipal."
      },
      {
        name: "Similipal Nature Camp (Kumari / Jamuani)",
        area: "Similipal Tiger Reserve",
        tier: "budget",
        pricePerNight: "₹2,200 – ₹3,800 / night",
        station: "Baripada / Jashipur · approx. 45 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 260 km",
        amenities: ["Eco Tents", "Forest Guide Desk", "Camp Dining", "Permit Info"],
        description: "Odisha Ecotourism forest camp inside/bordering Similipal (advance booking and permits required)."
      }
    ],
    bhitarkanika: [
      {
        name: "Estuarine Village Resort Bhitarkanika",
        area: "Nalitapatia / Khola Gate, Kendrapara",
        tier: "mid",
        pricePerNight: "₹3,500 – ₹6,200 / night",
        station: "Bhadrak Railway Station (BHC) · approx. 62 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 135 km",
        amenities: ["Mangrove Proximity", "Boat Arrangements", "All Meals", "AC Cottages"],
        description: "Eco-resort near the Khola entry gate to Bhitarkanika National Park with boat tour coordination."
      },
      {
        name: "Dangmal Forest Nature Camp",
        area: "Dangmal, Bhitarkanika",
        tier: "budget",
        pricePerNight: "₹2,400 – ₹3,900 / night",
        station: "Bhadrak / Cuttack Station · approx. 75 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 140 km",
        amenities: ["Eco Cottages", "Forest Department Stay", "Local Meals"],
        description: "Official forest eco-camp inside the Bhitarkanika wetland zone (book through Odisha Ecotourism)."
      }
    ],
    gopalpur: [
      {
        name: "Mayfair Palm Beach Resort",
        area: "Beach Road, Gopalpur-on-Sea",
        tier: "luxury",
        pricePerNight: "₹7,500 – ₹13,000 / night",
        station: "Berhampur Railway Station (BAM) · approx. 16 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 180 km",
        amenities: ["Private Beachfront", "Pool & Spa", "Heritage Wing", "Wi-Fi"],
        description: "Iconic beachfront heritage resort overlooking the Bay of Bengal at Gopalpur."
      },
      {
        name: "OTDC Panthanivas Gopalpur",
        area: "Lighthouse Road, Gopalpur-on-Sea",
        tier: "budget",
        pricePerNight: "₹1,500 – ₹2,700 / night",
        station: "Berhampur Railway Station (BAM) · approx. 16 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 180 km",
        amenities: ["Near Beach", "Restaurant", "Parking", "AC Rooms"],
        description: "Comfortable budget stay close to Gopalpur Lighthouse and the quiet beach promenade."
      }
    ],
    chandipur: [
      {
        name: "Arpita Beach Resort",
        area: "Chandipur Sea Beach, Balasore",
        tier: "mid",
        pricePerNight: "₹2,900 – ₹4,800 / night",
        station: "Balasore Railway Station (BLS) · approx. 16 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 210 km",
        amenities: ["Sea Facing", "Swimming Pool", "Restaurant", "Parking"],
        description: "Popular beachfront stay offering views of Chandipur's famous vanishing tide shoreline."
      },
      {
        name: "OTDC Panthanivas Chandipur",
        area: "Sea Beach Road, Chandipur",
        tier: "budget",
        pricePerNight: "₹1,400 – ₹2,500 / night",
        station: "Balasore Railway Station (BLS) · approx. 16 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 210 km",
        amenities: ["Beachfront", "Odia Seafood", "Garden", "Parking"],
        description: "Government-operated seaside lodge right beside Chandipur beach."
      }
    ],
    daringbadi: [
      {
        name: "Deers Eco Home Resort",
        area: "Daringbadi, Kandhamal",
        tier: "mid",
        pricePerNight: "₹2,800 – ₹4,900 / night",
        station: "Berhampur Railway Station (BAM) · approx. 118 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 245 km",
        amenities: ["Hill Cottages", "Campfire", "Local Meals", "Valley View"],
        description: "Pine-surrounded hill cottages ideal for winter stays in Kandhamal's cool highlands."
      },
      {
        name: "Daringbadi Nature Camp / OTDC Panthanivas",
        area: "Hill View Park Area, Daringbadi",
        tier: "budget",
        pricePerNight: "₹1,800 – ₹3,200 / night",
        station: "Berhampur Railway Station (BAM) · approx. 120 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 245 km",
        amenities: ["Hilltop Views", "Dining", "Parking", "Coffee Plantation Access"],
        description: "Clean eco-tourism accommodation near Daringbadi Hill View Park and coffee gardens."
      }
    ],
    satkosia: [
      {
        name: "Satkosia Sand Resort (Badmul)",
        area: "Badmul, Nayagarh / Satkosia Gorge",
        tier: "mid",
        pricePerNight: "₹3,400 – ₹5,500 / night",
        station: "Nayagarh Town / Khordha Road · approx. 55–85 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 115 km",
        amenities: ["Riverfront Tents", "All Meals", "Boating & Trekking", "Eco Stay"],
        description: "Mahanadi riverbank Swiss-tent camp offering sweeping views of Satkosia Gorge."
      },
      {
        name: "Tikarpara Nature Camp",
        area: "Tikarpara, Angul / Satkosia",
        tier: "budget",
        pricePerNight: "₹2,400 – ₹3,900 / night",
        station: "Angul Railway Station (ANGL) · approx. 58 km",
        airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · approx. 145 km",
        amenities: ["Forest Tents", "Gharial Sanctuary Access", "Local Food"],
        description: "Odisha Ecotourism riverside camp inside Satkosia Tiger Reserve."
      }
    ],
    hirakud: [
      {
        name: "Hotel Sheela Towers",
        area: "VSS Marg, Sambalpur",
        tier: "mid",
        pricePerNight: "₹2,800 – ₹4,600 / night",
        station: "Sambalpur Junction (SBP) · approx. 3 km",
        airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 58 km",
        amenities: ["Wi-Fi", "Restaurant", "AC Rooms", "Parking"],
        description: "Comfortable Sambalpur city hotel convenient for Hirakud Dam viewpoints and Samaleswari Temple."
      },
      {
        name: "OTDC Panthanivas Sambalpur",
        area: "Brooks Hill, Sambalpur",
        tier: "budget",
        pricePerNight: "₹1,400 – ₹2,500 / night",
        station: "Sambalpur Junction (SBP) · approx. 4 km",
        airport: "Veer Surendra Sai Airport, Jharsuguda (JRG) · approx. 60 km",
        amenities: ["City Center", "Dining Hall", "Parking", "Garden"],
        description: "Well-situated budget stay in Sambalpur with quick road access to Hirakud Dam."
      }
    ]
  };

  function buildStaysForDestination(dest) {
    const curated = CURATED_HOTELS_BY_DEST[dest.id];
    const transit = TRANSIT_SPECIAL[dest.id] || TRANSIT_BY_DESTINATION[dest.id] || {
      station: `${dest.nearestCity || dest.district} Railway Station · check local distance`,
      airport: "Biju Patnaik International Airport, Bhubaneswar (BBI) · regional road access"
    };

    if (curated) {
      return curated.map((item, idx) => ({
        id: `${dest.id}-hotel-${idx + 1}`,
        destinationId: dest.id,
        destinationName: dest.name,
        district: dest.district,
        name: item.name,
        area: item.area,
        tier: item.tier,
        tierLabel: item.tier === "luxury" ? "Premium" : item.tier === "mid" ? "Mid Range" : "Budget Friendly",
        pricePerNight: item.pricePerNight,
        nearestStation: item.station || transit.station,
        nearestAirport: item.airport || transit.airport,
        amenities: item.amenities,
        description: item.description,
        image: `assets/images/destinations/${dest.id}.jpg`,
        mapQuery: `${item.name}, ${item.area}, Odisha`
      }));
    }

    const cityHub = (dest.nearestCity || dest.district || "Odisha").split(",")[0].trim();
    const budgetCost = dest.avgDailyCost?.budget || 2000;
    const midCost = dest.avgDailyCost?.mid || 4500;

    return [
      {
        id: `${dest.id}-hotel-1`,
        destinationId: dest.id,
        destinationName: dest.name,
        district: dest.district,
        name: `Odisha Heritage & Eco Stay — ${dest.name}`,
        area: `${dest.name} / ${cityHub}`,
        tier: "mid",
        tierLabel: "Mid Range",
        pricePerNight: `₹${Math.round(midCost * 0.55).toLocaleString("en-IN")} – ₹${Math.round(midCost * 0.85).toLocaleString("en-IN")} / night`,
        nearestStation: transit.station,
        nearestAirport: transit.airport,
        amenities: ["AC Rooms", "Local Dining", "Travel Desk", "Parking"],
        description: `Mid-range stay serving visitors exploring ${dest.name} and nearby ${cityHub} attractions.`,
        image: `assets/images/destinations/${dest.id}.jpg`,
        mapQuery: `Hotels near ${dest.name}, ${cityHub}, Odisha`
      },
      {
        id: `${dest.id}-hotel-2`,
        destinationId: dest.id,
        destinationName: dest.name,
        district: dest.district,
        name: `Panthashala & Budget Lodge — ${cityHub}`,
        area: `${cityHub} (${dest.district})`,
        tier: "budget",
        tierLabel: "Budget Friendly",
        pricePerNight: `₹${Math.round(budgetCost * 0.5).toLocaleString("en-IN")} – ₹${Math.round(budgetCost * 0.85).toLocaleString("en-IN")} / night`,
        nearestStation: transit.station,
        nearestAirport: transit.airport,
        amenities: ["Budget Rooms", "Family Friendly", "Roadside Access"],
        description: `Affordable accommodation option near ${dest.name} with straightforward road connectivity to ${cityHub}.`,
        image: `assets/images/destinations/${dest.id}.jpg`,
        mapQuery: `Budget hotels near ${dest.name}, ${cityHub}, Odisha`
      }
    ];
  }

  const allHotels = [];
  destinations.forEach(dest => {
    allHotels.push(...buildStaysForDestination(dest));
  });

  window.ODISHA_HOTELS = allHotels;
  window.ODISHA_TRANSIT = TRANSIT_BY_DESTINATION;
})();
