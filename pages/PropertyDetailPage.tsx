
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPropertyById, submitBooking } from '../services/mockApi';
import { generateActivitySuggestions } from '../services/geminiService';
import { Property, BookingType } from '../types';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

const PropertyDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const [bookingType, setBookingType] = useState<BookingType>(BookingType.SpecificDay);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isBooking, setIsBooking] = useState(false);
  const [activitySuggestions, setActivitySuggestions] = useState('');
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      setIsLoading(true);
      const propData = await getPropertyById(id);
      if (propData) {
        setProperty(propData);
        setMainImage(propData.images[0]);
      }
      setIsLoading(false);
    };
    fetchProperty();
  }, [id]);
  
  const handleBooking = async () => {
    if (!isAuthenticated) {
        alert("الرجاء تسجيل الدخول أولاً للقيام بالحجز.");
        return;
    }
    setIsBooking(true);
    // Mock booking logic
    const bookingDetails = { propertyId: property?.id, bookingType, date: selectedDate };
    const result = await submitBooking(bookingDetails);
    setIsBooking(false);
    if (result.success) {
        navigate(`/confirmation/${result.bookingId}`);
    } else {
        alert("فشل الحجز. الرجاء المحاولة مرة أخرى.");
    }
  };

  const fetchSuggestions = useCallback(async () => {
    if (!property) return;
    setIsFetchingSuggestions(true);
    const suggestions = await generateActivitySuggestions(property);
    setActivitySuggestions(suggestions.replace(/-/g, '•'));
    setIsFetchingSuggestions(false);
  }, [property]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><p>جاري التحميل...</p></div>;
  }

  if (!property) {
    return <div className="text-center py-20"><h2 className="text-2xl">لم يتم العثور على العقار</h2></div>;
  }
  
  const getPrice = () => {
      switch(bookingType) {
          case BookingType.Weekend: return property.priceSchema.weekend;
          case BookingType.Weekday: return property.priceSchema.fullWeek;
          default: return property.priceSchema.weekday;
      }
  }
  
  const totalPrice = getPrice() + property.securityDeposit;

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Image Gallery */}
        <div>
          <img src={mainImage} alt={property.name} className="w-full h-[500px] object-cover rounded-xl shadow-lg mb-4" />
          <div className="flex space-x-2 space-x-reverse">
            {property.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${property.name} ${index + 1}`}
                className={`w-24 h-24 object-cover rounded-lg cursor-pointer transition ${mainImage === img ? 'ring-4 ring-teal-500' : 'opacity-70 hover:opacity-100'}`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8">
          {/* Property Details */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold text-gray-800">{property.name}</h1>
            <p className="text-lg text-gray-600 mt-2">{property.location} - {property.type}</p>
            <div className="border-t my-6"></div>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
             <div className="mt-6">
                <Button onClick={fetchSuggestions} isLoading={isFetchingSuggestions}>
                    اقترح أنشطة قريبة
                </Button>
                {activitySuggestions && (
                    <div className="mt-4 p-4 bg-teal-50 rounded-lg border-r-4 border-teal-500">
                        <h4 className="font-bold mb-2">اقتراحاتنا لك:</h4>
                        <pre className="whitespace-pre-wrap font-sans text-gray-700">{activitySuggestions}</pre>
                    </div>
                )}
            </div>
          </div>
          
          {/* Booking Widget */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
              <h2 className="text-2xl font-bold mb-4">احجز الآن</h2>
              <div className="space-y-4">
                 <div>
                    <label className="font-medium">نوع الحجز</label>
                    <select value={bookingType} onChange={(e) => setBookingType(e.target.value as BookingType)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                        {Object.values(BookingType).map(bt => <option key={bt} value={bt}>{bt}</option>)}
                    </select>
                 </div>
                 <div>
                     {/* A real calendar component would go here */}
                     <label className="font-medium">التاريخ</label>
                     <input type="date" className="mt-1 block w-full p-2 border-gray-300 rounded-md" defaultValue={new Date().toISOString().substring(0, 10)}/>
                 </div>
              </div>
              <div className="border-t my-4"></div>
              <div className="space-y-2">
                  <div className="flex justify-between"><span>سعر الإيجار</span><span className="font-semibold">{getPrice()} د.ك</span></div>
                  <div className="flex justify-between"><span>مبلغ التأمين</span><span className="font-semibold">{property.securityDeposit} د.ك</span></div>
                  <div className="flex justify-between text-xl font-bold"><span>الإجمالي</span><span>{totalPrice} د.ك</span></div>
              </div>
              <Button onClick={handleBooking} isLoading={isBooking} className="w-full mt-6">
                تأكيد الحجز والدفع
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
