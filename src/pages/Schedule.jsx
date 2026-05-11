import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { format, addDays, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, Filter, Users } from 'lucide-react';

export default function Schedule() {
  const { employees, shifts, addShift, deleteShift, updateShift } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('week');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [draggedShift, setDraggedShift] = useState(null);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const today = new Date().toISOString().split('T')[0];

  const getShiftsForDay = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return shifts.filter(s => s.date === dateStr);
  };

  const handlePrev = () => setCurrentDate(subWeeks(currentDate, 1));
  const handleNext = () => setCurrentDate(addWeeks(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());

  const handleDragStart = (shift) => setDraggedShift(shift);
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (date) => {
    if (draggedShift) {
      const dateStr = format(date, 'yyyy-MM-dd');
      updateShift(draggedShift.id, { date: dateStr });
      setDraggedShift(null);
    }
  };

  const openShifts = shifts.filter(s => s.status === 'open');

  const getEmployeeById = (id) => employees.find(e => e.id === id);

  const timeSlots = ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 p-1">
            <button onClick={() => setViewMode('week')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'week' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>Week</button>
            <button onClick={() => setViewMode('month')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'month' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>Month</button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handlePrev} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={20} /></button>
            <button onClick={handleToday} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Today</button>
            <button onClick={handleNext} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight size={20} /></button>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}</h2>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm" value={selectedEmployee || ''} onChange={(e) => setSelectedEmployee(e.target.value ? Number(e.target.value) : null)}>
            <option value="">All Employees</option>
            {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
          </select>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <Plus size={18} />
            <span>Add Shift</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-8 border-b border-gray-200">
              <div className="p-4 text-sm font-medium text-gray-500 bg-gray-50"></div>
              {weekDays.map((day, idx) => {
                const isToday = format(day, 'yyyy-MM-dd') === today;
                return (
                  <div key={idx} className={`p-4 text-center border-l border-gray-200 ${isToday ? 'bg-primary-50' : 'bg-gray-50'}`}>
                    <p className="text-sm text-gray-500">{format(day, 'EEE')}</p>
                    <p className={`text-lg font-semibold ${isToday ? 'text-primary-600' : 'text-gray-900'}`}>{format(day, 'd')}</p>
                  </div>
                );
              })}
            </div>
            <div className="overflow-auto max-h-[500px]">
              {timeSlots.map((time, timeIdx) => (
                <div key={time} className="grid grid-cols-8 border-b border-gray-100">
                  <div className="p-3 text-xs text-gray-400 bg-gray-50 border-r border-gray-200">{time}</div>
                  {weekDays.map((day, dayIdx) => {
                    const dayShifts = getShiftsForDay(day).filter(s => {
                      const start = parseInt(s.startTime.split(':')[0]);
                      return start === parseInt(time.split(':')[0]);
                    });
                    return (
                      <div key={dayIdx} onDragOver={handleDragOver} onDrop={() => handleDrop(day)} className="min-h-[60px] p-1 border-l border-gray-100 hover:bg-gray-50 transition-colors">
                        {dayShifts.map(shift => {
                          const emp = getEmployeeById(shift.employeeId);
                          return (
                            <div key={shift.id} draggable onDragStart={() => handleDragStart(shift)} className="mb-1 p-2 rounded-md text-xs cursor-grab hover:shadow-md transition-shadow" style={{ backgroundColor: emp?.color || '#7C3AED', color: 'white' }}>
                              <p className="font-medium">{emp?.name || 'Open'}</p>
                              <p>{shift.startTime} - {shift.endTime}</p>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Users size={18} /> Open Shifts</h3>
            <div className="space-y-3">
              {openShifts.length > 0 ? openShifts.map(shift => (
                <div key={shift.id} className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="font-medium text-gray-900">{format(new Date(shift.date), 'EEE, MMM d')}</p>
                  <p className="text-sm text-gray-600">{shift.startTime} - {shift.endTime}</p>
                  <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium">Claim Shift</button>
                </div>
              )) : (
                <p className="text-sm text-gray-500">No open shifts</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Employees</h3>
            <div className="space-y-2">
              {employees.slice(0, 6).map(emp => (
                <div key={emp.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium" style={{ backgroundColor: emp.color }}>
                    {emp.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{emp.name}</p>
                    <p className="text-xs text-gray-500">{emp.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <AddShiftModal onClose={() => setShowAddModal(false)} onAdd={(shift) => { addShift(shift); setShowAddModal(false); }} employees={employees} />
      )}
    </div>
  );
}

function AddShiftModal({ onClose, onAdd, employees }) {
  const [formData, setFormData] = useState({ employeeId: '', date: '', startTime: '09:00', endTime: '17:00', type: 'regular' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...formData, employeeId: formData.employeeId ? Number(formData.employeeId) : null, status: formData.employeeId ? 'scheduled' : 'open' });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Shift</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.employeeId} onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}>
              <option value="">Open Shift (Unassigned)</option>
              {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
              <input type="time" className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.startTime} onChange={(e) => setFormData({ ...formData, startTime: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
              <input type="time" className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.endTime} onChange={(e) => setFormData({ ...formData, endTime: e.target.value })} required />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Add Shift</button>
          </div>
        </form>
      </div>
    </div>
  );
}