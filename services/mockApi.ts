
import { Property, PropertyCategory, PropertyType, Location, User, UserRole, Review } from '../types';

const mockReviews: Review[] = [
    { id: 'r1', userName: 'أحمد', rating: 5, comment: 'مكان رائع ونظيف جداً، كانت إقامة ممتازة!', date: '2023-10-15' },
    { id: 'r2', userName: 'فاطمة', rating: 4, comment: 'الموقع ممتاز وكل شيء كان جيداً، لكن المسبح كان صغيراً.', date: '2023-11-01' },
];

const mockProperties: Property[] = [
  {
    id: '1',
    name: 'شاليه الأحلام العائلي',
    category: PropertyCategory.Chalet,
    type: PropertyType.Family,
    location: Location.Jahra,
    priceSchema: { weekday: 100, weekend: 150, fullWeek: 600, fullWeekend: 400, occasions: { 'New Year': 300 } },
    securityDeposit: 50,
    description: 'شاليه فاخر ومجهز بالكامل لقضاء أمتع الأوقات مع العائلة. يحتوي على مسبح خاص وحديقة وألعاب للأطفال.',
    images: ['https://picsum.photos/800/600?random=1', 'https://picsum.photos/800/600?random=2', 'https://picsum.photos/800/600?random=3'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    checkIn: '14:00',
    checkOut: '12:00',
    overnightStay: true,
    ownerId: 'owner1',
    rating: 4.8,
    reviews: mockReviews,
  },
  {
    id: '2',
    name: 'مزرعة الواحة الخضراء',
    category: PropertyCategory.Farm,
    type: PropertyType.Family,
    location: Location.Ahmadi,
    priceSchema: { weekday: 200, weekend: 300, fullWeek: 1200, fullWeekend: 800, occasions: { 'Eid': 500 } },
    securityDeposit: 100,
    description: 'استمتع بالهدوء والطبيعة في مزرعتنا الواسعة. مثالية للتجمعات الكبيرة والمناسبات الخاصة. بها مساحات خضراء وديوانية.',
    images: ['https://picsum.photos/800/600?random=4', 'https://picsum.photos/800/600?random=5'],
    checkIn: '12:00',
    checkOut: '11:00',
    overnightStay: true,
    ownerId: 'owner1',
    rating: 4.5,
    reviews: [],
  },
  {
    id: '3',
    name: 'استراحة شباب الديوان',
    category: PropertyCategory.RestHouse,
    type: PropertyType.Youth,
    location: Location.Salmiya,
    priceSchema: { weekday: 80, weekend: 120, fullWeek: 500, fullWeekend: 300, occasions: {} },
    securityDeposit: 30,
    description: 'استراحة مخصصة للشباب مع جلسات خارجية وملعب كرة طائرة. موقع مميز وقريب من الخدمات.',
    images: ['https://picsum.photos/800/600?random=6'],
    checkIn: '16:00',
    checkOut: '14:00',
    overnightStay: false,
    ownerId: 'owner2',
    rating: 4.2,
    reviews: [],
  },
    {
    id: '4',
    name: 'طراد النورس البحري',
    category: PropertyCategory.Boat,
    type: PropertyType.Youth,
    location: Location.Hawalli,
    priceSchema: { weekday: 150, weekend: 250, fullWeek: 900, fullWeekend: 600, occasions: {} },
    securityDeposit: 70,
    description: 'رحلة بحرية لا تنسى على متن طراد النورس. مجهز بالكامل لصيد الأسماك والرحلات البحرية.',
    images: ['https://picsum.photos/800/600?random=7', 'https://picsum.photos/800/600?random=8'],
    checkIn: '08:00',
    checkOut: '18:00',
    overnightStay: false,
    ownerId: 'owner2',
    rating: 4.9,
    reviews: [],
  },
   {
    id: '5',
    name: 'كرفان المغامرات المتنقل',
    category: PropertyCategory.Caravan,
    type: PropertyType.Family,
    location: Location.Farwaniya,
    priceSchema: { weekday: 90, weekend: 140, fullWeek: 550, fullWeekend: 350, occasions: {} },
    securityDeposit: 60,
    description: 'اكتشف الكويت مع كرفان المغامرات المجهز بكل وسائل الراحة. مثالي للعائلات الصغيرة ومحبي التخييم.',
    images: ['https://picsum.photos/800/600?random=9'],
    checkIn: '10:00',
    checkOut: '10:00',
    overnightStay: true,
    ownerId: 'owner1',
    rating: 4.6,
    reviews: [],
  },
];


export const getProperties = async (filters: any): Promise<Property[]> => {
  console.log("Filtering with:", filters);
  // In a real app, filters would be sent to the backend
  return new Promise(resolve => {
    setTimeout(() => {
        let filtered = mockProperties;
        if (filters.category) {
            filtered = filtered.filter(p => p.category === filters.category);
        }
        resolve(filtered);
    }, 500);
  });
};

export const getPropertyById = async (id: string): Promise<Property | undefined> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(mockProperties.find(p => p.id === id));
        }, 300);
    });
};

export const verifyUser = async (name: string, phone: string, code: string): Promise<User | null> => {
     return new Promise(resolve => {
        setTimeout(() => {
            if (code === '1234') {
                // Check if user is an owner based on phone number for demo
                if (phone.endsWith('000')) {
                    resolve({ id: 'user-owner-1', name, phone, role: UserRole.Owner });
                } else {
                    resolve({ id: 'user-cust-1', name, phone, role: UserRole.Customer, loyaltyPoints: 150 });
                }
            } else {
                resolve(null);
            }
        }, 1000);
     });
}

export const submitBooking = async (bookingDetails: any): Promise<{success: boolean; bookingId: string}> => {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Booking submitted", bookingDetails);
            resolve({ success: true, bookingId: `WQD-${Date.now()}` });
        }, 1500);
    });
}
