
export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  destinations: string[];
  price?: string;
  included: string[];
  image: string;
  description: string;
}

export interface Vehicle {
  id: string;
  type: string;
  capacity: string;
  features: string[];
  image: string;
}

export interface BookingData {
  packageId: string;
  startDate: string;
  persons: number;
  days: number;
  message?: string;
}

export interface Review {
  id: string;
  name: string;
  country: string;
  rating: number;
  comment: string;
  date: string;
}
