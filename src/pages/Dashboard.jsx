import { useApp } from '../context/AppContext';
import { Calendar, Users, Clock, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { employees, shifts, announcements, laborCosts, attendanceStats, currentUser } = useApp();
  
  const today = new Date().toISOString().split('T')[0];
  const todaysShifts = shifts.filter(s => s.date === today);
  const activeEmployees = employees.filter(e => e.status === 'active');
  
  const stats = [
    { label: 'Total Employees', value: activeEmployees.length, icon: Users, color: 'bg-blue-500', change: '+2 this month' },
    { label: "Today's Shifts", value: todaysShifts.length, icon: Calendar, color: 'bg-primary-500', change: `${todaysShifts.filter(s => s.status === 'open').length} open` },
    { label: 'Hours This Week', value: '342', icon: Clock, color: 'bg-green-500', change: '+12% vs last week' },
    { label: 'Labor Cost', value: `$${laborCosts.currentWeek.toLocaleString()}`, icon: DollarSign, color: 'bg-amber-500', change: `${laborCosts.laborPercentage}% of budget` },
  ];

  const upcomingShifts = todaysShifts.slice(0, 5).map(shift => {
    const emp = employees.find(e => e.id === shift.employeeId);
    return { ...shift, employee: emp };
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{getGreeting()}, {currentUser.name.split(' ')[0]}!</h2>
          <p className="text-gray-500 mt-1">Here's what's happening with your team today.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg">
          <TrendingUp size={18} />
          <span className="font-medium">Team is performing well</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <span className="text-sm text-gray-500">{stat.change}</span>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Today's Schedule</h3>
          </div>
          <div className="p-6">
            {upcomingShifts.length > 0 ? (
              <div className="space-y-4">
                {upcomingShifts.map((shift, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: shift.employee?.color || '#7C3AED' }}>
                      {shift.employee?.avatar || '?'}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{shift.employee?.name || 'Unassigned'}</p>
                      <p className="text-sm text-gray-500">{shift.employee?.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{shift.startTime} - {shift.endTime}</p>
                      <p className={`text-sm ${shift.status === 'open' ? 'text-amber-600' : 'text-green-600'}`}>
                        {shift.status === 'open' ? 'Open Shift' : 'Scheduled'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No shifts scheduled for today</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Announcements</h3>
          </div>
          <div className="p-6 space-y-4">
            {announcements.map((ann, idx) => (
              <div key={idx} className={`p-4 rounded-lg ${ann.priority === 'high' ? 'bg-red-50 border border-red-100' : 'bg-gray-50'}`}>
                <div className="flex items-start gap-3">
                  {ann.priority === 'high' && <AlertCircle className="text-red-500 mt-0.5" size={16} />}
                  <div>
                    <p className="font-medium text-gray-900">{ann.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{ann.content}</p>
                    <p className="text-xs text-gray-400 mt-2">By {ann.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Attendance Overview</h3>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-2">
                  <span className="text-2xl font-bold text-green-600">{attendanceStats.onTime}%</span>
                </div>
                <p className="text-sm text-gray-500">On Time</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center mb-2">
                  <span className="text-2xl font-bold text-amber-600">{attendanceStats.late}%</span>
                </div>
                <p className="text-sm text-gray-500">Late</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mb-2">
                  <span className="text-2xl font-bold text-red-600">{attendanceStats.absent}%</span>
                </div>
                <p className="text-sm text-gray-500">Absent</p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Average Hours/Week</span>
                <span className="font-semibold text-gray-900">{attendanceStats.averageHours}h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <button className="p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors text-left">
              <Calendar className="text-primary-600 mb-2" size={24} />
              <p className="font-medium text-gray-900">Create Schedule</p>
              <p className="text-sm text-gray-500">Plan upcoming shifts</p>
            </button>
            <button className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-left">
              <Users className="text-blue-600 mb-2" size={24} />
              <p className="font-medium text-gray-900">Add Employee</p>
              <p className="text-sm text-gray-500">Onboard new staff</p>
            </button>
            <button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left">
              <Clock className="text-green-600 mb-2" size={24} />
              <p className="font-medium text-gray-900">View Timesheets</p>
              <p className="text-sm text-gray-500">Track work hours</p>
            </button>
            <button className="p-4 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors text-left">
              <DollarSign className="text-amber-600 mb-2" size={24} />
              <p className="font-medium text-gray-900">Labor Costs</p>
              <p className="text-sm text-gray-500">View budget analysis</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}