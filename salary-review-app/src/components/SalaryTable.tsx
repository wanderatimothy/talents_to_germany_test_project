'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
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

interface PaginatedSalaries {
  data: Salary[];
  current_page: number;
  last_page: number;
  from: number;
  to: number;
  total: number;
}

export default function SalaryTable() {
  const [salaries, setSalaries] = useState<PaginatedSalaries | null>(null);
  const [selectedSalaries, setSelectedSalaries] = useState<number[]>([]);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fetchSalaries = async (page = 1) => {
    try {
      const res = await axios.get(`/salaries?page=${page}`);
      setSalaries(res.data);
    } catch (error) {
      toastr.error('Error fetching data.');
    }
  };

  useEffect(() => {
    fetchSalaries();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (id: number) => {
    setSelectedSalaries((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (salaries) {
      if (selectedSalaries.length === salaries.data.length) {
        setSelectedSalaries([]);
      } else {
        setSelectedSalaries(salaries.data.map((s) => s.id));
      }
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`/salaries/${id}`);
      toastr.success('Salary deleted successfully.');
      if (salaries) {
        fetchSalaries(salaries.current_page);
      }
    } catch (error) {
      toastr.error('Failed to delete salary.');
    }
  };

  const paginate = (pageNumber: number) => {
    fetchSalaries(pageNumber);
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <div className="overflow-x-auto" style={{ minHeight: '400px' }}>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="p-4 text-center align-middle">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={salaries ? selectedSalaries.length === salaries.data.length && salaries.data.length > 0 : false}
                  className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Email</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Salary (Euros)</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Salary (Local)</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Commission</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {salaries?.data.map((salary) => (
              <tr key={salary.id} className={selectedSalaries.includes(salary.id) ? 'bg-gray-100' : ''}>
                <td className="p-4 text-center align-middle">
                  <input
                    type="checkbox"
                    onChange={() => handleSelect(salary.id)}
                    checked={selectedSalaries.includes(salary.id)}
                    className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{salary.name}</div>
                  <div className="text-sm text-gray-500 md:hidden">{salary.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">{salary.email}</td>
                <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">{salary.salary_euros}</td>
                <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">{salary.salary_local}</td>
                <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">{salary.commission}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="relative inline-block text-left" ref={openDropdown === salary.id ? dropdownRef : null}>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === salary.id ? null : salary.id)}
                      className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Actions
                      <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {openDropdown === salary.id && (
                      <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                        <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              router.push(`/admin/edit/${salary.id}`);
                            }}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                            role="menuitem"
                          >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z"></path></svg>
                            Edit
                          </a>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDelete(salary.id);
                            }}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                            role="menuitem"
                          >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            Delete
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {salaries && (
        <div className="flex justify-between items-center p-4 border-t border-gray-200">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">{salaries.from}</span> to <span className="font-medium">{salaries.to}</span> of <span className="font-medium">{salaries.total}</span> results
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => paginate(salaries.current_page - 1)}
              disabled={salaries.current_page === 1}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <div className="text-sm text-gray-700">
              Page <span className="font-medium">{salaries.current_page}</span> of <span className="font-medium">{salaries.last_page}</span>
            </div>
            <button
              onClick={() => paginate(salaries.current_page + 1)}
              disabled={salaries.current_page === salaries.last_page}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}