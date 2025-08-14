'use client';

import { useEffect, useState } from 'react';
import EditSalaryModal from './EditSalaryModal';
import axios from '@/lib/axios';

interface Salary {
  id: number;
  name: string;
  email: string;
  salary_local: number;
  salary_euros: number;
  commission: number;
}

export default function SalaryTable() {
  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [selectedSalary, setSelectedSalary] = useState<Salary | null>(null);

  useEffect(() => {
    const fetchSalaries = async () => {
      const res = await axios.get('/salaries');
      setSalaries(res.data);
    };

    fetchSalaries();
  }, []);

  const handleSave = async (updatedSalary: Salary) => {
    try {
      await axios.put(`/salaries/${updatedSalary.id}`, updatedSalary);
      setSalaries(salaries.map((s) => (s.id === updatedSalary.id ? updatedSalary : s)));
      setSelectedSalary(null);
    } catch (error) {
      console.error('Failed to update salary');
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Salary (Local)
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Salary (Euros)
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Commission
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Displayed Salary
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Edit</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {salaries.map((salary) => (
              <tr key={salary.id}>
                <td className="px-6 py-4 whitespace-nowrap">{salary.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{salary.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{salary.salary_local}</td>
                <td className="px-6 py-4 whitespace-nowrap">{salary.salary_euros}</td>
                <td className="px-6 py-4 whitespace-nowrap">{salary.commission}</td>
                <td className="px-6 py-4 whitespace-nowrap">{salary.salary_euros + salary.commission}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => setSelectedSalary(salary)} className="text-indigo-600 hover:text-indigo-900">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedSalary && (
        <EditSalaryModal
          salary={selectedSalary}
          onClose={() => setSelectedSalary(null)}
          onSave={handleSave}
        />
      )}
    </>
  );
}