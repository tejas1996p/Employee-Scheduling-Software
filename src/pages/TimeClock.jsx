import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { format, subDays, startOfWeek, addDays } from 'date-fns';
import { Clock, Play, Square, Calendar, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TimeClock() {
  const { employees, timesheet, currentUser, clockIn, clockOut } = useApp();
  const today = new Date().toISOString().split('T')[0];
  
  const todayEntries = timesheet.filter(t => t.date === today);
  const currentEntry = todayEntries.find(t => t.employeeId === currentUser.id && !t.clockOut);
  
  const [showTimesheet, setShowTimesheet] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(new Date());

  const getEmployeeById = (id) => employees.find(e => e.id === id);
  
  const weekStart = startOfWeek(selectedWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => subDays(weekStart, 6 - i));
  
  const handleClockIn = () => clockIn(currentUser.id);
  const handleClockOut = () => clockOut(currentUser.id);

  const formatTime = (time) => time || '--:--';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Time Clock</h2>
          <p className="text-gray-500 mt-1">Track attendance and manage timesheets</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowTimesheet(false)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!showTimesheet ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <Clock className="inline-block w-4 h-4 mr-2" />
            Clock In/Out
          </button>
          <button onClick={() => setShowTimesheet(true)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${showTimesheet ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <Calendar className="inline-block w-4 h-4 mr-2" />
            Timesheets
          </button>
        </div>
      </div>

      {!showTimesheet ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-4">
                <Clock className="w-10 h-10 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Employee Time Clock</h3>
              <p className="text-gray-500 mt-1">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
            </div>

            <div className="text-center mb-8">
              <p className="text-5xl font-bold text-gray-900">{format(new Date(), 'HH:mm:ss')}</p>
              <p className="text-gray-500 mt-2">Current Time</p>
            </div>

            <div className="flex justify-center gap-4">
              {!currentEntry ? (
                <button onClick={handleClockIn} className="flex items-center gap-3 px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                  <Play className="w-6 h-6" />
                  <span className="text-lg font-semibold">Clock In</span>
                </button>
              ) : (
                <button onClick={handleClockOut} className="flex items-center gap-3 px-8 py-4 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
                  <Square className="w-6 h-6" />
                  <span className="text-lg font-semibold">Clock Out</span>
                </button>
              )}
            </div>

            {currentEntry && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle size={18} />
                  <span className="font-medium">Currently Clocked In</span>
                </div>
                <p className="text-sm text-green-600 mt-1">Started at {currentEntry.clockIn}</p>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-semibold">
                  {currentUser.avatar}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{currentUser.name}</p>
                  <p className="text-sm text-gray-500">{currentUser.role}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Today's Activity</h3>
            </div>
            <div className="p-6">
              {todayEntries.length > 0 ? (
                <div className="space-y-4">
                  {todayEntries.map(entry => {
                    const emp = getEmployeeById(entry.employeeId);
                    return (
                      <div key={entry.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium" style={{ backgroundColor: emp?.color || '#7C3AED' }}>
                          {emp?.avatar || '?'}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{emp?.name || 'Unknown'}</p>
                          <p className="text-sm text-gray-500">{formatTime(entry.clockIn)} - {formatTime(entry.clockOut)}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${entry.clockOut ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {entry.clockOut ? 'Completed' : 'Active'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Clock size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>No one has clocked in yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Weekly Timesheet</h3>
            <div className="flex items-center gap-2">
              <button onClick={() => setSelectedWeek(subDays(selectedWeek, 7))} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm font-medium text-gray-700">{format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}</span>
              <button onClick={() => setSelectedWeek(new Date())} className="px-3 py-1 text-sm text-primary-600 hover:bg-primary-50 rounded-lg">Today</button>
              <button onClick={() => setSelectedWeek(addDays(selectedWeek, 7))} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                  {weekDays.map((day, idx) => (
                    <th key={idx} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                      <div>{format(day, 'EEE')}</div>
                      <div className="text-gray-400">{format(day, 'd')}</div>
                    </th>
                  ))}
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Total Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.slice(0, 8).map(emp => {
                  const empEntries = weekDays.map(day => {
                    const dateStr = format(day, 'yyyy-MM-dd');
                    return timesheet.find(t => t.employeeId === emp.id && t.date === dateStr);
                  });
                  const totalHours = empEntries.reduce((sum, e) => sum + (e?.hours || 0), 0);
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
                      {empEntries.map((entry, idx) => (
                        <td key={idx} className="px-6 py-4 text-center">
                          {entry ? (
                            <div className="text-sm">
                              <p className="text-gray-900">{entry.clockIn} - {entry.clockOut}</p>
                              <p className="text-xs text-gray-500">{entry.hours}h</p>
                            </div>
                          ) : (
                            <span className="text-gray-300">-</span>
                          )}
                        </td>
                      ))}
                      <td className="px-6 py-4 text-center">
                        <span className="font-semibold text-gray-900">{totalHours.toFixed(1)}h</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}