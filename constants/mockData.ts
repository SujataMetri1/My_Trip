export interface Trip {
  id: string;
  destination: string;
  country: string;
  date: string;
  returnDate: string;
  image: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  price: number;
  description: string;
  photos: string[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  category: string;
}

export interface SavedPlace {
  id: string;
  name: string;
  address: string;
  type: string;
}

export const MOCK_TRIPS: Trip[] = [
  {
    id: 'Paris2026',
    destination: 'Paris',
    country: 'France',
    date: 'Jun 15, 2026',
    returnDate: 'Jun 22, 2026',
    image: 'https://picsum.photos/seed/paris/400/200',
    status: 'upcoming',
    price: 1250,
    description:
      'A romantic week in the City of Light. Visit the Eiffel Tower, explore the Louvre, and enjoy the finest French cuisine along the banks of the Seine.',
    photos: [
      'https://picsum.photos/seed/paris1/800/400',
      'https://picsum.photos/seed/paris2/800/400',
      'https://picsum.photos/seed/paris3/800/400',
    ],
  },
  {
    id: 'Tokyo2026',
    destination: 'Tokyo',
    country: 'Japan',
    date: 'Aug 10, 2026',
    returnDate: 'Aug 20, 2026',
    image: 'https://picsum.photos/seed/tokyo/400/200',
    status: 'upcoming',
    price: 2100,
    description:
      'Discover the vibrant metropolis of Tokyo — from ancient temples and zen gardens to futuristic technology and world-class cuisine.',
    photos: [
      'https://picsum.photos/seed/tokyo1/800/400',
      'https://picsum.photos/seed/tokyo2/800/400',
      'https://picsum.photos/seed/tokyo3/800/400',
    ],
  },
  {
    id: 'Bali2025',
    destination: 'Bali',
    country: 'Indonesia',
    date: 'Dec 20, 2025',
    returnDate: 'Jan 2, 2026',
    image: 'https://picsum.photos/seed/bali/400/200',
    status: 'completed',
    price: 980,
    description:
      'A blissful holiday in the Island of the Gods — rice terraces, surf, temples, and unforgettable sunsets.',
    photos: [
      'https://picsum.photos/seed/bali1/800/400',
      'https://picsum.photos/seed/bali2/800/400',
      'https://picsum.photos/seed/bali3/800/400',
    ],
  },
];

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 'nyc',
    name: 'New York',
    country: 'USA',
    image: 'https://picsum.photos/seed/nyc/400/300',
    rating: 4.8,
    category: 'City',
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    image: 'https://picsum.photos/seed/rome/400/300',
    rating: 4.9,
    category: 'Historical',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    image: 'https://picsum.photos/seed/maldives/400/300',
    rating: 4.7,
    category: 'Beach',
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    image: 'https://picsum.photos/seed/sydney/400/300',
    rating: 4.6,
    category: 'City',
  },
  {
    id: 'safari',
    name: 'Serengeti',
    country: 'Tanzania',
    image: 'https://picsum.photos/seed/safari/400/300',
    rating: 4.9,
    category: 'Adventure',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    image: 'https://picsum.photos/seed/dubai/400/300',
    rating: 4.5,
    category: 'Luxury',
  },
];

export const MOCK_SAVED_PLACES: SavedPlace[] = [
  { id: '1', name: 'Eiffel Tower', address: 'Champ de Mars, Paris', type: 'Landmark' },
  { id: '2', name: 'Le Jules Verne', address: 'Eiffel Tower 2nd floor, Paris', type: 'Restaurant' },
  { id: '3', name: 'Senso-ji Temple', address: 'Asakusa, Tokyo', type: 'Temple' },
  { id: '4', name: 'Ubud Monkey Forest', address: 'Ubud, Bali', type: 'Nature' },
];

export const MOCK_USER = {
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  avatar: 'https://picsum.photos/seed/avatar/100/100',
  tripsCount: 12,
  countriesCount: 8,
  reviewsCount: 24,
};

// ─── Search & Booking ────────────────────────────────────────────────────────

export interface FlightResult {
  id: string;
  airline: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  stops: number;
}

export interface HotelResult {
  id: string;
  name: string;
  location: string;
  stars: number;
  rating: number;
  pricePerNight: number;
  amenities: string[];
  image: string;
}

export interface TrainResult {
  id: string;
  operator: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
}

export const MOCK_FLIGHTS: FlightResult[] = [
  {
    id: 'fl1',
    airline: 'Air France',
    from: 'New York (JFK)',
    to: 'Paris (CDG)',
    departure: '10:30',
    arrival: '23:45',
    duration: '7h 15m',
    price: 489,
    stops: 0,
  },
  {
    id: 'fl2',
    airline: 'Delta Airlines',
    from: 'New York (JFK)',
    to: 'Paris (CDG)',
    departure: '13:00',
    arrival: '07:20+1',
    duration: '8h 20m',
    price: 412,
    stops: 1,
  },
  {
    id: 'fl3',
    airline: 'United Airlines',
    from: 'New York (EWR)',
    to: 'Paris (CDG)',
    departure: '22:15',
    arrival: '12:30+1',
    duration: '7h 45m',
    price: 375,
    stops: 0,
  },
];

export const MOCK_HOTELS: HotelResult[] = [
  {
    id: 'ht1',
    name: 'Hôtel Le Marais',
    location: 'Le Marais, Paris',
    stars: 4,
    rating: 4.6,
    pricePerNight: 145,
    amenities: ['Free WiFi', 'Breakfast', 'Bar'],
    image: 'https://picsum.photos/seed/hotel1/400/200',
  },
  {
    id: 'ht2',
    name: 'Grand Opéra Suites',
    location: 'Opera District, Paris',
    stars: 5,
    rating: 4.9,
    pricePerNight: 320,
    amenities: ['Spa', 'Pool', 'Rooftop', 'Concierge'],
    image: 'https://picsum.photos/seed/hotel2/400/200',
  },
  {
    id: 'ht3',
    name: 'Montmartre Boutique Inn',
    location: 'Montmartre, Paris',
    stars: 3,
    rating: 4.3,
    pricePerNight: 89,
    amenities: ['Free WiFi', 'City View'],
    image: 'https://picsum.photos/seed/hotel3/400/200',
  },
];

export const MOCK_TRAINS: TrainResult[] = [
  {
    id: 'tr1',
    operator: 'Eurostar',
    from: 'London St Pancras',
    to: 'Paris Gare du Nord',
    departure: '09:01',
    arrival: '12:26',
    duration: '2h 25m',
    price: 85,
  },
  {
    id: 'tr2',
    operator: 'TGV',
    from: 'Paris Gare de Lyon',
    to: 'Amsterdam Centraal',
    departure: '10:22',
    arrival: '14:48',
    duration: '3h 26m',
    price: 59,
  },
  {
    id: 'tr3',
    operator: 'Thalys',
    from: 'Paris Nord',
    to: 'Brussels Midi',
    departure: '14:55',
    arrival: '16:22',
    duration: '1h 27m',
    price: 39,
  },
];

// ─── Itinerary Management ─────────────────────────────────────────────────────

export type ActivityType = 'flight' | 'hotel' | 'activity' | 'food' | 'transport';

export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  type: ActivityType;
  location: string;
}

export interface DayPlan {
  day: number;
  date: string;
  activities: Activity[];
}

export interface TripItinerary {
  tripId: string;
  days: DayPlan[];
}

export const MOCK_ITINERARIES: TripItinerary[] = [
  {
    tripId: 'Paris2026',
    days: [
      {
        day: 1,
        date: 'Jun 15, 2026',
        activities: [
          {
            id: 'p1a1',
            time: '10:30',
            title: 'Flight Departure',
            description: 'Air France AF007 — JFK → CDG',
            type: 'flight',
            location: 'JFK Airport, New York',
          },
          {
            id: 'p1a2',
            time: '23:45',
            title: 'Arrive in Paris',
            description: 'Land at Charles de Gaulle. Transfer to hotel.',
            type: 'flight',
            location: 'CDG Airport, Paris',
          },
        ],
      },
      {
        day: 2,
        date: 'Jun 16, 2026',
        activities: [
          {
            id: 'p2a1',
            time: '09:00',
            title: 'Hotel Check-in',
            description: 'Hôtel Le Marais — early check-in',
            type: 'hotel',
            location: 'Le Marais, Paris',
          },
          {
            id: 'p2a2',
            time: '11:00',
            title: 'Eiffel Tower Visit',
            description: 'Guided tour of the Eiffel Tower. Book summit tickets in advance.',
            type: 'activity',
            location: 'Champ de Mars, Paris',
          },
          {
            id: 'p2a3',
            time: '13:30',
            title: 'Lunch at Café de Flore',
            description: 'Classic French bistro in Saint-Germain-des-Prés',
            type: 'food',
            location: '172 Blvd Saint-Germain, Paris',
          },
          {
            id: 'p2a4',
            time: '15:30',
            title: 'Louvre Museum',
            description: 'Explore world-famous art including the Mona Lisa.',
            type: 'activity',
            location: 'Rue de Rivoli, Paris',
          },
          {
            id: 'p2a5',
            time: '19:30',
            title: 'Seine River Cruise',
            description: 'Evening cruise along the Seine with city lights.',
            type: 'transport',
            location: 'Pont de l\'Alma, Paris',
          },
        ],
      },
      {
        day: 3,
        date: 'Jun 17, 2026',
        activities: [
          {
            id: 'p3a1',
            time: '10:00',
            title: 'Versailles Day Trip',
            description: 'RER C train to Palace of Versailles and gardens.',
            type: 'activity',
            location: 'Palace of Versailles',
          },
          {
            id: 'p3a2',
            time: '14:00',
            title: 'Garden Picnic',
            description: 'Picnic in the Versailles gardens with local cheese & wine.',
            type: 'food',
            location: 'Gardens of Versailles',
          },
          {
            id: 'p3a3',
            time: '19:00',
            title: 'Dinner at Le Jules Verne',
            description: 'Fine dining on the 2nd floor of the Eiffel Tower.',
            type: 'food',
            location: 'Eiffel Tower, 2nd Floor, Paris',
          },
        ],
      },
    ],
  },
  {
    tripId: 'Tokyo2026',
    days: [
      {
        day: 1,
        date: 'Aug 10, 2026',
        activities: [
          {
            id: 't1a1',
            time: '09:00',
            title: 'Flight to Tokyo',
            description: 'JAL JL006 — JFK → HND',
            type: 'flight',
            location: 'JFK Airport, New York',
          },
        ],
      },
      {
        day: 2,
        date: 'Aug 11, 2026',
        activities: [
          {
            id: 't2a1',
            time: '08:00',
            title: 'Arrive at Haneda',
            description: 'Customs and immigration. Take Keikyu Line to city.',
            type: 'flight',
            location: 'Haneda Airport, Tokyo',
          },
          {
            id: 't2a2',
            time: '11:00',
            title: 'Hotel Check-in',
            description: 'Shinjuku Grand Hotel',
            type: 'hotel',
            location: 'Shinjuku, Tokyo',
          },
          {
            id: 't2a3',
            time: '14:00',
            title: 'Senso-ji Temple',
            description: 'Tokyo\'s oldest temple in Asakusa.',
            type: 'activity',
            location: 'Asakusa, Tokyo',
          },
          {
            id: 't2a4',
            time: '18:00',
            title: 'Ramen Dinner',
            description: 'Ichiran Ramen — Hakata-style solo ramen experience.',
            type: 'food',
            location: 'Shinjuku, Tokyo',
          },
        ],
      },
    ],
  },
];
