


import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import Button from '../../common/button';
import Input from '../../../components/common/Input';
import RadioGroup from '../../../components/common/RadioGroup';


const SignupForm = () => {
  const {  login } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes'
  });

  const handleSubmit = () => {
    if (formData.fullName && formData.email && formData.password) {
      login({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phoneNumber,
        company: formData.companyName,
        isAgency: formData.isAgency
      });
    }
  };

  const handleChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const isFormValid = formData.fullName && formData.phoneNumber && formData.email && formData.password;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start px-6 py-8">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Create your PopX account
          </h1>
        </div>

        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleChange('fullName')}
            required
          />
          
          <Input
            label="Phone number"
            type="tel"
            placeholder="Marry Doe"
            value={formData.phoneNumber}
            onChange={handleChange('phoneNumber')}
            required
          />
          
          <Input
            label="Email address"
            type="email"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={handleChange('email')}
            required
          />
          
          <Input
            label="Password"
            type="password"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={handleChange('password')}
            required
          />
          
          <Input
            label="Company name"
            placeholder="Marry Doe"
            value={formData.companyName}
            onChange={handleChange('companyName')}
          />

          <RadioGroup
            label="Are you an Agency?"
            options={[
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' }
            ]}
            value={formData.isAgency}
            onChange={(value) => setFormData(prev => ({ ...prev, isAgency: value }))}
            required
          />

          <div className="pt-4">
            <Button onClick={handleSubmit} disabled={!isFormValid}>
              Create Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
