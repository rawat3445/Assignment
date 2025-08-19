import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import WelcomeScreen from "./components/common/auth/WelcomeScreen.jsx";
import LoginForm from './components/common/auth/LoginForm';
import Signup from './components/common/auth/Signup';
import AccountSetting from './components/common/auth/profile/AccountSetting';

// Main App Component
const AppContent = () => {
  const { currentScreen } = useAuth();

  return (
    <div className="font-sans">
      {currentScreen === 'welcome' && <WelcomeScreen />}
      {currentScreen === 'login' && <LoginForm />}
      {currentScreen === 'signup' && <Signup />}
      {currentScreen === 'profile' && <AccountSetting />}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;