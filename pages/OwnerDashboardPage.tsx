
import React, { useState } from 'react';

const OwnerDashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('bookings');

  const renderContent = () => {
    switch (activeTab) {
      case 'bookings':
        return <div>
            <h2 className="text-2xl font-bold mb-4">الحجوزات القادمة</h2>
            <p className="text-gray-600">لا توجد حجوزات قادمة. (محتوى تجريبي)</p>
        </div>;
      case 'properties':
        return <div>
            <h2 className="text-2xl font-bold mb-4">عقاراتي</h2>
             <p className="text-gray-600">هنا ستظهر قائمة عقاراتك. (محتوى تجريبي)</p>
        </div>;
      case 'reports':
        return <div>
            <h2 className="text-2xl font-bold mb-4">التقارير</h2>
            <button className="bg-green-500 text-white px-4 py-2 rounded">تصدير إلى Excel</button>
        </div>;
      default:
        return null;
    }
  };

  const TabButton: React.FC<{tabId: string; label: string}> = ({tabId, label}) => (
    <button
        onClick={() => setActiveTab(tabId)}
        className={`px-4 py-2 text-lg font-semibold rounded-t-lg transition-colors ${
        activeTab === tabId
            ? 'border-b-4 border-teal-500 text-teal-600'
            : 'text-gray-500 hover:text-teal-500'
        }`}
    >
        {label}
    </button>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">لوحة تحكم المالك</h1>
        <div className="bg-white rounded-xl shadow-lg">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 space-x-reverse px-6">
              <TabButton tabId="bookings" label="الحجوزات" />
              <TabButton tabId="properties" label="العقارات" />
              <TabButton tabId="reports" label="التقارير" />
            </nav>
          </div>
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboardPage;
