import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, User, FileText, Upload, Calendar, Mail, Phone, Building, Briefcase, Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function HR() {
  const { employees } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [activeTab, setActiveTab] = useState('profiles');

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">HR Management</h2>
          <p className="text-gray-500 mt-1">Manage employee profiles, onboarding, and documents</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          <Plus size={18} />
          <span>Add Employee</span>
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white rounded-lg p-2 border border-gray-200 w-fit">
        <button onClick={() => setActiveTab('profiles')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'profiles' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <User className="inline-block w-4 h-4 mr-2" />
          Profiles
        </button>
        <button onClick={() => setActiveTab('onboarding')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'onboarding' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <Clock className="inline-block w-4 h-4 mr-2" />
          Onboarding
        </button>
        <button onClick={() => setActiveTab('documents')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'documents' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}>
          <FileText className="inline-block w-4 h-4 mr-2" />
          Documents
        </button>
      </div>

      {activeTab === 'profiles' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search employees..." 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
              {filteredEmployees.map(emp => (
                <div 
                  key={emp.id} 
                  onClick={() => setSelectedEmployee(emp)}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${selectedEmployee?.id === emp.id ? 'bg-primary-50' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium" style={{ backgroundColor: emp.color }}>
                      {emp.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{emp.name}</p>
                      <p className="text-sm text-gray-500 truncate">{emp.role}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${emp.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {emp.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
            {selectedEmployee ? (
              <div className="p-6">
                <div className="flex items-start gap-6 mb-8">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-semibold" style={{ backgroundColor: selectedEmployee.color }}>
                    {selectedEmployee.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{selectedEmployee.name}</h3>
                    <p className="text-gray-500">{selectedEmployee.role} - {selectedEmployee.department}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedEmployee.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {selectedEmployee.status}
                      </span>
                      <span className="text-sm text-gray-500">Hired: {selectedEmployee.hireDate}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Contact Information</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="text-gray-400" size={18} />
                        <span className="text-gray-600">{selectedEmployee.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="text-gray-400" size={18} />
                        <span className="text-gray-600">{selectedEmployee.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Employment Details</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Building className="text-gray-400" size={18} />
                        <span className="text-gray-600">{selectedEmployee.department}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Briefcase className="text-gray-400" size={18} />
                        <span className="text-gray-600">{selectedEmployee.role}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="text-gray-400" size={18} />
                        <span className="text-gray-600">Joined {selectedEmployee.hireDate}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-4">Documents</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <FileText className="text-gray-400 mb-2" size={24} />
                      <p className="text-sm font-medium text-gray-900">Employment Contract</p>
                      <p className="text-xs text-gray-500">Signed - Jan 2023</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <FileText className="text-gray-400 mb-2" size={24} />
                      <p className="text-sm font-medium text-gray-900">W-4 Form</p>
                      <p className="text-xs text-gray-500">Completed</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <FileText className="text-gray-400 mb-2" size={24} />
                      <p className="text-sm font-medium text-gray-900">ID Verification</p>
                      <p className="text-xs text-gray-500">On file</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <FileText className="text-gray-400 mb-2" size={24} />
                      <p className="text-sm font-medium text-gray-900">Emergency Contact</p>
                      <p className="text-xs text-gray-500">Updated</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 p-12">
                <User size={64} className="mb-4 text-gray-300" />
                <p className="text-lg font-medium">Select an employee to view details</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'onboarding' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Onboarding Tasks</h3>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
                  <span className="text-blue-700 font-bold">JD</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">John Doe</p>
                  <p className="text-sm text-blue-600">New Hire - Server</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700">Day 3 of 7</p>
                  <div className="w-32 h-2 bg-blue-200 rounded-full mt-1">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: '43%' }}></div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Onboarding Checklist</h4>
                {['Complete I-9 verification', 'Set up payroll', 'Assign training modules', 'Schedule mentor meeting', 'Review employee handbook', 'Configure system access'].map((task, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    {idx < 3 ? <CheckCircle className="text-green-500" size={20} /> : <Clock className="text-gray-400" size={20} />}
                    <span className={`text-sm ${idx < 3 ? 'text-gray-900 line-through' : 'text-gray-700'}`}>{task}</span>
                    {idx < 3 && <span className="ml-auto text-xs text-green-600">Completed</span>}
                  </div>
                ))}
              </div>

              <div className="space-y-4 mt-6">
                <h4 className="font-medium text-gray-900">Pending Onboarding</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-semibold">AS</div>
                      <div>
                        <p className="font-medium text-gray-900">Amanda Smith</p>
                        <p className="text-sm text-gray-500">Line Cook</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <AlertCircle size={16} />
                      <span>Start: Apr 1, 2026</span>
                    </div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-semibold">TW</div>
                      <div>
                        <p className="font-medium text-gray-900">Tom Wilson</p>
                        <p className="text-sm text-gray-500">Bartender</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <AlertCircle size={16} />
                      <span>Start: Apr 5, 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Document Management</h3>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Upload size={18} />
              <span>Upload Document</span>
            </button>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Employee Handbook', 'Policy Agreement', 'Tax Forms', 'Benefits Enrollment', 'Training Materials', 'Safety Guidelines', 'Performance Review', 'Leave Policy'].map((doc, idx) => (
                <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <FileText className="text-primary-600 mb-2" size={32} />
                  <p className="font-medium text-gray-900 text-sm">{doc}</p>
                  <p className="text-xs text-gray-500 mt-1">Last updated: Mar 2026</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}