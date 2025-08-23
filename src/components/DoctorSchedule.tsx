import React, { useEffect, useState } from 'react'
import { Calendar, Clock, Plus } from 'lucide-react'
import { supabase, Database } from '@/lib/supabase'
import { format } from 'date-fns'

type Appointment = Database['public']['Tables']['appointments']['Row'] & {
  patient_name?: string
  doctor_name?: string
}

export function DoctorSchedule() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTodayAppointments()
  }, [])

  const fetchTodayAppointments = async () => {
    try {
      const today = format(new Date(), 'yyyy-MM-dd')
      
      // Get appointments for today
      const { data: appointmentsData, error: appointmentsError } = await supabase
        .from('appointments')
        .select('*')
        .eq('appointment_date', today)
        .order('appointment_time', { ascending: true })
        .limit(5)

      if (appointmentsError) throw appointmentsError

      if (appointmentsData && appointmentsData.length > 0) {
        // Get patient names
        const patientIds = appointmentsData.map(apt => apt.patient_id)
        const { data: patientsData } = await supabase
          .from('patients')
          .select('patient_id, full_name')
          .in('patient_id', patientIds)

        // Get doctor names
        const doctorIds = appointmentsData.map(apt => apt.doctor_id)
        const { data: doctorsData } = await supabase
          .from('doctors')
          .select('doctor_id, full_name')
          .in('doctor_id', doctorIds)

        // Combine the data
        const enrichedAppointments = appointmentsData.map(apt => ({
          ...apt,
          patient_name: patientsData?.find(p => p.patient_id === apt.patient_id)?.full_name || 'Unknown',
          doctor_name: doctorsData?.find(d => d.doctor_id === apt.doctor_id)?.full_name || 'Unknown'
        }))

        setAppointments(enrichedAppointments)
      }
    } catch (error) {
      console.error('Error fetching appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      'scheduled': 'bg-blue-100 text-blue-800',
      'in_progress': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800',
      'no_show': 'bg-gray-100 text-gray-800'
    }
    
    const statusLabels = {
      'scheduled': 'Scheduled',
      'in_progress': 'Active',
      'completed': 'Completed',
      'cancelled': 'Cancelled',
      'no_show': 'No Show'
    }

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        statusClasses[status as keyof typeof statusClasses] || statusClasses.scheduled
      }`}>
        {statusLabels[status as keyof typeof statusLabels] || status}
      </span>
    )
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Doctor Schedule</h3>
        <span className="text-sm text-blue-600 font-medium">Today</span>
      </div>
      
      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-8">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No appointments scheduled for today</p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {appointment.doctor_name}
                </p>
                <p className="text-sm text-gray-500">{appointment.patient_name}</p>
                <p className="text-xs text-gray-400">
                  {format(new Date(`2000-01-01T${appointment.appointment_time}`), 'HH:mm')} - 
                  {format(new Date(`2000-01-01T${appointment.appointment_time}`).getTime() + (appointment.duration_minutes * 60000), 'HH:mm')}
                </p>
              </div>
              <div className="flex-shrink-0">
                {getStatusBadge(appointment.status)}
              </div>
            </div>
          ))}
        </div>
      )}
      
      <button className="w-full mt-4 flex items-center justify-center py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-colors">
        <Plus className="h-4 w-4 mr-2" />
        View All
      </button>
    </div>
  )
}