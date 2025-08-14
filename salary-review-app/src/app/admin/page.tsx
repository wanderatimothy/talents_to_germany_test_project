'use client';

import { useEffect, useState } from 'react';
import axios from '@/lib/axios';
import { Bar } from 'react-chartjs-2';
import DashboardLayout from '@/components/DashboardLayout';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Salary {
  id: number;
  name: string;
  email: string;
  salary_local: number;
  salary_euros: number;
  commission: number;
  created_at: string;
}

export default function Admin() {
  const [submissionsToday, setSubmissionsToday] = useState(0);
  const [salaryData, setSalaryData] = useState<Salary[]>([]);
  const [staffCount, setStaffCount] = useState(0);
  const [adminCount, setAdminCount] = useState(0);

  useEffect(() => {
    const fetchData = () => {
      axios.get('/salaries')
        .then(res => {
          const salaries = res.data.data;
          setSalaryData(salaries);

          const today = new Date().toISOString().slice(0, 10);
          const todaySubmissions = salaries.filter(
            (s: Salary) => s.created_at.slice(0, 10) === today
          ).length;
          setSubmissionsToday(todaySubmissions);
        })
        .catch(error => {
          console.error('Failed to fetch salary data', error);
        });

      axios.get('/users')
        .then(res => {
          const users = res.data.data;
          setStaffCount(users.filter((u: any) => u.role === 'staff').length);
          setAdminCount(users.filter((u: any) => u.role === 'admin').length);
        })
        .catch(error => {
          console.error('Failed to fetch user data', error);
        });
    };
    fetchData();
  }, []);

  const chartData = {
    labels: salaryData.map((s) => s.name),
    datasets: [
      {
        label: 'Salary in Euros',
        data: salaryData.map((s) => s.salary_euros),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
    ],
  };

  return (
    <DashboardLayout>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-4 text-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-bold">Submissions Today</h2>
            <p className="text-3xl">{submissionsToday}</p>
          </div>
          <div className="bg-blue-500 text-white p-4 rounded-lg shadow flex items-center">
            <svg className="w-12 h-12 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3"></path></svg>
            <div>
              <h2 className="text-lg font-bold">Staff</h2>
              <p className="text-3xl">{staffCount}</p>
            </div>
          </div>
          <div className="bg-green-500 text-white p-4 rounded-lg shadow flex items-center">
            <svg className="w-12 h-12 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
            <div>
              <h2 className="text-lg font-bold">Admins</h2>
              <p className="text-3xl">{adminCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-bold">Salary Distribution</h2>
          <Bar data={chartData} />
        </div>
      </main>
    </DashboardLayout>
  );
}