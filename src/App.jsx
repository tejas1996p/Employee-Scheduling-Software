import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import TimeClock from './pages/TimeClock';
import Shifts from './pages/Shifts';
import Team from './pages/Team';
import HR from './pages/HR';
import Reports from './pages/Reports';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="time-clock" element={<TimeClock />} />
            <Route path="shifts" element={<Shifts />} />
            <Route path="team" element={<Team />} />
            <Route path="hr" element={<HR />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}