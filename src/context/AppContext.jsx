import { createContext, useContext, useState } from 'react';
import { employees as initialEmployees, generateSchedule, shiftSwapRequests, timeOffRequests, messages, announcements, timeEntries, laborCosts, attendanceStats } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [employees] = useState(initialEmployees);
  const [shifts, setShifts] = useState(generateSchedule());
  const [swapRequests, setSwapRequests] = useState(shiftSwapRequests);
  const [timeOff, setTimeOff] = useState(timeOffRequests);
  const [chatMessages, setChatMessages] = useState(messages);
  const [announcementList, setAnnouncementList] = useState(announcements);
  const [timesheet, setTimesheet] = useState(timeEntries);
  const [currentUser, setCurrentUser] = useState(employees[0]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Shift swap request from Emily Rodriguez', read: false, time: new Date() },
    { id: 2, message: 'New time off request from Lisa Thompson', read: false, time: new Date() },
    { id: 3, message: 'Schedule updated for tomorrow', read: true, time: new Date(Date.now() - 3600000) },
  ]);

  const addShift = (shift) => {
    setShifts(prev => [...prev, { ...shift, id: Date.now() }]);
  };

  const updateShift = (id, updates) => {
    setShifts(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteShift = (id) => {
    setShifts(prev => prev.filter(s => s.id !== id));
  };

  const addSwapRequest = (request) => {
    setSwapRequests(prev => [...prev, { ...request, id: Date.now(), status: 'pending' }]);
  };

  const updateSwapRequest = (id, status) => {
    setSwapRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const addTimeOffRequest = (request) => {
    setTimeOff(prev => [...prev, { ...request, id: Date.now(), status: 'pending' }]);
  };

  const updateTimeOff = (id, status) => {
    setTimeOff(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const sendMessage = (message) => {
    setChatMessages(prev => [...prev, { ...message, id: Date.now(), time: new Date().toISOString() }]);
  };

  const addAnnouncement = (announcement) => {
    setAnnouncementList(prev => [...prev, { ...announcement, id: Date.now(), date: new Date().toISOString() }]);
  };

  const clockIn = (employeeId) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().slice(0, 5);
    setTimesheet(prev => [...prev, { id: Date.now(), employeeId, date: today, clockIn: now, clockOut: null, hours: 0 }]);
  };

  const clockOut = (employeeId) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().slice(0, 5);
    setTimesheet(prev => prev.map(t => {
      if (t.employeeId === employeeId && t.date === today && !t.clockOut) {
        const [h1, m1] = t.clockIn.split(':').map(Number);
        const [h2, m2] = now.split(':').map(Number);
        const hours = ((h2 * 60 + m2) - (h1 * 60 + m1)) / 60;
        return { ...t, clockOut: now, hours: Math.round(hours * 100) / 100 };
      }
      return t;
    }));
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const value = {
    employees,
    shifts,
    swapRequests,
    timeOff,
    chatMessages,
    announcements: announcementList,
    timesheet,
    currentUser,
    notifications,
    laborCosts,
    attendanceStats,
    sidebarOpen,
    setSidebarOpen,
    addShift,
    updateShift,
    deleteShift,
    addSwapRequest,
    updateSwapRequest,
    addTimeOffRequest,
    updateTimeOff,
    sendMessage,
    addAnnouncement,
    clockIn,
    clockOut,
    markNotificationRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}