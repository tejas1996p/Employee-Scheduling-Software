import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, TrendingUp, Clock, DollarSign, Users, Calendar, Download, Filter, PieChart } from 'lucide-react';

export default function Reports() {
  const { employees, laborCosts, attendanceStats, timesheet, shifts } = useApp();
  const [activeReport, setActiveReport] = useState('attendance');
  const [dateRange, setDateRange] = useState('week');

  const totalHours = timesheet.reduce((sum, t) => sum + t.hours, 0);
  const avgHoursPerEmployee = (totalHours / employees.length).toFixed(1);

  const weeklyData = [
    { day: 'Mon', hours: 156, target: 150 },
    { day: 'Tue', hours: 162, target: 150 },
    { day: 'Wed', hours: 148, target: 150 },
    { day: 'Thu', hours: 171, target: 150 },
    { day: 'Fri', hours: 189, target: 150 },
    { day: 'Sat', hours: 210, target: 180 },
    { day: 'Sun', hours: 198, target: 180 },
  ];

  const departmentData = [
    { name: 'Service', hours: 420, color: '#7C3AED' },
    { name: 'Kitchen', hours: 280, color: '#3B82F6' },
    { name: 'Bar', hours: 180, color: '#10B981' },
    { name: 'Front', hours: 120, color: '#F59E0B' },
  ];

  const topPerformers = [
    { name: 'Sarah Johnson', hours: 42, status: 'excellent' },
    { name: 'Mike Chen', hours: 40, status: 'excellent' },
    { name: 'Emily Rodriguez', hours: 38, status: 'good' },
    { name: 'James Wilson', hours: 36, status: 'good' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-gray-500 mt-1">Track labor costs, attendance, and workforce performance</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white rounded-lg p-2 border border-gray-200 w-fit">
        <button onClick={() => setActiveReport('attendance')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeReport === 'attendance' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <BarChart3 className="inline-block w-4 h-4 mr-2" />
          Attendance
        </button>
        <button onClick={() => setActiveReport('labor')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeReport === 'labor' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <DollarSign className="inline-block w-4 h-4 mr-2" />
          Labor Costs
        </button>
        <button onClick={() => setActiveReport('schedule')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeReport === 'schedule' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <Calendar className="inline-block w-4 h-4 mr-2" />
          Schedule vs Actual
        </button>
        <button onClick={() => setActiveReport('performance')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeReport === 'performance' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <TrendingUp className="inline-block w-4 h-4 mr-2" />
          Performance
        </button>
      </div>

      {activeReport === 'attendance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-green-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">On-Time Rate</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{attendanceStats.onTime}%</p>
              <p className="text-sm text-green-600 mt-1">+2% from last week</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Users className="text-amber-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">Late Arrivals</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{attendanceStats.late}%</p>
              <p className="text-sm text-amber-600 mt-1">-1% from last week</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Users className="text-red-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">Absences</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{attendanceStats.absent}%</p>
              <p className="text-sm text-red-600 mt-1">Same as last week</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-primary-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">Avg Hours/Employee</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{attendanceStats.averageHours}h</p>
              <p className="text-sm text-primary-600 mt-1">+1.2h from last week</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Weekly Hours Overview</h3>
            </div>
            <div className="p-6">
              <div className="flex items-end gap-2 h-64">
                {weeklyData.map((day, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-primary-100 rounded-t-lg relative" style={{ height: `${(day.hours / 220) * 100}%` }}>
                      <div className="absolute bottom-0 w-full bg-primary-500 rounded-t-lg" style={{ height: `${(day.target / 220) * 100}%` }}></div>
                    </div>
                    <span className="text-xs text-gray-500 mt-2">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary-500 rounded"></div>
                  <span className="text-sm text-gray-600">Actual Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary-200 rounded"></div>
                  <span className="text-sm text-gray-600">Target Hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'labor' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="text-green-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">Current Week</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">${laborCosts.currentWeek.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+5.5% from last week</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-blue-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">Labor %</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{laborCosts.laborPercentage}%</p>
              <p className="text-sm text-gray-600 mt-1">Target: 30%</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-amber-600" size={20} />
                </div>
                <span className="text-gray-500 text-sm">Overtime Hours</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{laborCosts.overtimeHours}h</p>
              <p className="text-sm text-amber-600 mt-1">+12h from last week</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Hours by Department</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {departmentData.map((dept, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                        <span className="text-sm text-gray-500">{dept.hours}h</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full">
                        <div className="h-full rounded-full" style={{ width: `${(dept.hours / 420) * 100}%`, backgroundColor: dept.color }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Cost Distribution</h3>
              </div>
              <div className="p-6 flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#7C3AED" strokeWidth="20" strokeDasharray="105 251" strokeDashoffset="0" transform="rotate(-90 50 50)"></circle>
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3B82F6" strokeWidth="20" strokeDasharray="70 251" strokeDashoffset="-105" transform="rotate(-90 50 50)"></circle>
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10B981" strokeWidth="20" strokeDasharray="45 251" strokeDashoffset="-175" transform="rotate(-90 50 50)"></circle>
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F59E0B" strokeWidth="20" strokeDasharray="31 251" strokeDashoffset="-220" transform="rotate(-90 50 50)"></circle>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">$12,450</p>
                      <p className="text-sm text-gray-500">Total</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-4 pb-6">
                {departmentData.map((dept, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                    <span className="text-xs text-gray-600">{dept.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'schedule' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Schedule vs Actual Hours</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Scheduled</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actual</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Variance</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.slice(0, 8).map((emp, idx) => {
                  const scheduled = 40;
                  const actual = [42, 38, 44, 36, 40, 45, 39][idx] || 40;
                  const variance = actual - scheduled;
                  return (
                    <tr key={emp.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium" style={{ backgroundColor: emp.color }}>
                            {emp.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{emp.name}</p>
                            <p className="text-xs text-gray-500">{emp.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-gray-600">{scheduled}h</td>
                      <td className="px-6 py-4 text-center text-gray-600">{actual}h</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`font-medium ${variance > 0 ? 'text-green-600' : variance < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {variance > 0 ? '+' : ''}{variance}h
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${variance > 0 ? 'bg-green-100 text-green-700' : variance < 0 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                          {variance > 0 ? 'Overtime' : variance < 0 ? 'Under' : 'On Track'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeReport === 'performance' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Top Performers</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topPerformers.map((performer, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${idx === 0 ? 'bg-amber-500' : idx === 1 ? 'bg-gray-400' : idx === 2 ? 'bg-amber-700' : 'bg-gray-300'}`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{performer.name}</p>
                    <p className="text-sm text-gray-500">{performer.hours} hours this week</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${performer.status === 'excellent' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {performer.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}