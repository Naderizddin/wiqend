
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Modal from './ui/Modal';
import AuthForm from './AuthForm';
import { UserRole } from '../types';

const Header: React.FC = () => {
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const handleLoginSuccess = () => {
    setAuthModalOpen(false);
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="text-3xl font-bold text-teal-600">
              Wiqend <span className="text-gray-500">ويكند</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
                <NavLink to="/" className={({isActive}) => `text-lg font-medium ${isActive ? 'text-teal-500' : 'text-gray-600'} hover:text-teal-500 transition`}>الرئيسية</NavLink>
                {isAuthenticated && user?.role === UserRole.Owner && (
                    <NavLink to="/dashboard" className={({isActive}) => `text-lg font-medium ${isActive ? 'text-teal-500' : 'text-gray-600'} hover:text-teal-500 transition`}>لوحة التحكم</NavLink>
                )}
            </nav>
            <div className="flex items-center">
              {isAuthenticated && user ? (
                <div className="relative group">
                  <button className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-gray-100 rounded-full">
                    <span className="font-medium">{user.name}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 group-hover:opacity-100 transition-opacity invisible group-hover:visible">
                    <div className="px-4 py-2 text-sm text-gray-700">
                        نقاط الولاء: {user.loyaltyPoints || 0}
                    </div>
                    <a href="#/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">الملف الشخصي</a>
                    <button onClick={logout} className="block w-full text-right px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">تسجيل الخروج</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="px-6 py-2 bg-teal-500 text-white font-semibold rounded-lg shadow-md hover:bg-teal-600 transition"
                >
                  تسجيل الدخول
                </button>
              )}
            </div>
          </div>
        </div>
      </header>
      <Modal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} title="تسجيل الدخول أو إنشاء حساب">
        <AuthForm onLoginSuccess={handleLoginSuccess} />
      </Modal>
    </>
  );
};

export default Header;
