'use client';

import { useState } from 'react';
import axios from '@/lib/axios';
import browserStorageApi from '../utils/storage';
import toastr from '../utils/toastr';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email_error, setEmailError] = useState('');
  const [password_error, setPasswordError] = useState('');

  const clearFormErrors = () => {
    setEmailError('');
    setPasswordError('');
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
      axios.post('/login', { email, password })
      .then((res) => {
        if (res.status === 200) { 
          clearFormErrors();
            if (browserStorageApi) {
              browserStorageApi.sessionStorage.setItem('token', res.data.token);
              browserStorageApi.sessionStorage.setItem('user', res.data.user);
            }
            toastr.success('Login successful!').then(() => {
                window.location.href = '/admin';
            });
        }})
        .catch((error) => {
          clearFormErrors();
           toastr.error('Login failed. Please check your credentials and try again.');
           if(error.response.status === 422) {
            const errors = error.response.data;
            setEmailError(errors.email ? errors.email.join(', ') : '');
            setPasswordError(errors.password ? errors.password.join(', ') : '');
            return
           }
        });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center text-gray-900">Administrator Login</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={ `mt-1 block w-full text-slate-900 px-3 py-2 border ${email_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
              placeholder='Email'
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className= { `mt-1 block w-full text-slate-900 px-3 py-2 border ${password_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
              placeholder='Password'
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Login. {isSubmitting && (<span className="animate-pulse">... processing</span>)}
          </button>
        </form>
      </div>
    </div>
  );
}