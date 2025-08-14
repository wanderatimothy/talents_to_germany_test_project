'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import browserStorageApi from '@/app/utils/storage';

const Navbar = () => {
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (browserStorageApi) {
      const token = browserStorageApi.sessionStorage.getItem('token');
      if (token) {
        setToken(token);
      }
    }
  }, []);

  const handleLogout = () => {
    if (browserStorageApi) {
      browserStorageApi.sessionStorage.removeItem('token');
      browserStorageApi.sessionStorage.removeItem('user');
    }
    setToken(null);
    router.push('/login');
  };

  return (
    <nav className="bg-indigo-400 p-4 shadow-xl">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white text-lg font-bold">
          Salary Review Form
        </Link>
        {token ? (
          <button
            onClick={handleLogout}
            className="text-white hover:text-gray-300 bg-gradient-to-l from-red-400 to-red-700 px-2 py-1 rounded-md"
          >
            Logout
          </button>
        ) : (
          <Link
            href="/login"
            className="text-white hover:text-gray-300 bg-gradient-to-l from-blue-500 to-blue-700 px-4 py-2 rounded-md"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;