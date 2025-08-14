'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from '@/lib/axios';
import toastr from '@/app/utils/toastr';
import { user } from '@/app/types/user';
import DashboardLayout from '@/components/DashboardLayout';

export default function EditUserPage() {
  const [user, setUser] = useState<user | null>(null);
  const router = useRouter();
  const { id } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name_error, setNameError] = useState('');
  const [email_error, setEmailError] = useState('');
  const [password_error, setPasswordError] = useState('');

  const clearFormErrors = () => {
    setNameError('');
    setEmailError('');
    setPasswordError('');
  };

  useEffect(() => {
    if (id) {
      const fetchUser =  () => {
    
         axios.get(`/users/${id}`)
          .then((res) => {
              if(res.status === 200) {
                  setUser(res.data);
              } else {
                  toastr.error('Failed to fetch user data.');
                  router.push('/admin/users');
              }
          })
          .catch((error) => {
              if(error.response.status === 404) {
                  toastr.error('User not found.');
              } else {
                  toastr.error('Failed to fetch user data.');
              }
              router.push('/admin/users');
          });
          
      };
      fetchUser();
    }
  }, [id]);

  const handleSave =  (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    clearFormErrors();
    if (user) {
   
         axios.put(`/users/${user.id}`, user).
         then((res) => {
             if(res.status === 200) {
                 toastr.success('User updated successfully.').then(() => {
                     router.push('/admin/users');
                 });
             }
         }).catch((error) => {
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
       
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <DashboardLayout>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-4 text-slate-900">
        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Edit User</h1>
          <form onSubmit={handleSave} className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4">
              <label className="block text-gray-700">Name</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${name_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Email</label>
              <input
                type="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${email_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Role</label>
              <select
                value={user.role}
                onChange={(e) => setUser({ ...user, role: e.target.value })}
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
                Save {isSubmitting && <span className="animate-pulse">... processing</span>}
              </button>
            </div>
          </form>
        </div>
      </main>
    </DashboardLayout>
  );
}