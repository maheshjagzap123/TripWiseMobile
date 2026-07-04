export type TripStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface Trip {
  id: string;
  tripName: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  memberCount: number;
  totalExpense: number;
  coverImage: string; // remote URL for placeholder images
}

export const mockTrips: Trip[] = [
  {
    id: '1',
    tripName: 'Goa Friends Trip',
    destination: 'Goa, India',
    startDate: '10 Jul 2026',
    endDate: '15 Jul 2026',
    status: 'Upcoming',
    memberCount: 4,
    totalExpense: 24500,
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80',
  },
  {
    id: '2',
    tripName: 'Manali Snow Escape',
    destination: 'Manali, Himachal Pradesh',
    startDate: '20 Aug 2026',
    endDate: '26 Aug 2026',
    status: 'Upcoming',
    memberCount: 6,
    totalExpense: 38000,
    coverImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80',
  },
  {
    id: '3',
    tripName: 'Rajasthan Heritage Tour',
    destination: 'Jaipur, Rajasthan',
    startDate: '05 Mar 2026',
    endDate: '12 Mar 2026',
    status: 'Completed',
    memberCount: 3,
    totalExpense: 52000,
    coverImage: 'https://images.unsplash.com/photo-1477587458883-47145ed6979b?w=600&q=80',
  },
  {
    id: '4',
    tripName: 'Kerala Backwaters',
    destination: 'Alleppey, Kerala',
    startDate: '01 Jan 2026',
    endDate: '06 Jan 2026',
    status: 'Completed',
    memberCount: 2,
    totalExpense: 18700,
    coverImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80',
  },
  {
    id: '5',
    tripName: 'Leh Ladakh Bike Trip',
    destination: 'Leh, Ladakh',
    startDate: '15 Jun 2026',
    endDate: '22 Jun 2026',
    status: 'Cancelled',
    memberCount: 5,
    totalExpense: 0,
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  },
];

export const tripStats = {
  total: mockTrips.length,
  upcoming: mockTrips.filter((t) => t.status === 'Upcoming').length,
  completed: mockTrips.filter((t) => t.status === 'Completed').length,
};
