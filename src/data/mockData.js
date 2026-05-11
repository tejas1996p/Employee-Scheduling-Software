import { format, addDays, subDays } from 'date-fns';

const today = new Date();

export const employees = [
  { id: 1, name: 'Sarah Johnson', role: 'Manager', department: 'Operations', email: 'sarah@ultragoku.com', phone: '555-0101', avatar: 'SJ', status: 'active', hireDate: '2022-03-15', color: '#7C3AED' },
  { id: 2, name: 'Mike Chen', role: 'Shift Lead', department: 'Floor', email: 'mike@ultragoku.com', phone: '555-0102', avatar: 'MC', status: 'active', hireDate: '2022-06-01', color: '#3B82F6' },
  { id: 3, name: 'Emily Rodriguez', role: 'Server', department: 'Service', email: 'emily@ultragoku.com', phone: '555-0103', avatar: 'ER', status: 'active', hireDate: '2023-01-10', color: '#10B981' },
  { id: 4, name: 'James Wilson', role: 'Bartender', department: 'Bar', email: 'james@ultragoku.com', phone: '555-0104', avatar: 'JW', status: 'active', hireDate: '2022-09-20', color: '#F59E0B' },
  { id: 5, name: 'Lisa Thompson', role: 'Host', department: 'Service', email: 'lisa@ultragoku.com', phone: '555-0105', avatar: 'LT', status: 'active', hireDate: '2023-04-05', color: '#EC4899' },
  { id: 6, name: 'David Park', role: 'Line Cook', department: 'Kitchen', email: 'david@ultragoku.com', phone: '555-0106', avatar: 'DP', status: 'active', hireDate: '2022-11-12', color: '#8B5CF6' },
  { id: 7, name: 'Anna Martinez', role: 'Server', department: 'Service', email: 'anna@ultragoku.com', phone: '555-0107', avatar: 'AM', status: 'active', hireDate: '2023-02-28', color: '#06B6D4' },
  { id: 8, name: 'Robert Kim', role: 'Busser', department: 'Service', email: 'robert@ultragoku.com', phone: '555-0108', avatar: 'RK', status: 'active', hireDate: '2023-05-15', color: '#EF4444' },
  { id: 9, name: 'Jessica Lee', role: 'Cashier', department: 'Front', email: 'jessica@ultragoku.com', phone: '555-0109', avatar: 'JL', status: 'active', hireDate: '2023-07-01', color: '#84CC16' },
  { id: 10, name: 'Chris Brown', role: 'Dishwasher', department: 'Kitchen', email: 'chris@ultragoku.com', phone: '555-0110', avatar: 'CB', status: 'active', hireDate: '2023-08-20', color: '#F97316' },
  { id: 11, name: 'Amanda White', role: 'Server', department: 'Service', email: 'amanda@ultragoku.com', phone: '555-0111', avatar: 'AW', status: 'on-leave', hireDate: '2022-12-01', color: '#14B8A6' },
  { id: 12, name: 'Kevin Davis', role: 'Security', department: 'Operations', email: 'kevin@ultragoku.com', phone: '555-0112', avatar: 'KD', status: 'active', hireDate: '2022-04-10', color: '#6366F1' },
];

export const departments = ['Operations', 'Floor', 'Service', 'Bar', 'Kitchen', 'Front'];

export const roles = ['Manager', 'Shift Lead', 'Server', 'Bartender', 'Host', 'Line Cook', 'Busser', 'Cashier', 'Dishwasher', 'Security'];

const createShift = (id, employeeId, date, startTime, endTime, type = 'regular') => ({
  id, employeeId, date, startTime, endTime, type,
  status: type === 'open' ? 'open' : 'scheduled',
});

export const generateSchedule = () => {
  const shifts = [];
  let shiftId = 1;
  
  for (let d = -7; d <= 14; d++) {
    const date = format(addDays(today, d), 'yyyy-MM-dd');
    const dayOfWeek = new Date(date).getDay();
    
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      shifts.push(createShift(shiftId++, 1, date, '10:00', '18:00'));
      shifts.push(createShift(shiftId++, 2, date, '10:00', '18:00'));
      shifts.push(createShift(shiftId++, 3, date, '12:00', '20:00'));
      shifts.push(createShift(shiftId++, 4, date, '14:00', '22:00'));
      shifts.push(createShift(shiftId++, 5, date, '10:00', '14:00'));
      shifts.push(createShift(shiftId++, 7, date, '12:00', '20:00'));
      shifts.push(createShift(shiftId++, 8, date, '12:00', '20:00'));
    } else {
      shifts.push(createShift(shiftId++, 1, date, '09:00', '17:00'));
      shifts.push(createShift(shiftId++, 2, date, '14:00', '22:00'));
      shifts.push(createShift(shiftId++, 3, date, '11:00', '19:00'));
      shifts.push(createShift(shiftId++, 4, date, '16:00', '00:00'));
      shifts.push(createShift(shiftId++, 6, date, '10:00', '18:00'));
      shifts.push(createShift(shiftId++, 9, date, '09:00', '17:00'));
      shifts.push(createShift(shiftId++, 10, date, '14:00', '22:00'));
    }
  }
  
  shifts.push(createShift(shiftId++, null, format(addDays(today, 2), 'yyyy-MM-dd'), '09:00', '17:00', 'open'));
  shifts.push(createShift(shiftId++, null, format(addDays(today, 3), 'yyyy-MM-dd'), '14:00', '22:00', 'open'));
  shifts.push(createShift(shiftId++, null, format(addDays(today, 4), 'yyyy-MM-dd'), '18:00', '00:00', 'open'));
  
  return shifts;
};

export const shiftSwapRequests = [
  { id: 1, fromEmployee: 3, toEmployee: 7, shiftDate: '2026-03-28', status: 'pending', reason: 'Personal appointment' },
  { id: 2, fromEmployee: 4, toEmployee: 2, shiftDate: '2026-03-29', status: 'pending', reason: 'Family event' },
  { id: 3, fromEmployee: 7, toEmployee: null, shiftDate: '2026-03-27', status: 'open', reason: 'Sick day' },
];

export const timeOffRequests = [
  { id: 1, employeeId: 11, type: 'vacation', startDate: '2026-03-20', endDate: '2026-03-31', status: 'approved', reason: 'Family vacation' },
  { id: 2, employeeId: 5, type: 'sick', startDate: '2026-03-26', endDate: '2026-03-26', status: 'pending', reason: 'Doctor appointment' },
  { id: 3, employeeId: 9, type: 'personal', startDate: '2026-04-02', endDate: '2026-04-03', status: 'pending', reason: 'Personal day' },
];

export const messages = [
  { id: 1, from: 1, to: 'all', message: 'Reminder: Team meeting tomorrow at 2 PM!', time: subDays(today, 1).toISOString() },
  { id: 2, from: 2, to: 3, message: 'Hey Emily, can we swap shifts on Friday?', time: subDays(today, 2).toISOString() },
  { id: 3, from: 1, to: 'all', message: 'Great job everyone on the weekend rush! 🎉', time: subDays(today, 3).toISOString() },
];

export const announcements = [
  { id: 1, title: 'New Menu Launch', content: 'We\'re launching the new spring menu next week. Training sessions will be held on Monday and Tuesday.', author: 'Sarah Johnson', date: subDays(today, 2).toISOString(), priority: 'high' },
  { id: 2, title: 'Schedule Update', content: 'April schedules are now posted. Please check and request any changes by Friday.', author: 'Sarah Johnson', date: subDays(today, 5).toISOString(), priority: 'normal' },
];

export const timeEntries = [
  { id: 1, employeeId: 1, date: '2026-03-24', clockIn: '08:55', clockOut: '17:05', hours: 8.17 },
  { id: 2, employeeId: 2, date: '2026-03-24', clockIn: '13:58', clockOut: '22:10', hours: 8.2 },
  { id: 3, employeeId: 3, date: '2026-03-24', clockIn: '11:05', clockOut: '19:15', hours: 8.17 },
  { id: 4, employeeId: 1, date: '2026-03-25', clockIn: '09:00', clockOut: '17:00', hours: 8.0 },
  { id: 5, employeeId: 2, date: '2026-03-25', clockIn: '14:05', clockOut: '22:00', hours: 7.92 },
];

export const laborCosts = {
  currentWeek: 12450,
  previousWeek: 11800,
  laborPercentage: 28,
  overtimeHours: 45,
};

export const attendanceStats = {
  onTime: 89,
  late: 8,
  absent: 3,
  averageHours: 38.5,
};