import { useState } from 'react';
import { Button } from '../UI/Button';
import { AuthModal } from './AuthModal';

export const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const openModal = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsModalOpen(true);
  };
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-gray-900">Matrix Mingle</h1>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-4">
            <a href="#features" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
              Features
            </a>
            <a href="#examples" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
              Examples
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
              Pricing
            </a>
          </nav>
          
          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline"
              onClick={() => openModal('login')}
            >
              Log In
            </Button>
            <Button
              onClick={() => openModal('signup')}
            >
              Sign Up Free
            </Button>
          </div>

          {/* Auth Modal */}
          <AuthModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            mode={authMode}
          />
        </div>
      </div>
    </header>
  );
};
