'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const [time, setTime] = useState(new Date())
  const [metrics, setMetrics] = useState({
    users: 24567,
    revenue: 128450,
    orders: 1854,
    conversion: 3.24
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
      setMetrics(prev => ({
        users: prev.users + Math.floor(Math.random() * 10 - 5),
        revenue: prev.revenue + Math.floor(Math.random() * 1000 - 500),
        orders: prev.orders + Math.floor(Math.random() * 5 - 2),
        conversion: Math.max(0, Math.min(10, prev.conversion + (Math.random() * 0.2 - 0.1)))
      }))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const revenueData = [
    { name: 'Jan', value: 45000, target: 50000 },
    { name: 'Feb', value: 52000, target: 55000 },
    { name: 'Mar', value: 48000, target: 52000 },
    { name: 'Apr', value: 61000, target: 58000 },
    { name: 'May', value: 72000, target: 65000 },
    { name: 'Jun', value: 68000, target: 70000 },
  ]

  const trafficData = [
    { name: 'Mon', visitors: 4200, pageviews: 8400 },
    { name: 'Tue', visitors: 3800, pageviews: 7600 },
    { name: 'Wed', visitors: 5100, pageviews: 10200 },
    { name: 'Thu', visitors: 4700, pageviews: 9400 },
    { name: 'Fri', visitors: 5500, pageviews: 11000 },
    { name: 'Sat', visitors: 3200, pageviews: 6400 },
    { name: 'Sun', visitors: 2900, pageviews: 5800 },
  ]

  const categoryData = [
    { name: 'Electronics', value: 35 },
    { name: 'Clothing', value: 25 },
    { name: 'Home & Garden', value: 20 },
    { name: 'Sports', value: 12 },
    { name: 'Other', value: 8 },
  ]

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Analytics Dashboard
            </h1>
            <p className="text-sm text-gray-400 mt-1">{time.toLocaleString()}</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition border border-white/10">
              Export
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition font-medium">
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Users"
            value={metrics.users.toLocaleString()}
            change="+12.5%"
            trend="up"
            icon="👥"
          />
          <MetricCard
            title="Revenue"
            value={`$${(metrics.revenue / 1000).toFixed(1)}K`}
            change="+8.2%"
            trend="up"
            icon="💰"
          />
          <MetricCard
            title="Orders"
            value={metrics.orders.toLocaleString()}
            change="+23.1%"
            trend="up"
            icon="📦"
          />
          <MetricCard
            title="Conversion Rate"
            value={`${metrics.conversion.toFixed(2)}%`}
            change="-0.3%"
            trend="down"
            icon="📊"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Revenue Chart */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">📈</span>
              Revenue vs Target
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                />
                <Legend />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
                <Area type="monotone" dataKey="target" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorTarget)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Traffic Chart */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              Weekly Traffic
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="visitors" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="pageviews" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Category Distribution */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              Sales by Category
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              Recent Activity
            </h3>
            <div className="space-y-3">
              <ActivityItem
                user="Sarah Johnson"
                action="completed a purchase"
                amount="$249.99"
                time="2 min ago"
                color="blue"
              />
              <ActivityItem
                user="Mike Chen"
                action="left a 5-star review"
                amount="Product #1234"
                time="5 min ago"
                color="yellow"
              />
              <ActivityItem
                user="Emma Davis"
                action="signed up for newsletter"
                amount="Marketing"
                time="8 min ago"
                color="green"
              />
              <ActivityItem
                user="Alex Turner"
                action="requested support"
                amount="Ticket #5678"
                time="12 min ago"
                color="purple"
              />
              <ActivityItem
                user="Lisa Wang"
                action="completed a purchase"
                amount="$89.99"
                time="15 min ago"
                color="blue"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function MetricCard({ title, value, change, trend, icon }: {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: string
}) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition">
      <div className="flex items-start justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        <span className={`text-sm font-medium px-2 py-1 rounded ${
          trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {change}
        </span>
      </div>
      <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  )
}

function ActivityItem({ user, action, amount, time, color }: {
  user: string
  action: string
  amount: string
  time: string
  color: string
}) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500',
    yellow: 'bg-yellow-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition">
      <div className={`w-2 h-2 rounded-full ${colorMap[color]}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{user}</span>
          <span className="text-gray-400"> {action}</span>
        </p>
        <p className="text-xs text-gray-500">{amount}</p>
      </div>
      <span className="text-xs text-gray-500">{time}</span>
    </div>
  )
}
