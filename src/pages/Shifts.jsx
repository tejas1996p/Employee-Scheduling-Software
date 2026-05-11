import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { format, addDays } from 'date-fns';
import { ArrowLeftRight, Calendar, Clock, Plus, Check, X, User } from 'lucide-react';

export default function Shifts() {
  const { employees, shiftSwapRequests, timeOff, swapRequests, updateSwapRequest, timeOff: timeOffRequests, updateTimeOff, addSwapRequest, addTimeOffRequest } = useApp();
  const [activeTab, setActiveTab] = useState('swaps');
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  const getEmployeeById = (id) => employees.find(e => e.id === id);
  const pendingSwaps = swapRequests.filter(r => r.status === 'pending');
  const pendingLeaves = timeOffRequests.filter(r => r.status === 'pending');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Shift Management</h2>
          <p className="text-gray-500 mt-1">Handle shift swaps, time off requests, and open shifts</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowSwapModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <ArrowLeftRight size={18} />
            <span>Request Swap</span>
          </button>
          <button onClick={() => setShowLeaveModal(true)} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
            <Calendar size={18} />
            <span>Request Time Off</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white rounded-lg p-2 border border-gray-200 w-fit">
        <button onClick={() => setActiveTab('swaps')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'swaps' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          Shift Swaps
          {pendingSwaps.length > 0 && <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{pendingSwaps.length}</span>}
        </button>
        <button onClick={() => setActiveTab('leave')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'leave' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          Time Off
          {pendingLeaves.length > 0 && <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{pendingLeaves.length}</span>}
        </button>
        <button onClick={() => setActiveTab('open')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'open' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          Open Shifts
        </button>
      </div>

      {activeTab === 'swaps' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Shift Swap Requests</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {swapRequests.length > 0 ? swapRequests.map(request => {
              const fromEmp = getEmployeeById(request.fromEmployee);
              const toEmp = request.toEmployee ? getEmployeeById(request.toEmployee) : null;
              return (
                <div key={request.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: fromEmp?.color || '#7C3AED' }}>
                        {fromEmp?.avatar || '?'}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{fromEmp?.name || 'Unknown'}</p>
                        <p className="text-sm text-gray-500">wants to swap</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                      <Calendar size={16} className="text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">{format(new Date(request.shiftDate), 'EEE, MMM d')}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      {toEmp ? (
                        <>
                          <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: toEmp.color }}>
                            {toEmp.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{toEmp.name}</p>
                            <p className="text-sm text-gray-500">Suggested replacement</p>
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-lg">
                          <Clock size={16} className="text-amber-600" />
                          <span className="text-sm text-amber-700">Looking for replacement</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {request.status === 'pending' ? (
                        <>
                          <button onClick={() => updateSwapRequest(request.id, 'approved')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                            <Check size={20} />
                          </button>
                          <button onClick={() => updateSwapRequest(request.id, 'rejected')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                            <X size={20} />
                          </button>
                        </>
                      ) : (
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${request.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {request.status}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 pl-16">{request.reason}</p>
                </div>
              );
            }) : (
              <div className="p-12 text-center text-gray-500">
                <ArrowLeftRight size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No shift swap requests</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'leave' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Time Off Requests</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {timeOffRequests.length > 0 ? timeOffRequests.map(request => {
              const emp = getEmployeeById(request.employeeId);
              return (
                <div key={request.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: emp?.color || '#7C3AED' }}>
                        {emp?.avatar || '?'}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{emp?.name || 'Unknown'}</p>
                        <p className="text-sm text-gray-500 capitalize">{request.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                      <Calendar size={16} className="text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">{format(new Date(request.startDate), 'MMM d')} - {format(new Date(request.endDate), 'MMM d')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {request.status === 'pending' ? (
                        <>
                          <button onClick={() => updateTimeOff(request.id, 'approved')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                            <Check size={20} />
                          </button>
                          <button onClick={() => updateTimeOff(request.id, 'rejected')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                            <X size={20} />
                          </button>
                        </>
                      ) : (
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${request.status === 'approved' ? 'bg-green-100 text-green-700' : request.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                          {request.status}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 pl-16">{request.reason}</p>
                </div>
              );
            }) : (
              <div className="p-12 text-center text-gray-500">
                <Calendar size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No time off requests</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'open' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Open Shifts - Pick Up Available</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-1 bg-amber-200 text-amber-800 text-xs font-medium rounded">Open Shift</span>
              </div>
              <p className="font-semibold text-gray-900">Friday, Mar 27</p>
              <p className="text-sm text-gray-600">9:00 AM - 5:00 PM</p>
              <button className="mt-4 w-full py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-medium">Pick Up Shift</button>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-1 bg-amber-200 text-amber-800 text-xs font-medium rounded">Open Shift</span>
              </div>
              <p className="font-semibold text-gray-900">Saturday, Mar 28</p>
              <p className="text-sm text-gray-600">2:00 PM - 10:00 PM</p>
              <button className="mt-4 w-full py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-medium">Pick Up Shift</button>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-1 bg-amber-200 text-amber-800 text-xs font-medium rounded">Open Shift</span>
              </div>
              <p className="font-semibold text-gray-900">Sunday, Mar 29</p>
              <p className="text-sm text-gray-600">6:00 PM - 12:00 AM</p>
              <button className="mt-4 w-full py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-medium">Pick Up Shift</button>
            </div>
          </div>
        </div>
      )}

      {showSwapModal && (
        <SwapRequestModal onClose={() => setShowSwapModal(false)} onSubmit={addSwapRequest} employees={employees} />
      )}

      {showLeaveModal && (
        <TimeOffModal onClose={() => setShowLeaveModal(false)} onSubmit={addTimeOffRequest} employees={employees} />
      )}
    </div>
  );
}

function SwapRequestModal({ onClose, onSubmit, employees }) {
  const [formData, setFormData] = useState({ fromEmployee: '', shiftDate: '', reason: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, fromEmployee: Number(formData.fromEmployee), toEmployee: null });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Shift Swap</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Shift</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.fromEmployee} onChange={(e) => setFormData({ ...formData, fromEmployee: e.target.value })} required>
              <option value="">Select your shift</option>
              {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Shift Date</label>
            <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.shiftDate} onChange={(e) => setFormData({ ...formData, shiftDate: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea className="w-full px-4 py-2 border border-gray-200 rounded-lg" rows="3" value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} placeholder="Why do you need to swap?" required />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Submit Request</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TimeOffModal({ onClose, onSubmit, employees }) {
  const [formData, setFormData] = useState({ employeeId: '', type: 'vacation', startDate: '', endDate: '', reason: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, employeeId: Number(formData.employeeId) });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Time Off</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.employeeId} onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })} required>
              <option value="">Select employee</option>
              {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
              <option value="vacation">Vacation</option>
              <option value="sick">Sick Leave</option>
              <option value="personal">Personal Day</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea className="w-full px-4 py-2 border border-gray-200 rounded-lg" rows="3" value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} placeholder="Reason for time off" required />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Submit Request</button>
          </div>
        </form>
      </div>
    </div>
  );
}