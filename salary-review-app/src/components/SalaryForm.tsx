'use client';

import { useState } from 'react';
import Swal from 'sweetalert2';
import axios from '@/lib/axios';
import toastr from '@/app/utils/toastr';

export default function SalaryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [salaryLocal, setSalaryLocal] = useState('');
  const [salaryEuros, setSalaryEuros] = useState('');
  const [currency, setCurrency] = useState('UGX');
  const [isSubmitting, setIsSubmitting] = useState(false);


  const [name_error, setNameError] = useState('');
  const [email_error, setEmailError] = useState('');
  const [salaryLocal_error, setSalaryLocalError] = useState('');
  const [salaryEuros_error, setSalaryEurosError] = useState('');
const clearFormErrors = () => {
    setNameError('');
    setEmailError('');
    setSalaryLocalError('');
    setSalaryEurosError('');
 
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
      axios.post('/salaries', {
        name,
        email,
        salary_local: salaryLocal,
        salary_euros: salaryEuros,
        currency: currency,
      }).then((res) => {
          clearFormErrors();
          if(res.status === 201) {
            toastr.success('Salary information submitted successfully!');
              setName('');
              setEmail('');
              setSalaryLocal('');
          }else{
            toastr.error('Unexpected response from the server.');
            return;
          }
      })
      .catch((error) => {
      clearFormErrors();
         if(error.response && error.response.status === 422) {
            const errors = error.response.data;
            setNameError(errors.name ? errors.name.join(', ') : '');
            setEmailError(errors.email ? errors.email.join(', ') : '');
            setSalaryLocalError(errors.salary_local ? errors.salary_local.join(', ') : '');
            setSalaryEurosError(errors.salary_euros ? errors.salary_euros.join(', ') : '');
            toastr.error('Please fix the errors in the form. Then try again.');
            return;
      }
      toastr.error('An unexpected error occurred.');
        
      }).finally(() => {
          setIsSubmitting(false);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 container mx-auto p-6 bg-white rounded shadow-md">
      <h2 className='text-2xl font-bold text-slate-700'>Submit your salary information</h2>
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
          className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${name_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
        />
        {name_error && (
          <p className="mt-2 text-sm text-red-600">{name_error}</p>
        )}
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
          className= { `mt-1 block w-full text-slate-900 px-3 py-2 border ${email_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm` }
        />
        {email_error && (
          <p className="mt-2 text-sm text-red-600">{email_error}</p>
        )}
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
          className= { `mt-1 block w-full text-slate-900 px-3 py-2 border ${salaryLocal_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm` }
        />
        {salaryLocal_error && (
          <p className="mt-2 text-sm text-red-600">{salaryLocal_error}</p>
        )}
      </div>
      <div>
        <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
          Currency
        </label>
        <select
          id="currency"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="mt-1 block w-full px-3 py-2 text-slate-900 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        >
          <option>UGX</option>
          <option>TSH</option>
          <option>KSH</option>
          <option>USD</option>
          <option>RWF</option>
        </select>
      </div>
      <div>
        <label htmlFor="salaryEuros" className="block text-sm font-medium text-gray-700">
          Salary (Euros)
        </label>
        <input
          type="number"
          id="salaryEuros"
          value={salaryEuros}
          onChange={(e) => setSalaryEuros(e.target.value)}
          placeholder="50000"
          className= { `mt-1 block w-full text-slate-900 px-3 py-2 border ${salaryEuros_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm` }
        />
        {salaryEuros_error && (
          <p className="mt-2 text-sm text-red-600">{salaryEuros_error}</p>
        )}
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