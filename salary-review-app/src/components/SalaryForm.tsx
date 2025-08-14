'use client';

import { useState } from 'react';
import Swal from 'sweetalert2';
import axios from '@/lib/axios';

export default function SalaryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [salaryLocal, setSalaryLocal] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post('/salaries', {
        name,
        email,
        salary_local: salaryLocal,
      });
      Swal.fire({
        title: 'Success!',
        text: 'Salary information submitted successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
      });
      setName('');
      setEmail('');
      setSalaryLocal('');
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to submit salary information.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="john.doe@example.com"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <div>
        <label htmlFor="salaryLocal" className="block text-sm font-medium text-gray-700">
          Salary (Local Currency)
        </label>
        <input
          type="number"
          id="salaryLocal"
          value={salaryLocal}
          onChange={(e) => setSalaryLocal(e.target.value)}
          placeholder="50000"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        {isSubmitting ? 'Processing...' : 'Submit'}
      </button>
    </form>
  );
}