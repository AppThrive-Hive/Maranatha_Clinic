import React, { useEffect, useState } from 'react'
import { Download, Calendar, FileText, TrendingUp, Users, DollarSign } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

interface ReportData {
  monthlyPatients: any[]
  transactionTrends: any[]
  genderDistribution: any[]
  departmentStats: any[]
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

export function Reports() {
  const [reportData, setReportData] = useState<ReportData>({
    monthlyPatients: [],
    transactionTrends: [],
    genderDistribution: [],
    departmentStats: []
  })
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState({
    start: format(startOfMonth(subMonths(new Date(), 5)), 'yyyy-MM-dd'),
    end: format(endOfMonth(new Date()), 'yyyy-MM-dd')
  })

  useEffect(() => {
    fetchReportData()
  }, [dateRange])

  const fetchReportData = async () => {
    try {
      setLoading(true)

      // Monthly patient registrations
      const { data: patientsData } = await supabase
        .from('patients')
        .select('registration_date, gender')
        .gte('registration_date', dateRange.start)
        .lte('registration_date', dateRange.end)

      // Transaction trends
      const { data: transactionsData } = await supabase
        .from('transactions')
        .select('transaction_date, amount, payment_status')
        .eq('payment_status', 'paid')
        .gte('transaction_date', dateRange.start)
        .lte('transaction_date', dateRange.end)

      // Process monthly patients
      const monthlyPatients = processMonthlyData(patientsData || [], 'registration_date')

      // Process transaction trends
      const transactionTrends = processTransactionTrends(transactionsData || [])

      // Gender distribution
      const genderDistribution = processGenderDistribution(patientsData || [])

      // Mock department stats
      const departmentStats = [
        { name: 'General Medicine', patients: 45, color: COLORS[0] },
        { name: 'Cardiology', patients: 23, color: COLORS[1] },
        { name: 'Pediatrics', patients: 18, color: COLORS[2] },
        { name: 'Orthopedics', patients: 12, color: COLORS[3] },
        { name: 'Dermatology', patients: 8, color: COLORS[4] }
      ]

      setReportData({
        monthlyPatients,
        transactionTrends,
        genderDistribution,
        departmentStats
      })
    } catch (error) {
      console.error('Error fetching report data:', error)
    } finally {
      setLoading(false)
    }
  }

  const processMonthlyData = (data: any[], dateField: string) => {
    const monthlyCount = data.reduce((acc, item) => {
      const month = format(new Date(item[dateField]), 'MMM yyyy')
      acc[month] = (acc[month] || 0) + 1
      return acc
    }, {})

    return Object.entries(monthlyCount).map(([month, count]) => ({
      month,
      count
    }))
  }

  const processTransactionTrends = (data: any[]) => {
    const monthlyRevenue = data.reduce((acc, item) => {
      const month = format(new Date(item.transaction_date), 'MMM yyyy')
      acc[month] = (acc[month] || 0) + Number(item.amount)
      return acc
    }, {})

    return Object.entries(monthlyRevenue).map(([month, revenue]) => ({
      month,
      revenue: Number(revenue)
    }))
  }

  const processGenderDistribution = (data: any[]) => {
    const genderCount = data.reduce((acc, item) => {
      acc[item.gender] = (acc[item.gender] || 0) + 1
      return acc
    }, {})

    return Object.entries(genderCount).map(([gender, count], index) => ({
      name: gender,
      value: count,
      color: COLORS[index % COLORS.length]
    }))
  }

  const exportReport = (type: string) => {
    // Mock export functionality
    alert(`Exporting ${type} report...`)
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Comprehensive medical facility reports and insights</p>
        </div>
        <div className="flex items-center space-x-3">
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          />
          <span className="text-gray-500">to</span>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {reportData.monthlyPatients.reduce((sum, item) => sum + item.count, 0)}
              </p>
              <p className="text-sm text-gray-600">New Patients</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                ${reportData.transactionTrends.reduce((sum, item) => sum + item.revenue, 0).toFixed(2)}
              </p>
              <p className="text-sm text-gray-600">Total Revenue</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-600">Appointments</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">18.5%</p>
              <p className="text-sm text-gray-600">Growth Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Patient Registration */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Patient Registrations</h3>
            <button 
              onClick={() => exportReport('patient-registrations')}
              className="text-blue-600 hover:text-blue-800"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reportData.monthlyPatients}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Trends */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trends</h3>
            <button 
              onClick={() => exportReport('revenue-trends')}
              className="text-blue-600 hover:text-blue-800"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData.transactionTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gender Distribution */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Patient Gender Distribution</h3>
            <button 
              onClick={() => exportReport('gender-distribution')}
              className="text-blue-600 hover:text-blue-800"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reportData.genderDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {reportData.genderDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Statistics */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Patients by Department</h3>
            <button 
              onClick={() => exportReport('department-stats')}
              className="text-blue-600 hover:text-blue-800"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-4">
            {reportData.departmentStats.map((dept, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: dept.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-900">{dept.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        backgroundColor: dept.color,
                        width: `${(dept.patients / Math.max(...reportData.departmentStats.map(d => d.patients))) * 100}%`
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-8">{dept.patients}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Export Actions */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => exportReport('complete-report')}
            className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            Complete Report (PDF)
          </button>
          <button 
            onClick={() => exportReport('patient-data')}
            className="flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Users className="h-4 w-4 mr-2" />
            Patient Data (Excel)
          </button>
          <button 
            onClick={() => exportReport('financial-summary')}
            className="flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <DollarSign className="h-4 w-4 mr-2" />
            Financial Summary
          </button>
        </div>
      </div>
    </div>
  )
}