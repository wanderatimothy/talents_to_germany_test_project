import UserTable from "@/components/UserTable";
import DashboardLayout from "@/components/DashboardLayout";

export default function UsersPage() {
  return (
    <DashboardLayout>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-4 text-slate-900">
        <h1 className="text-2xl font-bold mb-4">User Management</h1>
        <UserTable />
      </main>
    </DashboardLayout>
  );
}