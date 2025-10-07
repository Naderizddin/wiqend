
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import PropertyListPage from './pages/PropertyListPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertyListPage />} />
            <Route path="/property/:id" element={<PropertyDetailPage />} />
            <Route path="/confirmation/:bookingId" element={<BookingConfirmationPage />} />
            <Route path="/dashboard" element={<OwnerDashboardPage />} />
          </Routes>
        </main>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
