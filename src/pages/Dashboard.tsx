import React, { useEffect, useState } from 'react'
import { Users, DollarSign, Calendar, TrendingUp } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { StatsCard } from '@/components/StatsCard'
import { ChartCard } from '@/components/ChartCard'
import { DoctorSchedule } from '@/components/DoctorSchedule'
import { PatientTable } from '@/components/PatientTable'

interface DashboardStats {
  totalPatients: number
  totalTransactions: number
  patientVisits: number
  weeklyGrowth: number
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    totalTransactions: 0,
    patientVisits: 0,
    weeklyGrowth: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      // Get total patients
      const { count: patientsCount } = await supabase
        .from('patients')
        .select('*', { count: 'exact', head: true })

      // Get total transaction amount
      const { data: transactionsData } = await supabase
        .from('transactions')
        .select('amount')
        .eq('payment_status', 'paid')

      const totalAmount = transactionsData?.reduce((sum, t) => sum + Number(t.amount), 0) || 0

      // Get patient visits (appointments)
      const { count: visitsCount } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })

      setStats({
        totalPatients: patientsCount || 0,
        totalTransactions: totalAmount,
        patientVisits: visitsCount || 0,
        weeklyGrowth: 12.5 // Mock data for demonstration
      })
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Summary of today's activities and key metrics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Patients"
          value={stats.totalPatients.toString()}
          icon={Users}
          change="+4% from last month"
          changeType="positive"
          color="blue"
        />
        <StatsCard
          title="Total Transactions"
          value={`${(stats.totalTransactions / 1000).toFixed(0)}k`}
          icon={DollarSign}
          change="+8% from last month"
          changeType="positive"
          color="green"
        />
        <StatsCard
          title="Patient Visits"
          value={stats.patientVisits.toString()}
          icon={Calendar}
          change="-2% from last month"
          changeType="negative"
          color="purple"
        />
        <StatsCard
          title="Growth Rate"
          value={`${stats.weeklyGrowth}%`}
          icon={TrendingUp}
          change="+12% from last week"
          changeType="positive"
          color="orange"
        />
      </div>

      {/* Charts and Schedule Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction Chart */}
        <ChartCard
          title="Total Transactions"
          subtitle="$600.000"
          type="line"
        />
        
        {/* Patient Visits Chart */}
        <ChartCard
          title="Patient Visits"
          subtitle="50 visits"
          type="bar"
        />
        
        {/* Doctor Schedule */}
        <DoctorSchedule />
      </div>

      {/* Patient Table */}
      <PatientTable />
    </div>
  )
}