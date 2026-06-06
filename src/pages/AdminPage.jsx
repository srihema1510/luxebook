import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import {
  DollarSign, Users, Calendar, TrendingUp,
  Award, Star, Download, RefreshCw, BarChart2, Settings
} from 'lucide-react'
import KPIWidget from '../components/KPIWidget'
import { revenueData, topServices, kpiData } from '../data'

const kpis = [
  { label: 'Total Revenue',   value: '$284,500', change: '+18.4%', trend: 'up', icon: DollarSign, color: 'amber'  },
  { label: 'Total Bookings',  value: '1,842',    change: '+12.7%', trend: 'up', icon: Calendar,   color: 'purple' },
  { label: 'Active Clients',  value: '3,291',    change: '+9.2%',  trend: 'up', icon: Users,      color: 'teal'   },
  { label: 'Satisfaction',    value: '98.6%',    change: '+0.4%',  trend: 'up', icon: Star,       color: 'blue'   },
]

const PIE_COLORS = ['#c9a84c', '#a78bfa', '#34d399', '#f472b6', '#60a5fa']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-xl px-4 py-3 shadow-xl">
      <p className="text-white/50 text-xs mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} className="text-amber-400 text-sm font-semibold">
          {p.dataKey === 'revenue' ? `$${p.value.toLocaleString()}` : p.value}
        </p>
      ))}
    </div>
  )
}

export default function AdminPage() {
  const [period, setPeriod] = useState('year')
  const [tab,    setTab]    = useState('overview')

  const recentBookings = [
    { client: 'Sophia Laurent',  service: 'Diamond Facial',       time: '10:00 AM', status: 'confirmed', amount: 350 },
    { client: 'Isabella Montero', service: 'Royal Hair Treatment', time: '11:30 AM', status: 'in-progress', amount: 280 },
    { client: 'Aria Chen',        service: 'Obsidian Body Ritual', time: '2:00 PM',  status: 'confirmed', amount: 420 },
    { client: 'Mia Johnson',      service: 'Crystal Nail Couture', time: '3:30 PM',  status: 'pending',   amount: 160 },
    { client: 'Zoe Williams',     service: 'Silk Lash Extension',  time: '4:30 PM',  status: 'confirmed', amount: 220 },
  ]

  const statusColors = {
    confirmed:    'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    'in-progress': 'bg-amber-400/10  text-amber-400  border-amber-400/20',
    pending:      'bg-blue-400/10   text-blue-400   border-blue-400/20',
    cancelled:    'bg-red-400/10    text-red-400    border-red-400/20',
  }

  return (
    <div className="min-h-screen pb-24 md:pb-8 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2 block">Control Center</span>
            <h1 className="font-serif text-3xl md:text-4xl text-white">Business Intelligence</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/50 hover:text-white transition-all">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button className="hidden sm:flex items-center gap-2 border border-white/10 text-white/60 px-4 py-2 rounded-xl text-sm hover:bg-white/5 transition-all">
              <Download className="w-4 h-4" /> Export
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/50 hover:text-white transition-all">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Period tabs */}
        <div className="flex gap-2 mb-8">
          {['week', 'month', 'quarter', 'year'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                period === p
                  ? 'bg-amber-400/15 border border-amber-400/30 text-amber-400'
                  : 'bg-white/5 border border-white/8 text-white/40 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map(kpi => <KPIWidget key={kpi.label} {...kpi} />)}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue chart */}
          <div className="lg:col-span-2 bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-semibold">Revenue Overview</h3>
              <div className="flex items-center gap-1 text-emerald-400 text-xs bg-emerald-400/10 px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" /> +18.4%
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#c9a84c" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#c9a84c" strokeWidth={2} fill="url(#goldGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Service distribution */}
          <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-6">Service Mix</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={topServices} dataKey="bookings" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                  {topServices.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ background: '#1a1a28', border: '1px solid #2a2a42', borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {topServices.slice(0, 4).map((s, i) => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-white/50 flex-1 truncate">{s.name}</span>
                  <span className="text-white/80 font-medium">{s.bookings}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bookings chart + Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bookings bar */}
          <div className="lg:col-span-1 bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-6">Monthly Bookings</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="bookings" fill="#c9a84c" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent bookings */}
          <div className="lg:col-span-2 bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold">Today's Bookings</h3>
              <span className="text-amber-400 text-xs bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                {recentBookings.length} appointments
              </span>
            </div>
            <div className="space-y-3">
              {recentBookings.map((b, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/3 transition-all">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500/30 to-yellow-400/20 flex items-center justify-center text-amber-400 text-xs font-bold shrink-0">
                    {b.client[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-medium truncate">{b.client}</div>
                    <div className="text-white/35 text-xs truncate">{b.service}</div>
                  </div>
                  <div className="text-white/40 text-xs shrink-0">{b.time}</div>
                  <div className="text-white text-sm font-semibold shrink-0">${b.amount}</div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border shrink-0 ${statusColors[b.status]}`}>
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
