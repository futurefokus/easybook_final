const HOTEL_NAMES = [
  'Ritz-Carlton Almaty',
  'Hilton Astana',
  'Rixos Water World Aktau',
  'Shymkent Hotel',
  'Cosmonaut Hotel Karaganda',
  'Renaissance Atyrau Hotel',
  'Jibek Joly Hotel Taraz',
  'Rixos Borovoe',
  'Dvin Hotel Pavlodar',
  'Medeu Hotel Kostanay',
  'Skif Hotel Petropavl',
  'Semey Hotel',
  'Karavansaray Turkistan',
  'Pushkin Hotel Uralsk',
  'Sultan Plaza Kyzylorda',
  'Royal Petrol Hotel Taldykorgan',
  'Amsterdam Hotel Aktobe',
  'Ekibastuz Grand Hotel',
  'Ridder Resort Hotel',
  'Wyndham Garden Burabay'
];

const BASE_HOTEL_SEED_DATA = [
  {
    title: 'Almaty Skyline Suites',
    description: 'Modern city-center hotel with mountain views and business facilities.',
    location: 'Almaty',
    address: '45 Dostyk Avenue, Almaty',
    price_per_night: 82000,
    rating: 4.7,
    available_rooms: 14,
    amenities: ['Wi-Fi', 'Breakfast', 'Gym', 'Airport transfer']
  },
  {
    title: 'Astana Central Residence',
    description: 'Comfortable rooms near administrative district and Expo area.',
    location: 'Astana',
    address: '18 Turan Avenue, Astana',
    price_per_night: 69000,
    rating: 4.5,
    available_rooms: 9,
    amenities: ['Wi-Fi', 'Parking', 'Breakfast']
  },
  {
    title: 'Aktau Seaside Resort',
    description: 'Beachfront resort with private pool and family recreation zone.',
    location: 'Aktau',
    address: '6 Caspian Coast Road, Aktau',
    price_per_night: 125000,
    rating: 4.8,
    available_rooms: 21,
    amenities: ['Pool', 'Spa', 'Wi-Fi', 'Breakfast']
  },
  {
    title: 'Shymkent Garden Hotel',
    description: 'Quiet property with green courtyard and conference hall.',
    location: 'Shymkent',
    address: '102 Tauke Khan Street, Shymkent',
    price_per_night: 56000,
    rating: 4.3,
    available_rooms: 12,
    amenities: ['Wi-Fi', 'Parking', 'Conference room']
  },
  {
    title: 'Karaganda Business Inn',
    description: 'Business-focused hotel with fast check-in and flexible breakfast.',
    location: 'Karaganda',
    address: '11 Bukhar-Zhyrau Avenue, Karaganda',
    price_per_night: 51000,
    rating: 4.1,
    available_rooms: 17,
    amenities: ['Wi-Fi', 'Breakfast', 'Laundry']
  },
  {
    title: 'Atyrau Riverfront Hotel',
    description: 'Riverside accommodation with stylish rooms and restaurant terrace.',
    location: 'Atyrau',
    address: '9 Satpayev Street, Atyrau',
    price_per_night: 74000,
    rating: 4.4,
    available_rooms: 10,
    amenities: ['Wi-Fi', 'Restaurant', 'Airport transfer']
  },
  {
    title: 'Taraz Heritage House',
    description: 'Boutique hotel inspired by local architecture and culture.',
    location: 'Taraz',
    address: '77 Abay Street, Taraz',
    price_per_night: 47000,
    rating: 4.2,
    available_rooms: 8,
    amenities: ['Wi-Fi', 'Breakfast', 'Courtyard']
  },
  {
    title: 'Kokshetau Pine Retreat',
    description: 'Resort-style lodging near forest area and weekend trails.',
    location: 'Kokshetau',
    address: '21 Burabay Road, Kokshetau',
    price_per_night: 63000,
    rating: 4.6,
    available_rooms: 15,
    amenities: ['Wi-Fi', 'Spa', 'Pool', 'Breakfast']
  },
  {
    title: 'Pavlodar City Stay',
    description: 'Affordable downtown option with reliable transport connections.',
    location: 'Pavlodar',
    address: '64 Nazarbayev Avenue, Pavlodar',
    price_per_night: 43000,
    rating: 4,
    available_rooms: 19,
    amenities: ['Wi-Fi', 'Parking']
  },
  {
    title: 'Kostanay Plaza Hotel',
    description: 'Large hotel complex with event halls and modern room inventory.',
    location: 'Kostanay',
    address: '25 Al-Farabi Street, Kostanay',
    price_per_night: 68000,
    rating: 4.5,
    available_rooms: 23,
    amenities: ['Wi-Fi', 'Gym', 'Breakfast', 'Parking']
  },
  {
    title: 'Petropavl Comfort Rooms',
    description: 'Mid-range hotel with practical amenities for short business trips.',
    location: 'Petropavl',
    address: '33 Constitution Street, Petropavl',
    price_per_night: 46000,
    rating: 4.1,
    available_rooms: 13,
    amenities: ['Wi-Fi', 'Laundry', 'Breakfast']
  },
  {
    title: 'Semey Silk Road Hotel',
    description: 'Historic district location with renovated rooms and cafe.',
    location: 'Semey',
    address: '89 Republic Avenue, Semey',
    price_per_night: 52000,
    rating: 4.3,
    available_rooms: 11,
    amenities: ['Wi-Fi', 'Breakfast', 'Restaurant']
  },
  {
    title: 'Turkistan Pilgrim Lodge',
    description: 'Hotel near major landmarks, designed for tourist groups.',
    location: 'Turkistan',
    address: '14 Yassawi Street, Turkistan',
    price_per_night: 59000,
    rating: 4.4,
    available_rooms: 22,
    amenities: ['Wi-Fi', 'Breakfast', 'Tour desk']
  },
  {
    title: 'Uralsk Park View Hotel',
    description: 'City hotel with park-facing rooms and easy public transit.',
    location: 'Uralsk',
    address: '38 Zhangir Khan Street, Uralsk',
    price_per_night: 54000,
    rating: 4.2,
    available_rooms: 16,
    amenities: ['Wi-Fi', 'Parking', 'Gym']
  },
  {
    title: 'Kyzylorda Riverside Suites',
    description: 'Spacious rooms, late check-out options, and quiet surroundings.',
    location: 'Kyzylorda',
    address: '56 Syrdarya Embankment, Kyzylorda',
    price_per_night: 61000,
    rating: 4.3,
    available_rooms: 18,
    amenities: ['Wi-Fi', 'Breakfast', 'Airport transfer']
  },
  {
    title: 'Taldykorgan Hilltop Inn',
    description: 'Cozy stay with scenic city views and family-sized rooms.',
    location: 'Taldykorgan',
    address: '12 Abilai Khan Street, Taldykorgan',
    price_per_night: 50000,
    rating: 4.1,
    available_rooms: 7,
    amenities: ['Wi-Fi', 'Parking', 'Breakfast']
  },
  {
    title: 'Aktobe Junction Hotel',
    description: 'Transport-friendly hotel with 24/7 reception and quick service.',
    location: 'Aktobe',
    address: '5 Mangi El Avenue, Aktobe',
    price_per_night: 55000,
    rating: 4.2,
    available_rooms: 20,
    amenities: ['Wi-Fi', 'Laundry', 'Breakfast']
  },
  {
    title: 'Ekibastuz Comfort Point',
    description: 'Reliable budget-friendly property for short stays.',
    location: 'Ekibastuz',
    address: '17 Miners Street, Ekibastuz',
    price_per_night: 41000,
    rating: 3.9,
    available_rooms: 14,
    amenities: ['Wi-Fi', 'Parking']
  },
  {
    title: 'Ridder Alpine Residence',
    description: 'Mountain-side retreat with winter sports access and warm interiors.',
    location: 'Ridder',
    address: '41 Alpine Lane, Ridder',
    price_per_night: 78000,
    rating: 4.6,
    available_rooms: 10,
    amenities: ['Wi-Fi', 'Spa', 'Breakfast', 'Ski shuttle']
  },
  {
    title: 'Burabay Lake Escape',
    description: 'Leisure hotel near lake attractions with premium family packages.',
    location: 'Burabay',
    address: '3 Lake Drive, Burabay',
    price_per_night: 98000,
    rating: 4.8,
    available_rooms: 24,
    amenities: ['Wi-Fi', 'Pool', 'Spa', 'Breakfast']
  }
];

const HOTEL_SEED_DATA = BASE_HOTEL_SEED_DATA.map((hotel, index) => ({
  ...hotel,
  title: HOTEL_NAMES[index] || hotel.title,
  imageUrl: `https://picsum.photos/seed/easybook-hotel-${index + 1}/1200/800`
}));

module.exports = {
  HOTEL_SEED_DATA
};
