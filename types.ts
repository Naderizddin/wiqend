
export enum PropertyCategory {
  Chalet = 'شاليهات',
  Farm = 'مزارع',
  Ranch = 'جواخير',
  RestHouse = 'استراحات',
  Boat = 'طرادات',
  Caravan = 'كرفانات',
}

export enum PropertyType {
  Family = 'عائلي',
  Youth = 'شبابي',
}

export enum Location {
  Hawalli = 'حولي',
  Salmiya = 'السالمية',
  Jahra = 'الجهراء',
  Ahmadi = 'الأحمدي',
  Farwaniya = 'الفروانية',
  MubarakAlKabeer = 'مبارك الكبير',
}

export enum BookingType {
    SpecificDay = 'يوم محدد',
    Weekend = 'نهاية الأسبوع',
    Weekday = 'داخل الأسبوع',
    Occasion = 'مناسبة معينة',
}

export interface PriceSchema {
  weekday: number;
  weekend: number;
  fullWeek: number;
  fullWeekend: number;
  occasions: { [key: string]: number };
}

export interface Property {
  id: string;
  name: string;
  category: PropertyCategory;
  type: PropertyType;
  location: Location;
  priceSchema: PriceSchema;
  securityDeposit: number;
  description: string;
  images: string[];
  videoUrl?: string;
  checkIn: string;
  checkOut: string;
  overnightStay: boolean;
  ownerId: string;
  rating: number;
  reviews: Review[];
}

export interface Review {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    images?: string[];
    date: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  userId: string;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  bookingType: BookingType;
}

export enum UserRole {
    Customer = 'customer',
    Owner = 'owner'
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  loyaltyPoints?: number;
}
