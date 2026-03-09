'use client';

import { useAuth } from '@/hooks/useAuth';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here&apos;s what&apos;s happening with your account today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Users</p>
                <h3 className="text-3xl font-bold mt-1">1,234</h3>
              </div>
              <div className="text-4xl opacity-80">👥</div>
            </div>
            <p className="text-blue-100 text-xs mt-4">↑ 12% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Revenue</p>
                <h3 className="text-3xl font-bold mt-1">$45.2K</h3>
              </div>
              <div className="text-4xl opacity-80">💰</div>
            </div>
            <p className="text-green-100 text-xs mt-4">↑ 8% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Active Projects</p>
                <h3 className="text-3xl font-bold mt-1">24</h3>
              </div>
              <div className="text-4xl opacity-80">📊</div>
            </div>
            <p className="text-purple-100 text-xs mt-4">↑ 3 new this week</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Tasks Completed</p>
                <h3 className="text-3xl font-bold mt-1">89%</h3>
              </div>
              <div className="text-4xl opacity-80">✅</div>
            </div>
            <p className="text-orange-100 text-xs mt-4">↑ 5% from last week</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                action: 'New user registration',
                time: '2 minutes ago',
                icon: '👤',
              },
              { action: 'Project updated', time: '15 minutes ago', icon: '📝' },
              {
                action: 'Payment received',
                time: '1 hour ago',
                icon: '💳',
              },
              {
                action: 'Report generated',
                time: '3 hours ago',
                icon: '📄',
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{activity.icon}</span>
                  <span className="text-gray-700">{activity.action}</span>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Create Project', icon: '➕' },
              { label: 'Add User', icon: '👤' },
              { label: 'Generate Report', icon: '📊' },
              { label: 'Settings', icon: '⚙️' },
            ].map((action, index) => (
              <button
                key={index}
                className="p-4 border rounded-lg hover:bg-gray-50 transition-colors flex flex-col items-center gap-2"
              >
                <span className="text-3xl">{action.icon}</span>
                <span className="text-sm font-medium text-gray-700">
                  {action.label}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
