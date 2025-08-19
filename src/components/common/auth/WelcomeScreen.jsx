import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import Logo from '../../common/Logo';
import Button from '../../common/button';

const WelcomeScreen = () => {
  const { navigateTo } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Logo />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome to PopX</h1>
          <p className="text-gray-600 mb-12 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        
        <div className="space-y-4">
          <Button onClick={() => navigateTo('signup')}>
            Create Account
          </Button>
          <Button variant="secondary" onClick={() => navigateTo('login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;