import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, MessageSquare, Phone, Mail, Users, Send, Plus } from 'lucide-react';

export default function Team() {
  const { employees, chatMessages, sendMessage, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [messageText, setMessageText] = useState('');

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim() && selectedEmployee) {
      sendMessage({ from: currentUser.id, to: selectedEmployee.id, message: messageText });
      setMessageText('');
    }
  };

  const getEmployeeMessages = (empId) => {
    return chatMessages.filter(m => 
      (m.from === currentUser.id && m.to === empId) ||
      (m.from === empId && m.to === currentUser.id) ||
      (m.to === 'all' && (m.from === currentUser.id || empId === currentUser.id))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Team</h2>
          <p className="text-gray-500 mt-1">Manage employees and communicate with your team</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          <Plus size={18} />
          <span>Add Employee</span>
        </button>
      </div>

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
          <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
            {filteredEmployees.map(emp => (
              <div 
                key={emp.id} 
                onClick={() => { setSelectedEmployee(emp); setShowChat(true); }}
                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${selectedEmployee?.id === emp.id ? 'bg-primary-50' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: emp.color }}>
                    {emp.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{emp.name}</p>
                    <p className="text-sm text-gray-500">{emp.role} - {emp.department}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${emp.status === 'active' ? 'bg-green-500' : emp.status === 'on-leave' ? 'bg-amber-500' : 'bg-gray-400'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          {!showChat ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 p-12">
              <Users size={64} className="mb-4 text-gray-300" />
              <p className="text-lg font-medium">Select an employee to start chatting</p>
              <p className="text-sm mt-1">Click on any employee from the list to view their profile or start a conversation</p>
            </div>
          ) : (
            <div className="flex flex-col h-[600px]">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: selectedEmployee?.color }}>
                    {selectedEmployee?.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{selectedEmployee?.name}</p>
                    <p className="text-sm text-gray-500">{selectedEmployee?.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"><Phone size={18} /></button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"><Mail size={18} /></button>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {getEmployeeMessages(selectedEmployee?.id).length > 0 ? (
                  getEmployeeMessages(selectedEmployee?.id).map(msg => (
                    <div key={msg.id} className={`flex ${msg.from === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] px-4 py-2 rounded-lg ${msg.from === currentUser.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                        <p className="text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${msg.from === currentUser.id ? 'text-primary-200' : 'text-gray-400'}`}>{new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <MessageSquare size={48} className="mx-auto mb-4 text-gray-300" />
                    <p>No messages yet</p>
                    <p className="text-sm">Start a conversation with {selectedEmployee?.name}</p>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <input 
                    type="text" 
                    placeholder="Type a message..." 
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage} className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}