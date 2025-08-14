'use client';

import { useState } from 'react';

interface Salary {
  id: number;
  name: string;
  email: string;
  salary_local: number;
  salary_euros: number;
  commission: number;
}

interface EditSalaryModalProps {
  salary: Salary;
  onClose: () => void;
  onSave: (updatedSalary: Salary) => void;
}

export default function EditSalaryModal({ salary, onClose, onSave }: EditSalaryModalProps) {
  const [salaryLocal, setSalaryLocal] = useState(salary.salary_local);
  const [salaryEuros, setSalaryEuros] = useState(salary.salary_euros);
  const [commission, setCommission] = useState(salary.commission);

  const handleSave = () => {
    onSave({
      ...salary,
      salary_local: salaryLocal,
      salary_euros: salaryEuros,
      commission,
    });
  };

  return (
    <div className="fixed z-10 inset-0 overflow-y-auto">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Edit Salary</h3>
            <div className="mt-2">
              <div className="space-y-4">
                <div>
                  <label htmlFor="salaryLocal" className="block text-sm font-medium text-gray-700">
                    Salary (Local Currency)
                  </label>
                  <input
                    type="number"
                    id="salaryLocal"
                    value={salaryLocal}
                    onChange={(e) => setSalaryLocal(Number(e.target.value))}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="salaryEuros" className="block text-sm font-medium text-gray-700">
                    Salary (Euros)
                  </label>
                  <input
                    type="number"
                    id="salaryEuros"
                    value={salaryEuros}
                    onChange={(e) => setSalaryEuros(Number(e.target.value))}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="commission" className="block text-sm font-medium text-gray-700">
                    Commission
                  </label>
                  <input
                    type="number"
                    id="commission"
                    value={commission}
                    onChange={(e) => setCommission(Number(e.target.value))}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              onClick={handleSave}
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}