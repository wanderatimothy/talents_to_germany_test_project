'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from '@/lib/axios';
import toastr from '@/app/utils/toastr';
import { user } from '@/app/types/user';
import DashboardLayout from '@/components/DashboardLayout';
import browserStorageApi from '@/app/utils/storage';

export default function CreateUserPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('staff');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name_error, setNameError] = useState('');
  const [email_error, setEmailError] = useState('');
  const [password_error, setPasswordError] = useState('');

  const clearFormErrors = () => {
    setNameError('');
    setEmailError('');
    setPasswordError('');
  };

  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<user | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = browserStorageApi?.sessionStorage.getItem('user');
      if (storedUser) {
        const parsedUser = storedUser;
        setCurrentUser(parsedUser);
        if (parsedUser.role !== 'admin') {
          router.push('/admin');
        }
      }
    }
  }, [router]);

  const handleSubmit =  (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
      axios.post('/users', { name, email, password, role })
      .then((res) => {
        if (res.status === 201) {
          clearFormErrors();
          setName('');
          setEmail('');
          setPassword('');
           toastr.success('User created successfully.');
          router.push('/admin/users');
        }
      })
      .catch((error) => {
        if(error.response.status === 422) {
          const errors = error.response.data;
          setNameError(errors.name ? errors.name.join(', ') : '');
          setEmailError(errors.email ? errors.email.join(', ') : '');
          setPasswordError(errors.password ? errors.password.join(', ') : '');
          toastr.error('Please fix the errors in the form. Then try again.');
          return;
        }
      })
      .finally(() => {
        setIsSubmitting(false);
      });
     
   
  };

  if (currentUser?.role !== 'admin') {
    return null;
  }

  return (
    <DashboardLayout>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-4 text-slate-900">
        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Create Staff / Admin</h1>
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4">
              <label className="block text-gray-700">Name</label>
              <input
                type="text"
                value={name}
                placeholder='Enter Account Owners Name'
                onChange={(e) => setName(e.target.value)}
                className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${name_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}

              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                placeholder='Enter email address'
                onChange={(e) => setEmail(e.target.value)}
                className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${email_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}

              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Password</label>
              <input
                type="password"
                value={password}
                placeholder='Set Account Password'
                onChange={(e) => setPassword(e.target.value)}
                className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${password_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}

              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                 className="mt-1 block w-full px-3 py-2 text-slate-900 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="flex justify-end">
              <button type="button" onClick={() => router.push('/admin/users')} className="mr-2 px-4 py-2 bg-gray-300 rounded">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
                Create { isSubmitting && <span className="animate-pulse">... processing</span> }
              </button>
            </div>
          </form>
        </div>
      </main>
    </DashboardLayout>
  );
}