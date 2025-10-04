import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TextInput from '../components/TextInput';

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    storeName: '', password: '', fullName: '', emailOrPhone: '', university: '',
    profilePicture: null, termsAccepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'file' ? files[0] : value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
        alert("You must agree to the terms and conditions.");
        return;
    }
    console.log('Sign Up Data:', formData);
    alert('Sign Up Successful! Redirecting to login...');
  };
    
  const universities = ['University A', 'University B', 'University C'];

  const FormCard = ({ children }) => (
    <div className="w-full max-w-sm md:max-w-md bg-white p-8 rounded-lg shadow-xl">
        {children}
    </div>
  );

  return (
    <div className="min-h-screen flex">
      {/* LEFT SECTION (Maroon background with illustration) - Desktop/Tablet */}
      <div className="hidden md:flex w-1/2 lg:w-2/5 xl:w-1/3 bg-brand-bg relative items-center justify-center p-8">
        <div className="absolute top-4 left-4">
            <Link to="/login" className="text-white text-3xl hover:text-gray-200 transition">&larr;</Link>
        </div>
        <div className="w-full max-w-xs">
            <div className='aspect-square bg-brand-maroon/50 rounded-full flex items-center justify-center text-white text-3xl'>Illustration</div>
        </div>
      </div>

      {/* RIGHT SECTION (Sign Up Form) */}
      <div className="w-full md:w-1/2 lg:w-3/5 xl:w-2/3 flex flex-col justify-center items-center bg-gray-50 p-6 sm:p-12 md:bg-white">
        <FormCard>
            <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-800 flex items-center justify-center">
                    <span className='align-middle mr-2'>🍽️</span>MealSection
                </div>
                <p className="text-xs tracking-widest text-gray-500 mt-1">"CAMPUS CRAFTED, DELIVERED DAILY"</p>
            </div>
            <h2 className="text-xl font-semibold mb-6 text-gray-800">Sign Up</h2>

            <form onSubmit={handleSubmit}>
                <TextInput label="Store Name" name="storeName" required value={formData.storeName} onChange={handleChange} />
                <TextInput label="Full Name" name="fullName" required value={formData.fullName} onChange={handleChange} />
                <TextInput label="Password" type="password" name="password" required value={formData.password} onChange={handleChange} />
                <TextInput label="Email or Phone" name="emailOrPhone" required value={formData.emailOrPhone} onChange={handleChange} />

                <div className="mb-4">
                    <label htmlFor="university" className="block text-sm font-medium text-gray-700">Your University <span className="text-red-500 ml-1">*</span></label>
                    <select
                        id="university" name="university" value={formData.university} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white focus:outline-none focus:ring-brand-red focus:border-brand-red sm:text-sm"
                    >
                        <option value="" disabled>Select your university</option>
                        {universities.map((uni) => (<option key={uni} value={uni}>{uni}</option>))}
                    </select>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Upload Profile Picture</label>
                    <input
                        type="file" name="profilePicture" onChange={handleChange} accept="image/*"
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-red/10 file:text-brand-red hover:file:bg-brand-red/20"
                    />
                </div>

                <div className="flex items-start mb-6">
                    <input
                        id="termsAccepted" name="termsAccepted" type="checkbox" checked={formData.termsAccepted} onChange={handleChange}
                        className="h-4 w-4 text-brand-red border-gray-300 rounded mt-1 focus:ring-brand-red"
                    />
                    <label htmlFor="termsAccepted" className="ml-2 block text-sm text-gray-900">
                        By clicking "Sign Up", you agree with the <Link to="/terms" className="font-medium text-brand-red hover:text-brand-maroon">terms and conditions</Link>
                    </label>
                </div>

                <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-red hover:bg-brand-maroon transition duration-150"
                >Sign Up</button>
            </form>

            <div className="mt-6 text-center">
                <span className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-brand-red hover:text-brand-maroon">Login</Link>
                </span>
            </div>
        </FormCard>
      </div>
    </div>
  );
};

export default SignUpPage;