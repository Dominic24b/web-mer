 import { Link, useLocation } from 'react-router';
import { Menu, X, TreePine, Info } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { path: '/', label: t('home') },
    { path: '/biodiversity', label: t('biodiversity') },
    { path: '/ecotourism', label: t('ecotourism') },
    { path: '/zones', label: t('zones') },
    { path: '/wasur-info', label: t('wasurInfo'), isWasurSpecific: true },
    { path: '/accommodation', label: t('accommodation') },
    { path: '/gallery', label: t('gallery') },
    { path: '/info', label: t('info') },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Enhanced Wasur Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-full flex items-center justify-center shadow-lg">
                <TreePine className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="text-xl font-bold text-emerald-700 leading-tight">
                  TN Wasur
                </div>
                <div className="text-xs text-emerald-600 font-medium leading-tight">
                  Taman Nasional
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-2 py-2 rounded-md transition-colors flex items-center space-x-1 text-sm whitespace-nowrap ${
                  location.pathname === item.path
                    ? 'bg-emerald-100 text-emerald-700'
                    : item.isWasurSpecific
                    ? 'text-emerald-700 hover:bg-emerald-50 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.isWasurSpecific && <Info className="h-4 w-4" />}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link to="/admin/login">
              <Button variant="outline" size="sm">
                Admin
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md flex items-center space-x-2 ${
                  location.pathname === item.path
                    ? 'bg-emerald-100 text-emerald-700'
                    : item.isWasurSpecific
                    ? 'text-emerald-700 hover:bg-emerald-50 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.isWasurSpecific && <Info className="h-4 w-4" />}
                <span>{item.label}</span>
              </Link>
            ))}
            <Link
              to="/admin/login"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 border border-emerald-600 text-emerald-600 rounded-md hover:bg-emerald-50 mt-3"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

