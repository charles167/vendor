import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TextInput from '../components/TextInput';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    emailOrPhone: 'store@test.com', 
    password: 'password',           
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(formData.emailOrPhone, formData.password);
      navigate('/overview'); 
    } catch (err) {
      setError(err.message);
    }
  };
    
  const FormCard = ({ children }) => (
    <div className="w-full max-w-sm md:max-w-md bg-white p-8 rounded-lg shadow-xl">
        {children}
    </div>
  );

  return (
    <div className="min-h-screen flex">
      {/* LEFT SECTION (Maroon background with illustration) */}
      <div className="hidden md:flex w-1/2 lg:w-2/5 xl:w-1/3 bg-brand-bg relative items-center justify-center p-8">
        <div className="absolute top-4 left-4">
            <Link to="/" className="text-white text-3xl hover:text-gray-200 transition">&larr;</Link>
        </div>
        <div className="w-full max-w-xs">
            <img src="https://via.placeholder.com/400x400/800000/FFFFFF?text=Illustration" alt="Login Illustration" className="w-full h-auto object-cover" />
        </div>
      </div>

      {/* RIGHT SECTION (Login Form) */}
      <div className="w-full md:w-1/2 lg:w-3/5 xl:w-2/3 flex flex-col justify-center items-center bg-gray-50 p-6 sm:p-12 md:bg-white">
        <FormCard>
            <div className="text-center mb-6">
                {/* Logo text color adjusted */}
                <div className="text-4xl font-bold text-gray-800 flex items-center justify-center">
                    <span className='align-middle mr-2 text-stat-dark-red'></span>
                    <img src="https://via.placeholder.com/30x30/FFFFFF/000000?text=🍽️" alt="Mealsection Logo" className="h-8 w-8 mr-2 inline-block" />
                    Mealsection
                </div>
                <p className="text-xs tracking-widest text-gray-500 mt-1">"CAMPUS CRAFTED, DELIVERED DAILY"</p>
            </div>
            
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 hidden">Login</h2> {/* Hidden as per image */}
            
            <form onSubmit={handleSubmit}>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                
                <TextInput
                    label="Email or Phone"
                    name="emailOrPhone"
                    placeholder="Enter your email or phone number"
                    value={formData.emailOrPhone}
                    onChange={handleChange}
                    required
                />
                <TextInput
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center">
                        <input
                            id="rememberMe"
                            name="rememberMe"
                            type="checkbox"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                            className="h-4 w-4 text-brand-red border-gray-300 rounded focus:ring-brand-red"
                        />
                        <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-900 select-none">Remember Me</label>
                    </div>
                    <Link to="/forgot-password" className="text-sm font-medium text-brand-red hover:text-brand-maroon">Forgot Password?</Link>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition duration-150 ${
                        loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-brand-red hover:bg-brand-maroon'
                    }`}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>

            <div className="mt-6 text-center">
                <span className="text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/signup" className="font-medium text-brand-red hover:text-brand-maroon">Sign Up.</Link>
                </span>
            </div>
        </FormCard>
      </div>
    </div>
  );
};

export default LoginPage;