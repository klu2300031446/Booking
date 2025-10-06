import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Call the login function from our context.
      // It will either succeed or throw an error.
      await login(credentials);

      // This part only runs on a successful login
      const token = localStorage.getItem('token');
      if (token) {
          const role = JSON.parse(atob(token.split('.')[1])).role;
          if (role === 'ADMIN') navigate('/admin');
          else if (role === 'MANAGER') navigate('/manager');
          else navigate('/dashboard');
      }

    } catch (err) {
      // This part runs if login() throws an error, meaning the credentials were bad.
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 -mt-20">
      <div className="grid md:grid-cols-2 items-center gap-10 max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12">
            <div className="text-left mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Sign In</h2>
                <p className="text-gray-500 mt-2">Welcome back! Please enter your details.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <p className="text-sm text-red-600 bg-red-100 p-3 rounded-lg text-center">{error}</p>}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" name="email" onChange={handleChange} className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500" placeholder="you@example.com" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input type="password" name="password" onChange={handleChange} className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500" placeholder="••••••••" required />
                </div>
                <button type="submit" disabled={loading} className="w-full py-3 px-4 text-white bg-red-600 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-red-400">
                    {loading ? 'Signing In...' : 'Sign In'}
                </button>
            </form>
            <p className="text-sm text-center text-gray-600 mt-8">
                Don't have an account?{' '}
                <Link to="/register" className="font-semibold text-red-600 hover:underline">
                    Register
                </Link>
            </p>
        </div>
        <div className="hidden md:block h-full">
            <img 
                src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Cinema" 
                className="w-full h-full object-cover"
            />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;