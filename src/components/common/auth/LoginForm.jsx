import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import Input from '../../common/Input';
import { useNavigate } from 'react-router-dom'; // Add this import

const LoginForm = () => {
  const { login } = useAuth(); // Remove navigateTo
  const navigate = useNavigate(); // Add this line
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = () => {
    if (formData.email && formData.password) {
      login({
        name: 'Marry Doe',
        email: formData.email
      });
      navigate('/account'); // Navigate after login (change '/account' to your desired route)
    }
  };

  const handleChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Signin to your PopX account
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange('email')}
            required
          />
          
          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange('password')}
            required
          />

          <Button onClick={handleSubmit} disabled={!formData.email || !formData.password}>
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;