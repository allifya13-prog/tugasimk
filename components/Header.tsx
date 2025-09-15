import React from 'react';
import { LogoutIcon } from './IconComponents';

interface HeaderProps {
    isLoggedIn?: boolean;
    onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn = false, onLogout }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">
            Lapor Fasilitas Kampus
            </h1>
        </div>
        {isLoggedIn && (
            <button
                onClick={onLogout}
                className="flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-orange-700 bg-orange-100 hover:bg-orange-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                aria-label="Logout"
            >
                <LogoutIcon className="w-5 h-5 mr-2" />
                Logout
            </button>
        )}
      </div>
    </header>
  );
};

export default Header;