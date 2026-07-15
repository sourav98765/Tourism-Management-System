const packages = [
  { id: "p1", name: "Cox's Bazar Beach Escape", destination: "Cox's Bazar", category: "Beach", days: 4, price: 12500, rating: 4.6, seats: 8, blurb: "The world's longest natural sea beach.", itinerary: ["Arrival", "Sunset at Laboni Point", "Inani beach", "Departure"] },
  { id: "p2", name: "Sundarbans Wildlife Expedition", destination: "Sundarbans", category: "Wildlife", days: 3, price: 15800, rating: 4.8, seats: 5, blurb: "Cruise the mangrove channels and wildlife trails.", itinerary: ["Boat departure", "Karamjal watch tower", "Kotka trail", "Return cruise"] },
  { id: "p3", name: "Sylhet Tea Garden Retreat", destination: "Sylhet", category: "Hill", days: 3, price: 9800, rating: 4.5, seats: 12, blurb: "Tea estates, hills, and swamp forest exploration.", itinerary: ["Arrival", "Tea garden tour", "Jaflong boat ride", "Departure"] }
];

let bookings = [
  { id: "b1", packageId: "p1", name: "Anuj Rahman", email: "anuj@gmail.com", travelers: 2, date: "2026-08-14", status: "Pending", code: null }
];

let enquiries = [
  { id: "e1", name: "Mahin Chowdhury", email: "mahin@gmail.com", packageName: "Sundarbans Wildlife Expedition", message: "Is a private boat available?", resolved: false }
];

const categories = ["All", "Beach", "Wildlife", "Hill", "Adventure"];