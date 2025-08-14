'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import browserStorageApi from '@/app/utils/storage';
import { user } from '@/app/types/user';
export default function DashboardLayout({ children }: { children: React.ReactNode }) {

  const [user, setUser] = useState<user | null>(null);
  useEffect(() => {
    if (browserStorageApi) {
      const storedUser = browserStorageApi.sessionStorage.getItem('user');
      if (storedUser) {
        console.log('Stored User:', storedUser);
        setUser(storedUser);
      }
    }
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-gradient-to-t from-blue-100 to-blue-600 shadow-xl">
       
        <nav className="mt-5">
          <Link href="/admin" className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 font-bold hover:text-white">
            <svg
              className="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Dashboard
          </Link>
          <Link href="/admin/submissions" className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 font-bold hover:text-white">
            <svg
              className="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2m-4 0h4m-4 0V3m0 2v2m0-2h4m-4 0a2 2 0 01-2-2h8a2 2 0 01-2 2v2m-4 6h.01M12 14h.01M12 17h.01"
              />
            </svg>
            Submissions
          </Link>
          <Link href="/admin/users" className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 font-bold hover:text-white">
            <svg
              className="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3"
              />
            </svg>
            User Management
          </Link>
        </nav>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center p-4 bg-white border-b">
          <div>
            <Link href="/admin/profile" className='text-slate-900 hover:underline'>
                 Profile
            </Link>
          </div>
          <Link href="/admin/profile" className='text-slate-900'>{user?.name}</Link>
        </header>
        {children}
      </div>
    </div>
  );
}