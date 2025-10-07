import React from 'react';
import { useParams, Link } from 'react-router-dom';
// Fix: Import the Button component to resolve compilation error.
import Button from '../components/ui/Button';

const BookingConfirmationPage: React.FC = () => {
    const { bookingId } = useParams<{ bookingId: string }>();

    return (
        <div className="bg-gray-50 flex items-center justify-center min-h-[calc(100vh-80px)]">
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
                    <div className="w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">تم تأكيد حجزك بنجاح!</h1>
                    <p className="text-gray-600 mt-4 text-lg">
                        شكراً لاختيارك Wiqend. تم إرسال تفاصيل الحجز إلى رقم هاتفك.
                    </p>
                    <div className="mt-8 bg-gray-50 p-6 rounded-lg border">
                        <p className="text-sm text-gray-500">رقم الحجز المرجعي</p>
                        <p className="text-2xl font-mono font-semibold text-teal-600 tracking-wider">{bookingId}</p>
                    </div>
                    <div className="mt-6">
                        <p className="text-gray-600">تم إضافة نقاط ولاء إلى حسابك يمكنك استخدامها في حجوزاتك القادمة.</p>
                    </div>
                    <Link to="/">
                        <Button className="mt-10">
                            العودة إلى الصفحة الرئيسية
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmationPage;
