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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/salaries');
        const salaries = res.data.data;
        setSalaryData(salaries);

        const today = new Date().toISOString().slice(0, 10);
        const todaySubmissions = salaries.filter(
          (s: Salary) => s.created_at.slice(0, 10) === today
        ).length;
        setSubmissionsToday(todaySubmissions);
      } catch (error) {
        console.error('Failed to fetch data', error);
      }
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
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-bold">Salary Distribution</h2>
          <Bar data={chartData} />
        </div>
      </main>
    </DashboardLayout>
  );
}