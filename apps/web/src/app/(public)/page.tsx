import type { ApiResponse } from '@flowforge/types';
import { apiClient } from '@/shared/lib/api-client';

export default async function HomePage() {
const response = await apiClient<ApiResponse<null>>('/auth/status');

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">FlowForge AI</h1>
      <p className="mt-2 text-gray-600">Frontend and backend are connected.</p>

      <div className="mt-6 rounded-lg border p-4">
        <p className="font-medium">API Message:</p>
        <p className="mt-2 text-gray-700">{response.message}</p>

        <p className="mt-4 font-medium">API Data:</p>
       <p className="mt-2 text-gray-700">{response.data ?? 'No data payload'}</p>
      </div>
    </main>
  );
}