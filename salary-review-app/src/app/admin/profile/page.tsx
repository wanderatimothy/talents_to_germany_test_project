'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from '@/lib/axios';
import toastr from '@/app/utils/toastr';
import { user } from '@/app/types/user';
import DashboardLayout from '@/components/DashboardLayout';
import browserStorageApi from '@/app/utils/storage';

export default function ProfilePage() {
  const [user, setUser] = useState<user | null>(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirmation, setNewPasswordConfirmation] = useState('');

  const [isSubmittingProfile, setIsSubmittingProfile] = useState(false);
  const [name_error, setNameError] = useState('');
  const [email_error, setEmailError] = useState('');
  const [password_error, setPasswordError] = useState('');
  const [old_password_error, setOldPasswordError] = useState('');
const [isSubmittingPasswordChange, setIsSubmittingPassword] = useState(false);


  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = browserStorageApi?.sessionStorage.getItem('user');
      if (storedUser) {
        setUser(storedUser);
      }
    }
  }, []);

  const handleProfileUpdate = (e: React.FormEvent) => {
    setIsSubmittingProfile(true);
    e.preventDefault();
    axios.put('/profile', user)
      .then(() => {
        toastr.success('Profile updated successfully.');
        if (user) {
          browserStorageApi?.sessionStorage.setItem('user', user);
        }
      })
      .catch((error) => {
        if(error.response.status === 422) {
          const errors = error.response.data;
          setNameError(errors.name ? errors.name.join(', ') : '');
          setEmailError(errors.email ? errors.email.join(', ') : '');
          toastr.error('Please fix the errors in the form. Then try again.');
          return;
        }
        if (user) {
          browserStorageApi?.sessionStorage.setItem('user', user);
        }
        toastr.error('Failed to update profile.');
      }).finally(() => {
        setIsSubmittingProfile(false);
      });
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingPassword(true);
    axios.post('/reset-password', {
      old_password: oldPassword,
      new_password: newPassword,
      new_password_confirmation: newPasswordConfirmation,
    })
      .then(() => {
        toastr.success('Password updated successfully.');
        setOldPassword('');
        setNewPassword('');
        setNewPasswordConfirmation('');
      })
      .catch((error) => {
        if (error.response.status === 422) {
          toastr.error('Please fix the errors in the form. Then try again.');
          const errors = error.response.data;
          setOldPasswordError(errors.old_password ? errors.old_password.join(', ') : '');
          setPasswordError(errors.new_password ? errors.new_password.join(', ') : '');
        } else {
          toastr.error('Failed to update password.');
        }
      }).finally(() => {
        setIsSubmittingPassword(false);
      });
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <DashboardLayout>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-4 text-slate-900">
        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Profile</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Update Profile</h2>
              <form onSubmit={handleProfileUpdate}>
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
                    className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${name_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                  />
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
                    Save
                  </button>
                </div>
              </form>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Reset Password</h2>
              <form onSubmit={handlePasswordReset}>
                <div className="mb-4">
                  <label className="block text-gray-700">Old Password</label>
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${old_password_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${password_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700">Confirm New Password</label>
                  <input
                    type="password"
                    value={newPasswordConfirmation}
                    onChange={(e) => setNewPasswordConfirmation(e.target.value)}
                    className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${password_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                  />
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
                    Reset Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}