'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from '@/lib/axios';
import toastr from '@/app/utils/toastr';

interface Salary {
  id: number;
  name: string;
  email: string;
  salary_local: number;
  salary_euros: number;
  commission: number;
}

export default function EditSalaryPage() {
  const [salary, setSalary] = useState<Salary | null>(null);
  const router = useRouter();
  const { id } = useParams();
  const [name_error, setNameError] = useState('');
  const [email_error, setEmailError] = useState('');
  const [salaryLocal_error, setSalaryLocalError] = useState('');
  const [salaryEuros_error, setSalaryEurosError] = useState('');
  const [commission_error, setCommissionError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

    const clearFormErrors = () => {
        setNameError('');
        setEmailError('');
        setSalaryLocalError('');
        setSalaryEurosError('');
       
      };

  useEffect(() => {
    if (id) {
      const fetchSalary =  () => {
          const res =  axios.get(`/salaries/${id}`)
          .then((res) => {
            if (res.status === 200) {
              setSalary(res.data);
            } else {
              toastr.error('Failed to fetch salary data.');
              router.push('/admin');
            }
          })
            .catch((error) => {
                if(error.response.status === 404) {
                    toastr.error('Salary not found.');
                } else {
                    toastr.error('Failed to fetch salary data.');
                }
                router.push('/admin');
            });
      };
      fetchSalary();
    }
  }, [id]);

  const handleSave =  (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    clearFormErrors();

    if (salary) {
   
         axios.put(`/salaries/${salary.id}`, salary).then((res) => {
             if(res.status === 200) {
                toastr.success('Salary updated successfully.').then(() => {
                     router.push('/admin');
                });
                 
             }
         })
         .catch((error) => {
             if(error.response.status === 422) {
                const errors = error.response.data;
                setNameError(errors.name ? errors.name.join(', ') : '');
                setEmailError(errors.email ? errors.email.join(', ') : '');
                setSalaryLocalError(errors.salary_local ? errors.salary_local.join(', ') : '');
                setSalaryEurosError(errors.salary_euros ? errors.salary_euros.join(', ') : '');
                setCommissionError(errors.commission ? errors.commission.join(', ') : '');
                toastr.error('Please fix the errors in the form. Then try again.');
                return;
             }
         })
     
    }
  };

  if (!salary) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Salary</h1>
      <form onSubmit={handleSave} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            value={salary.name}
            readOnly
            onChange={(e) => setSalary({ ...salary, name: e.target.value })}
            className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${name_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            value={salary.email}
            readOnly
            onChange={(e) => setSalary({ ...salary, email: e.target.value })}
            className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${email_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Salary (Local)</label>
          <input
            type="number"
            value={salary.salary_local}
            readOnly
            onChange={(e) => setSalary({ ...salary, salary_local: Number(e.target.value) })}
            className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${salaryLocal_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}

          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Salary (Euros)</label>
          <input
            type="number"
            value={salary.salary_euros}
            onChange={(e) => setSalary({ ...salary, salary_euros: Number(e.target.value) })}
            className={ `mt-1 block w-full px-3 py-2 text-slate-900 border ${salaryEuros_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}

          />
          {salaryEuros_error && <p className="text-red-500 text-sm mt-1">{salaryEuros_error}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Commission</label>
          <input
            
            type="number"
            value={salary.commission}
            onChange={(e) => setSalary({ ...salary, commission: Number(e.target.value) })}
            className={ `mt-1 block w-full  px-3 py-2 text-slate-900 border ${commission_error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}

          />
          {commission_error && <p className="text-red-500 text-sm mt-1">{commission_error}</p>}
        </div>
        <div className="flex justify-end">
          <button type="button" onClick={() => router.push('/admin')} className="mr-2 px-4 py-2 bg-gray-300 rounded">
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}