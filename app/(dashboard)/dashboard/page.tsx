'use client';

import { useEffect, useState } from 'react';
import type { User } from '@/types';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">
          Welcome, {user.full_name}!
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Role</h3>
            <p className="text-2xl font-bold text-blue-600">{user.role}</p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Email</h3>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Status</h3>
            <p className="text-sm font-semibold text-green-600">Active</p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800">
            👋 This is a placeholder dashboard. Full features will be available soon!
          </p>
        </div>
      </div>
    </div>
  );
}
